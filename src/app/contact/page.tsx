"use client";

import { useEffect, useState } from "react";
import PageHeader from "@/components/PageHeader";
import DatePicker from "@/components/DatePicker";
import TimePicker from "@/components/TimePicker";

const MENU_OPTIONS = [
  { value: "halal", label: "Halal" },
  { value: "taste-of-back-home-savory", label: "Taste of Back Home Savory" },
  { value: "taste-of-back-home-sweet", label: "Taste of Back Home Sweet" },
  { value: "frozen-cocktails-mocktails", label: "Frozen Cocktails/Mocktails" },
  { value: "scoopable-cookies-ice-cream", label: "Scoopable Cookies & Ice Cream" },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    eventType: "",
    eventTypeOther: "",
    eventDate: "",
    eventTime: "",
    eventLocation: "",
    partySize: "",
    menuSelection: "",
    flavorCount: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [attempted, setAttempted] = useState(false);

  // "Book" buttons elsewhere link here with ?menu=<option> to preselect the menu.
  useEffect(() => {
    const menu = new URLSearchParams(window.location.search).get("menu");
    if (menu && MENU_OPTIONS.some((option) => option.value === menu)) {
      setForm((prev) => ({ ...prev, menuSelection: menu }));
    }
  }, []);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return;
    if (form.eventType === "other" && !form.eventTypeOther.trim()) return;
    if (!form.eventDate || !form.eventTime) {
      setAttempted(true);
      return;
    }
    setStatus("loading");

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        eventTypeOther: form.eventType === "other" ? form.eventTypeOther.trim() : "",
        flavorCount: form.menuSelection === "frozen-cocktails-mocktails" ? form.flavorCount : "",
      }),
    });

    setStatus(res.ok ? "success" : "error");
  }

  return (
    <>
      <PageHeader
        subtitle="Let's Create Something Special"
        title="Transform"
        titleAccent="Your Event"
      />

      {/* ───── Contact Info ───── */}
      <section className="py-20 md:py-28 marble-bg">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-center text-charcoal/60 text-lg leading-relaxed max-w-2xl mx-auto mb-16">
            Ready to bring the Snacks &amp; Sips experience to your next
            gathering? Whether it&apos;s an intimate dinner or a grand celebration, we
            tailor every board and every sip to your occasion.
          </p>

          {/* ───── Inquiry Form ───── */}
          <div className="max-w-2xl mx-auto bg-white/80 backdrop-blur-sm shadow-xl p-10 md:p-14">
            <h3 className="font-serif text-3xl text-charcoal text-center mb-2">
              Send Us a Message
            </h3>
            <div className="gold-separator mx-auto mb-10" />

            {status === "success" ? (
              <p className="text-center text-charcoal/70 text-lg py-8">
                Thank you! We&apos;ll be in touch soon.
              </p>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-charcoal/60 text-sm tracking-wider uppercase mb-2">
                      Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className="w-full border-b border-charcoal/20 bg-transparent py-3 text-charcoal focus:border-gold focus:outline-none transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-charcoal/60 text-sm tracking-wider uppercase mb-2">
                      Email <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className={`w-full border-b bg-transparent py-3 text-charcoal focus:outline-none transition-colors ${
                        form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
                          ? "border-red-400 focus:border-red-400"
                          : "border-charcoal/20 focus:border-gold"
                      }`}
                      placeholder="your@email.com"
                    />
                    {form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) && (
                      <p className="text-red-400 text-xs mt-1">Please enter a valid email address.</p>
                    )}
                  </div>
                </div>

                {/* Row 2: inputs — Event Date | Event Time */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-charcoal/60 text-sm tracking-wider uppercase mb-2">
                      Event Date <span className="text-red-400">*</span>
                    </label>
                    <DatePicker
                      value={form.eventDate}
                      onChange={(v) => setForm((prev) => ({ ...prev, eventDate: v }))}
                      invalid={attempted && !form.eventDate}
                    />
                    {attempted && !form.eventDate && (
                      <p className="text-red-400 text-xs mt-1">Please select a date.</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-charcoal/60 text-sm tracking-wider uppercase mb-2">
                      Event Time <span className="text-red-400">*</span>
                    </label>
                    <TimePicker
                      value={form.eventTime}
                      onChange={(v) => setForm((prev) => ({ ...prev, eventTime: v }))}
                      invalid={attempted && !form.eventTime}
                    />
                    {attempted && !form.eventTime && (
                      <p className="text-red-400 text-xs mt-1">Please select a time.</p>
                    )}
                  </div>
                </div>

                {/* Row 3: Exact Location | Party Size */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-charcoal/60 text-sm tracking-wider uppercase mb-2">
                      Exact Location <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="eventLocation"
                      required
                      value={form.eventLocation}
                      onChange={handleChange}
                      className="w-full border-b border-charcoal/20 bg-transparent py-3 text-charcoal focus:border-gold focus:outline-none transition-colors"
                      placeholder="Venue name & full address"
                    />
                  </div>
                  <div>
                    <label className="block text-charcoal/60 text-sm tracking-wider uppercase mb-2">
                      Number of People in Party <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="number"
                      name="partySize"
                      required
                      min={1}
                      value={form.partySize}
                      onChange={handleChange}
                      onKeyDown={(e) => {
                        if (["e", "E", "+", "-", "."].includes(e.key)) e.preventDefault();
                      }}
                      className="w-full border-b border-charcoal/20 bg-transparent py-3 text-charcoal focus:border-gold focus:outline-none transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      placeholder="Number of guests"
                    />
                  </div>
                </div>

                {/* Row 4: dropdowns — Event Type | Menu */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-charcoal/60 text-sm tracking-wider uppercase mb-2">
                      Event Type <span className="text-red-400">*</span>
                    </label>
                    <select
                      name="eventType"
                      required
                      value={form.eventType}
                      onChange={handleChange}
                      className="w-full border-b border-charcoal/20 bg-transparent py-3 text-charcoal focus:border-gold focus:outline-none transition-colors"
                    >
                      <option value="">Select an event type</option>
                      <option value="wedding">Wedding</option>
                      <option value="corporate">Corporate Event</option>
                      <option value="birthday">Birthday Party</option>
                      <option value="baby-shower">Baby Shower</option>
                      <option value="ramadan">Ramadan Gathering</option>
                      <option value="other">Other</option>
                    </select>
                    {attempted && !form.eventType && (
                      <p className="text-red-400 text-xs mt-1">Please select an event type.</p>
                    )}
                    {form.eventType === "other" && (
                      <div className="mt-6">
                        <label className="block text-charcoal/60 text-sm tracking-wider uppercase mb-2">
                          Describe Your Event <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="text"
                          name="eventTypeOther"
                          required
                          value={form.eventTypeOther}
                          onChange={handleChange}
                          className="w-full border-b border-charcoal/20 bg-transparent py-3 text-charcoal focus:border-gold focus:outline-none transition-colors"
                          placeholder="e.g. Graduation party"
                        />
                        {attempted && !form.eventTypeOther.trim() && (
                          <p className="text-red-400 text-xs mt-1">Please describe your event.</p>
                        )}
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-charcoal/60 text-sm tracking-wider uppercase mb-2">
                      Menu <span className="text-red-400">*</span>
                    </label>
                    <select
                      name="menuSelection"
                      required
                      value={form.menuSelection}
                      onChange={handleChange}
                      className="w-full border-b border-charcoal/20 bg-transparent py-3 text-charcoal focus:border-gold focus:outline-none transition-colors"
                    >
                      <option value="">Select a menu</option>
                      {MENU_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {attempted && !form.menuSelection && (
                      <p className="text-red-400 text-xs mt-1">Please select a menu.</p>
                    )}
                    {form.menuSelection === "scoopable-cookies-ice-cream" && (
                      <p className="mt-3 text-charcoal/50 text-xs leading-relaxed">
                        Please note: a dedicated electrical circuit is required exclusively for
                        our oven. No other high powered appliances may share this circuit during
                        service.
                      </p>
                    )}
                    {form.menuSelection === "frozen-cocktails-mocktails" && (
                      <div className="mt-6">
                        <label className="block text-charcoal/60 text-sm tracking-wider uppercase mb-2">
                          Number of Flavors <span className="text-red-400">*</span>
                        </label>
                        <select
                          name="flavorCount"
                          required
                          value={form.flavorCount}
                          onChange={handleChange}
                          className="w-full border-b border-charcoal/20 bg-transparent py-3 text-charcoal focus:border-gold focus:outline-none transition-colors"
                        >
                          <option value="">Select one or two flavors</option>
                          <option value="1">One flavor</option>
                          <option value="2">Two flavors</option>
                        </select>
                        {attempted && !form.flavorCount && (
                          <p className="text-red-400 text-xs mt-1">Please choose one or two flavors.</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-charcoal/60 text-sm tracking-wider uppercase mb-2">
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full border-b border-charcoal/20 bg-transparent py-3 text-charcoal focus:border-gold focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your event..."
                  />
                </div>

                {status === "error" && (
                  <p className="text-red-500 text-sm text-center">
                    Something went wrong. Please try again.
                  </p>
                )}

                <div className="text-center pt-4">
                  <button
                    type="submit"
                    onClick={() => setAttempted(true)}
                    disabled={status === "loading"}
                    className="bg-charcoal text-gold px-12 py-4 tracking-[0.2em] uppercase text-sm hover:bg-gold hover:text-charcoal transition-all duration-500 border border-charcoal hover:border-gold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === "loading" ? "Sending..." : "Send Inquiry"}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* ───── Contact Info Box ───── */}
          <div className="max-w-2xl mx-auto mt-10 bg-white/60 backdrop-blur-sm shadow-lg p-10 md:p-12">
            <div className="grid sm:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-gold-dark mb-3">
                  <svg className="w-7 h-7 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-serif text-lg text-charcoal mb-1">Email</h3>
                <p className="text-charcoal/50 text-sm">snacksnsipsmi@gmail.com</p>
              </div>
              <div className="text-center">
                <div className="text-gold-dark mb-3">
                  <svg className="w-7 h-7 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h3 className="font-serif text-lg text-charcoal mb-1">Phone</h3>
                <p className="text-charcoal/50 text-sm">(248) 804-3803</p>
              </div>
              <div className="text-center">
                <div className="text-gold-dark mb-3">
                  <svg className="w-7 h-7 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="font-serif text-lg text-charcoal mb-1">Based In</h3>
                <p className="text-charcoal/50 text-sm">Michigan</p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
