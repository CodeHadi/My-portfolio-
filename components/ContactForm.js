"use client";
import { useState } from "react";
import { profile } from "@/lib/data";

const services = ["Web Development", "Video Editing", "AI Agents", "Something else"];

const inputClass =
  "w-full rounded-lg border border-white/15 bg-white/[0.035] px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition-colors duration-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/15";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: services[0],
    serviceDetails: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  function handleSubmit(e) {
    e.preventDefault();
    const requestedService = form.service === "Something else" ? form.serviceDetails : form.service;
    const subject = `${requestedService} inquiry from ${form.name}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\nService: ${requestedService}\n\n${form.message}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.035] p-6 md:p-8"
    >
      <div className="mb-2">
        <h2 className="text-2xl font-semibold tracking-tight">Send me a message</h2>
        <p className="mt-2 text-sm leading-6 text-white/55">Fill out the form and your email app will open with the details ready.</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-white/75">Your name <span className="text-cyan-300">*</span></label>
          <input id="contact-name" name="name" autoComplete="name" required className={inputClass} placeholder="Your name" value={form.name} onChange={update("name")} />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-white/75">Your email <span className="text-cyan-300">*</span></label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required className={inputClass} placeholder="you@example.com" value={form.email} onChange={update("email")} />
        </div>
      </div>

      <div>
        <label htmlFor="contact-service" className="mb-2 block text-sm font-medium text-white/75">What can I help with?</label>
        <select
          id="contact-service"
          name="service"
          className={`${inputClass} bg-[#11111a] [color-scheme:dark]`}
          value={form.service}
          onChange={update("service")}
        >
          {services.map((s) => (
            <option key={s} value={s} className="bg-[#11111a] text-white">{s}</option>
          ))}
        </select>
      </div>

      {form.service === "Something else" && (
        <div>
          <label htmlFor="contact-service-details" className="mb-2 block text-sm font-medium text-white/75">
            Tell me what you need <span className="text-cyan-300">*</span>
          </label>
          <input
            id="contact-service-details"
            name="serviceDetails"
            required
            className={inputClass}
            placeholder="Describe the service you need"
            value={form.serviceDetails}
            onChange={update("serviceDetails")}
          />
        </div>
      )}

      <div>
        <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-white/75">Project details <span className="text-cyan-300">*</span></label>
        <textarea id="contact-message" name="message" required rows={5} className={inputClass} placeholder="A short description of your project, goals, and timeline..." value={form.message} onChange={update("message")} />
      </div>

      <button
        type="submit"
        className="button-primary w-full rounded-lg py-3 font-semibold transition-opacity hover:opacity-90"
      >
        Prepare email
      </button>

      {sent && (
        <p className="rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-4 py-3 text-cyan-300">
          Your email app should open with the message ready. Just press send there.
        </p>
      )}
    </form>
  );
}
