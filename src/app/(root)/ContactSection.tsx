"use client";

import { FormEvent, useState } from "react";
import { budgetOptions, contact, services } from "@/data/site";

const hearAboutOptions = ["Instagram", "Friend / Referral", "Google", "Walk-in", "Other"];

export default function ContactSection() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const toggleService = (title: string) => {
    setSelectedServices(current =>
      current.includes(title) ? current.filter(item => item !== title) : [...current, title]
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    const message = [
      "Hi Zentera, I'd like to discuss a project.",
      "",
      `Name: ${form.get("name")}`,
      `Email: ${form.get("email")}`,
      `Company: ${form.get("company") || "—"}`,
      `Designation: ${form.get("designation") || "—"}`,
      `Phone: ${form.get("phone")}`,
      `Services: ${selectedServices.length ? selectedServices.join(", ") : "—"}`,
      `Budget: ${form.get("budget")}`,
      `Heard about us: ${form.get("source")}`,
      `Message: ${form.get("message") || "—"}`,
    ].join("\n");

    window.open(`${contact.whatsapp}?text=${encodeURIComponent(message)}`, "_blank");
    setStatus("sent");
    event.currentTarget.reset();
    setSelectedServices([]);
  };

  return (
    <section id="contact" className="section-pad section-contained">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 xl:grid xl:grid-cols-[0.9fr_1.1fr] xl:gap-6">
        <div className="glass-panel glass-panel-contained min-w-0 p-4 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3b82f6]">
            Get in touch
          </p>
          <h2 className="mt-3 text-2xl font-bold sm:text-3xl md:text-5xl">
            Let&apos;s build something great together
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
            Tell us about your project — we&apos;ll open WhatsApp with everything filled in so you
            can send it in one tap.
          </p>

          <div className="contact-cards mt-6 flex flex-col gap-3">
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-card"
            >
              <span className="contact-info-icon bg-[#25D366]/15 text-[#25D366]">
                <i className="ri-whatsapp-line text-xl" />
              </span>
              <span className="contact-info-text">
                <span className="contact-info-label">WhatsApp</span>
                <span className="contact-info-value">{contact.phone}</span>
              </span>
            </a>

            <a href={`mailto:${contact.email}`} className="contact-info-card">
              <span className="contact-info-icon bg-[#3b82f6]/15 text-[#3b82f6]">
                <i className="ri-mail-line text-xl" />
              </span>
              <span className="contact-info-text">
                <span className="contact-info-label">Email</span>
                <span className="contact-info-value contact-info-email">{contact.email}</span>
              </span>
            </a>

            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-card"
            >
              <span className="contact-info-icon bg-pink-500/15 text-pink-400">
                <i className="ri-instagram-line text-xl" />
              </span>
              <span className="contact-info-text">
                <span className="contact-info-label">Instagram</span>
                <span className="contact-info-value">@zenteraa</span>
              </span>
            </a>

            <div className="contact-info-card">
              <span className="contact-info-icon bg-white/10 text-white">
                <i className="ri-map-pin-line text-xl" />
              </span>
              <span className="contact-info-text">
                <span className="contact-info-label">Office</span>
                <span className="contact-info-value text-sm leading-relaxed">{contact.address}</span>
              </span>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="contact-form glass-panel glass-panel-contained min-w-0 p-4 sm:p-6 md:p-8"
        >
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h3 className="text-lg font-bold text-white">Project inquiry</h3>
              <p className="text-sm text-white/55">All fields marked * are required</p>
            </div>
            <span className="w-fit rounded-full border border-[#3b82f6]/30 bg-[#3b82f6]/10 px-3 py-1 text-xs font-semibold text-[#93c5fd]">
              Free consultation
            </span>
          </div>

          <fieldset className="min-w-0">
            <legend className="mb-3 text-sm font-semibold text-white">Services interested in</legend>
            <div className="flex flex-wrap gap-2">
              {services.map(service => {
                const selected = selectedServices.includes(service.title);
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => toggleService(service.title)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                      selected
                        ? "border-[#3b82f6] bg-[#3b82f6] text-white"
                        : "border-white/15 bg-white/5 text-white/75"
                    }`}
                  >
                    {service.title}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="block min-w-0 text-sm">
              <span className="mb-1.5 block font-medium text-white/80">Name *</span>
              <input name="name" required className="form-input" placeholder="Your name" />
            </label>
            <label className="block min-w-0 text-sm">
              <span className="mb-1.5 block font-medium text-white/80">Email *</span>
              <input
                name="email"
                type="email"
                required
                className="form-input"
                placeholder="you@company.com"
              />
            </label>
            <label className="block min-w-0 text-sm">
              <span className="mb-1.5 block font-medium text-white/80">Company</span>
              <input name="company" className="form-input" placeholder="Company name" />
            </label>
            <label className="block min-w-0 text-sm">
              <span className="mb-1.5 block font-medium text-white/80">Designation</span>
              <input name="designation" className="form-input" placeholder="Your role" />
            </label>
            <label className="block min-w-0 text-sm sm:col-span-2">
              <span className="mb-1.5 block font-medium text-white/80">Phone *</span>
              <input name="phone" type="tel" required className="form-input" placeholder="03XX XXXXXXX" />
            </label>
            <label className="block min-w-0 text-sm">
              <span className="mb-1.5 block font-medium text-white/80">Budget *</span>
              <select name="budget" required defaultValue="" className="form-input">
                <option value="" disabled>
                  Select a range
                </option>
                {budgetOptions.map(option => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="block min-w-0 text-sm">
              <span className="mb-1.5 block font-medium text-white/80">How did you hear about us?</span>
              <select name="source" defaultValue="" className="form-input">
                <option value="">Select one</option>
                {hearAboutOptions.map(option => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="block min-w-0 text-sm sm:col-span-2">
              <span className="mb-1.5 block font-medium text-white/80">Message</span>
              <textarea
                name="message"
                rows={4}
                className="form-input resize-none"
                placeholder="Tell us about your project..."
              />
            </label>
          </div>

          <button type="submit" className="form-submit mt-6">
            <i className="ri-whatsapp-line text-lg" />
            Send via WhatsApp
          </button>

          {status === "sent" && (
            <p className="mt-3 text-sm font-medium text-[#93c5fd]">
              WhatsApp opened — hit send to complete your inquiry.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
