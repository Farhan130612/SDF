"use client";

import { useState } from "react";
import { Mail, CheckCircle2 } from "lucide-react";

const DEFAULT_SUBJECTS = [
  "CSR or institutional partnership",
  "Programme information or field visit",
  "Donation and support enquiry",
  "Volunteering or careers",
  "Document or publication request",
  "General enquiry",
];

export function ContactForm({
  defaultSubject = DEFAULT_SUBJECTS[0],
  formTitle = "Send a message",
  fallbackEmail = "chairman@sdftrust.org",
}: {
  defaultSubject?: string;
  formTitle?: string;
  fallbackEmail?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(defaultSubject);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted" | "error">("idle");

  // TODO: Replace NEXT_PUBLIC_FORMSPREE_ENDPOINT with live Formspree / Netlify / Resend endpoint before launch
  const formEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    if (formEndpoint) {
      setStatus("submitting");
      try {
        const res = await fetch(formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, phone, subject, message }),
        });
        if (res.ok) {
          setStatus("submitted");
          return;
        }
        setStatus("error");
      } catch {
        setStatus("error");
      }
      return;
    }

    // Static fallback when no backend endpoint is configured: open pre-filled email draft and show confirmation instructions
    const mailtoBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\n\n${message}`
    );
    const mailtoSubject = encodeURIComponent(`[SDF Website] ${subject}`);
    window.location.href = `mailto:${fallbackEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setStatus("submitted");
  }

  return (
    <div className="rounded-2xl border border-hairline bg-card p-6 shadow-[0_1px_2px_rgba(31,27,22,0.04)] sm:p-8">
      <h2 className="text-[20px] font-medium text-ink">{formTitle}</h2>
      <p className="mt-1.5 text-[14px] text-ink-secondary">
        Write directly to SDF or send your enquiry to{" "}
        <a
          href={`mailto:${fallbackEmail}`}
          className="font-medium text-accent underline underline-offset-2 hover:text-accent-hover"
        >
          {fallbackEmail}
        </a>
      </p>

      {status === "submitted" ? (
        <div className="mt-6 rounded-xl border border-hairline bg-raised/60 p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} />
            <div>
              <h3 className="text-[15px] font-medium text-ink">
                {formEndpoint ? "Message received" : "Email draft prepared"}
              </h3>
              <p className="mt-1 text-[14px] leading-relaxed text-ink-secondary">
                {formEndpoint
                  ? "Thank you for contacting Sustainable Development Foundation. Our team will respond via email."
                  : `If your mail client did not open automatically, please write directly to ${fallbackEmail}.`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setMessage("");
                }}
                className="mt-3 text-[13px] font-medium text-accent hover:text-accent-hover"
              >
                Send another enquiry
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-[13px] font-medium text-ink">
                Full name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1.5 h-10 w-full rounded-lg border border-hairline-strong bg-page px-3 text-[14px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-[13px] font-medium text-ink">
                Email address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@organisation.org"
                className="mt-1.5 h-10 w-full rounded-lg border border-hairline-strong bg-page px-3 text-[14px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-phone" className="block text-[13px] font-medium text-ink">
                Phone number (optional)
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXXXXXXX"
                className="mt-1.5 h-10 w-full rounded-lg border border-hairline-strong bg-page px-3 text-[14px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-[13px] font-medium text-ink">
                Subject
              </label>
              <select
                id="contact-subject"
                name="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1.5 h-10 w-full rounded-lg border border-hairline-strong bg-page px-3 text-[14px] text-ink focus:border-accent focus:outline-none"
              >
                {DEFAULT_SUBJECTS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-[13px] font-medium text-ink">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share details of your enquiry, programme interest, or partnership scope"
              className="mt-1.5 w-full rounded-lg border border-hairline-strong bg-page p-3 text-[14px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
            />
          </div>

          {status === "error" && (
            <p className="text-[13px] text-negative">
              Unable to submit the form automatically. Please email {fallbackEmail} directly.
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-5 text-[14px] font-medium text-card transition-colors duration-150 ease-unslop hover:bg-accent-hover active:scale-[0.98] disabled:opacity-60"
            >
              <Mail className="h-4 w-4" strokeWidth={1.5} />
              <span>{status === "submitting" ? "Sending..." : "Send enquiry"}</span>
            </button>
            <span className="text-[12px] text-ink-muted">
              No third-party trackers are used on this form.
            </span>
          </div>
        </form>
      )}
    </div>
  );
}
