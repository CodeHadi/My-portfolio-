"use client";
import { useState } from "react";
import { profile } from "@/lib/data";

const services = ["Web Development", "Video Editing", "AI Agents", "Something else"];

const inputClass =
  "w-full rounded-lg bg-white/5 border border-white/15 px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-cyan-400 transition-colors duration-500";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", service: services[0], message: "" });
  const [sent, setSent] = useState(false);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  function handleSubmit(e) {
    e.preventDefault();
    const subject = `${form.service} inquiry from ${form.name}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\n\n${form.message}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 space-y-5"
    >
      <h2 className="text-2xl font-semibold">Send me a message</h2>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="block text-sm text-white/70 mb-2">Your Name *</label>
          <input required className={inputClass} placeholder="Your name" value={form.name} onChange={update("name")} />
        </div>
        <div>
          <label className="block text-sm text-white/70 mb-2">Your Email *</label>
          <input required type="email" className={inputClass} placeholder="you@example.com" value={form.email} onChange={update("email")} />
        </div>
      </div>

      <div>
        <label className="block text-sm text-white/70 mb-2">I need help with</label>
        <select className={inputClass} value={form.service} onChange={update("service")}>
          {services.map((s) => (
            <option key={s} value={s} className="text-black">{s}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm text-white/70 mb-2">Message *</label>
        <textarea required rows={5} className={inputClass} placeholder="Tell me about your project..." value={form.message} onChange={update("message")} />
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 py-3 font-semibold text-black hover:opacity-90 transition-opacity"
      >
        Send via Email
      </button>

      {sent && (
        <p className="rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-4 py-3 text-cyan-300">
          Your email app should open with the message ready. Just press send there.
        </p>
      )}
    </form>
  );
}