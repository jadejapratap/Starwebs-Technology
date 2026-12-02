"use client";
import { useState } from "react";
import { site } from "@/lib/site";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", store: "", message: "", website: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("sent");
      setForm({ name: "", email: "", store: "", message: "", website: "" });
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }

  const field = "w-full rounded-lg border border-ink/25 bg-white px-4 py-3 focus:border-signal";

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Tell us about your store</h2>
          <p className="mt-5 max-w-md leading-relaxed text-ink/75">
            Share your store link and what needs fixing. We reply within one working day with a plan and a price.
          </p>
          <p className="mt-6"><a className="font-medium underline" href={`mailto:${site.email}`}>{site.email}</a></p>
          <p className="mt-2"><a className="font-medium underline" href={site.linkedin}>LinkedIn</a></p>
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank" rel="noreferrer"
            className="mt-6 inline-block rounded-full border border-ink/25 px-6 py-3 font-medium hover:border-ink"
          >
            Chat on WhatsApp
          </a>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <label className="block text-sm font-medium">Your name
            <input required className={`${field} mt-1`} value={form.name} onChange={set("name")} />
          </label>
          <label className="block text-sm font-medium">Your email
            <input required type="email" className={`${field} mt-1`} value={form.email} onChange={set("email")} />
          </label>
          <label className="block text-sm font-medium">Store link
            <input className={`${field} mt-1`} placeholder="yourstore.myshopify.com" value={form.store} onChange={set("store")} />
          </label>
          <label className="block text-sm font-medium">What do you need?
            <textarea required rows={4} className={`${field} mt-1`} value={form.message} onChange={set("message")} />
          </label>
          {/* Honeypot field, hidden from people */}
          <input
            type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
            className="absolute left-[-9999px]" value={form.website} onChange={set("website")}
          />
          <button
            type="submit" disabled={status === "sending"}
            className="rounded-full bg-signal px-6 py-3 font-medium text-white hover:bg-ink disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
          <p role="status" aria-live="polite" className="text-sm">
            {status === "sent" && <span className="text-green-700">Message sent. We will reply within one working day.</span>}
            {status === "error" && <span className="text-red-700">{error}</span>}
          </p>
        </form>
      </div>
    </section>
  );
}
