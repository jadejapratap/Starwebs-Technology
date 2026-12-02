"use client";
import { useState } from "react";
import { site } from "@/lib/site";

export default function Contact() {
  const [form, setForm] = useState({ name: "", store: "", message: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const text = encodeURIComponent(
    `Hi Starwebs, I'm ${form.name}. Store: ${form.store || "-"}. ${form.message}`
  );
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
        </div>
        <div className="space-y-4">
          <label className="block text-sm font-medium">Your name
            <input className={`${field} mt-1`} value={form.name} onChange={set("name")} />
          </label>
          <label className="block text-sm font-medium">Store link
            <input className={`${field} mt-1`} placeholder="yourstore.myshopify.com" value={form.store} onChange={set("store")} />
          </label>
          <label className="block text-sm font-medium">What do you need?
            <textarea rows={4} className={`${field} mt-1`} value={form.message} onChange={set("message")} />
          </label>
          <a
            href={`https://wa.me/${site.whatsapp}?text=${text}`}
            target="_blank" rel="noreferrer"
            className="inline-block rounded-full bg-signal px-6 py-3 font-medium text-white hover:bg-ink"
          >
            Send on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
