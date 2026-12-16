import { randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

/**
 * Guest reviews. A review that the guest agreed to share is saved as
 * "pending" and emailed to the owner with a private link. From that link she
 * publishes it to the website, or takes it down later.
 *
 * Storage: Upstash Redis (connect it to the Vercel project from the Storage
 * tab; it sets KV_REST_API_URL / KV_REST_API_TOKEN). On a local computer
 * without those, reviews are kept in .data/reviews.json. Deployed without a
 * database, reviews are only emailed, as before.
 */

export type ReviewStatus = "pending" | "published" | "hidden";

export type Review = {
  id: string;
  name: string;
  email: string;
  rating: number;
  text: string;
  status: ReviewStatus;
  /** Secret in the owner's email link; whoever has it can publish or hide this review. */
  token: string;
  createdAt: string;
};

/** What the website shows: first name and last initial, no email. */
export type PublicReview = {
  id: string;
  name: string;
  rating: number;
  text: string;
  createdAt: string;
};

type Store = {
  get(id: string): Promise<Review | null>;
  all(): Promise<Review[]>;
  save(review: Review): Promise<void>;
};

const HASH_KEY = "reviews";

function redisStore(url: string, token: string): Store {
  async function command(args: string[]): Promise<unknown> {
    const res = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(args),
      cache: "no-store",
    });
    const data: unknown = await res.json().catch(() => null);
    if (!res.ok || typeof data !== "object" || data === null || "error" in data) {
      throw new Error(`Reviews database error (${res.status})`);
    }
    return (data as { result?: unknown }).result ?? null;
  }

  return {
    async get(id) {
      const raw = await command(["HGET", HASH_KEY, id]);
      return typeof raw === "string" ? parseReview(raw) : null;
    },
    async all() {
      const flat = await command(["HGETALL", HASH_KEY]);
      if (!Array.isArray(flat)) return [];
      const reviews: Review[] = [];
      for (let i = 1; i < flat.length; i += 2) {
        const review = typeof flat[i] === "string" ? parseReview(flat[i]) : null;
        if (review) reviews.push(review);
      }
      return reviews;
    },
    async save(review) {
      await command(["HSET", HASH_KEY, review.id, JSON.stringify(review)]);
    },
  };
}

function fileStore(): Store {
  const file = path.join(process.cwd(), ".data", "reviews.json");

  async function readAll(): Promise<Record<string, Review>> {
    try {
      const parsed: unknown = JSON.parse(await readFile(file, "utf8"));
      const out: Record<string, Review> = {};
      if (typeof parsed === "object" && parsed !== null) {
        for (const [id, value] of Object.entries(parsed)) {
          const review = parseReview(JSON.stringify(value));
          if (review) out[id] = review;
        }
      }
      return out;
    } catch {
      return {};
    }
  }

  return {
    async get(id) {
      return (await readAll())[id] ?? null;
    },
    async all() {
      return Object.values(await readAll());
    },
    async save(review) {
      const reviews = await readAll();
      reviews[review.id] = review;
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, JSON.stringify(reviews, null, 2));
    },
  };
}

function parseReview(raw: string): Review | null {
  try {
    const r: unknown = JSON.parse(raw);
    if (typeof r !== "object" || r === null) return null;
    const v = r as Record<string, unknown>;
    if (
      typeof v.id !== "string" ||
      typeof v.name !== "string" ||
      typeof v.text !== "string" ||
      typeof v.token !== "string" ||
      typeof v.createdAt !== "string" ||
      typeof v.rating !== "number" ||
      (v.status !== "pending" && v.status !== "published" && v.status !== "hidden")
    ) {
      return null;
    }
    return {
      id: v.id,
      name: v.name,
      email: typeof v.email === "string" ? v.email : "",
      rating: v.rating,
      text: v.text,
      status: v.status,
      token: v.token,
      createdAt: v.createdAt,
    };
  } catch {
    return null;
  }
}

function getStore(): Store | null {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) return redisStore(url, token);
  if (!process.env.VERCEL) return fileStore();
  return null;
}

/** True when reviews can be saved and shown on the site. */
export function canStoreReviews() {
  return getStore() !== null;
}

export async function createReview(input: {
  name: string;
  email: string;
  rating: number;
  text: string;
}): Promise<Review | null> {
  const store = getStore();
  if (!store) return null;
  const review: Review = {
    ...input,
    id: randomUUID(),
    status: "pending",
    token: randomBytes(24).toString("base64url"),
    createdAt: new Date().toISOString(),
  };
  await store.save(review);
  return review;
}

/** The review behind an owner link, or null if the link is wrong. */
export async function getReviewForOwner(id: string, token: string): Promise<Review | null> {
  const store = getStore();
  if (!store || !id || !token) return null;
  const review = await store.get(id);
  if (!review) return null;
  const a = Buffer.from(review.token);
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b) ? review : null;
}

export async function setReviewStatus(review: Review, status: ReviewStatus) {
  const store = getStore();
  if (!store) throw new Error("No reviews database configured.");
  await store.save({ ...review, status });
}

/** "Sarah Johnson" -> "Sarah J." */
export function displayName(fullName: string) {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length < 2) return parts[0] ?? "";
  return `${parts[0]} ${parts[parts.length - 1].charAt(0).toUpperCase()}.`;
}

/** Published reviews, newest first. Never throws: the site still renders if the database is down. */
export async function getPublishedReviews(): Promise<PublicReview[]> {
  const store = getStore();
  if (!store) return [];
  try {
    return (await store.all())
      .filter((r) => r.status === "published")
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .map((r) => ({
        id: r.id,
        name: displayName(r.name),
        rating: r.rating,
        text: r.text,
        createdAt: r.createdAt,
      }));
  } catch (err) {
    console.error("Could not load reviews:", err);
    return [];
  }
}
