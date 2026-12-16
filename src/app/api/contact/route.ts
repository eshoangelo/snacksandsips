import { Resend } from "resend";
import { NextResponse } from "next/server";
import { ADMIN_EMAIL, EMAIL_FROM, renderBrandedEmail, type EmailRow } from "@/lib/email";
import { readJsonObject, readText } from "@/lib/form";

const resend = new Resend(process.env.RESEND_API_KEY);

const MENU_LABELS: Record<string, string> = {
  "halal": "Halal",
  "taste-of-back-home-savory": "Taste of Back Home Savory",
  "taste-of-back-home-sweet": "Taste of Back Home Sweet",
  "frozen-cocktails-mocktails": "Frozen Cocktails/Mocktails",
  "scoopable-cookies-ice-cream": "Scoopable Cookies & Ice Cream",
};
const EVENT_TYPE_LABELS: Record<string, string> = {
  "wedding": "Wedding",
  "corporate": "Corporate Event",
  "birthday": "Birthday Party",
  "baby-shower": "Baby Shower",
  "ramadan": "Ramadan Gathering",
  "other": "Other",
};

function label(labels: Record<string, string>, key: string) {
  return Object.hasOwn(labels, key) ? labels[key] : key;
}

function badRequest(error: string) {
  return NextResponse.json({ error }, { status: 400 });
}

export async function POST(req: Request) {
  const body = await readJsonObject(req);
  if (!body) return badRequest("Invalid request.");

  const name = readText(body.name);
  const email = readText(body.email);
  const eventType = readText(body.eventType);
  const eventTypeOther = readText(body.eventTypeOther);
  const eventDate = readText(body.eventDate);
  const eventTime = readText(body.eventTime);
  const eventLocation = readText(body.eventLocation);
  const partySize = readText(body.partySize);
  const menuSelection = readText(body.menuSelection);
  const flavorCount = readText(body.flavorCount);
  const message = readText(body.message);

  if (!eventType) return badRequest("Please select an event type.");
  if (eventType === "other" && !eventTypeOther) {
    return badRequest("Please describe your event type.");
  }
  const isFrozen = menuSelection === "frozen-cocktails-mocktails";
  if (isFrozen && !["1", "2"].includes(flavorCount)) {
    return badRequest("Please choose one or two flavors.");
  }

  const rows: EmailRow[] = [
    { label: "Name", value: name },
    { label: "Email", value: email },
    {
      label: "Event Type",
      value: eventType === "other" ? `Other — ${eventTypeOther}` : label(EVENT_TYPE_LABELS, eventType),
    },
    { label: "Event Date", value: eventDate || "Not specified" },
    { label: "Event Time", value: eventTime || "Not specified" },
    { label: "Exact Location", value: eventLocation || "Not specified" },
    { label: "Number of People in Party", value: partySize || "Not specified" },
    { label: "Menu", value: menuSelection ? label(MENU_LABELS, menuSelection) : "Not specified" },
    ...(isFrozen
      ? [{ label: "Frozen Drink Flavors", value: flavorCount === "2" ? "Two flavors" : "One flavor" }]
      : []),
    { label: "Message", value: message },
  ];

  const { error } = await resend.emails.send({
    from: EMAIL_FROM,
    to: ADMIN_EMAIL,
    subject: `New Inquiry from ${name}`,
    html: renderBrandedEmail("New Inquiry Received", rows),
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
