"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Mail, X } from "lucide-react";

const AMOUNTS = [500, 1000, 2000, 5000];

export function SupportModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("1000");
  const [address, setAddress] = useState("");
  const [want80G, setWant80G] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[SDF Support] Contribution Request INR ${amount}${want80G ? " (80G Receipt Requested)" : ""}`
    );
    const body = encodeURIComponent(
      `Name: ${firstName} ${lastName}\nEmail: ${email}\nPhone: ${phone}\nAmount: INR ${amount}\nAddress: ${address}\n80G Receipt Requested: ${want80G ? "Yes" : "No"}\n\nPlease share the verified bank transfer / UPI details to complete this contribution.`
    );
    window.location.href = `mailto:chairman@sdftrust.org?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="support-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-[3px]"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-hairline bg-card p-6 shadow-[0_24px_60px_rgba(17,24,21,0.24)] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="support-modal-title"
                  className="font-serif text-[28px] font-medium leading-tight text-accent"
                >
                  Support SDF Trust
                </h2>
                <p className="mt-1 text-[14px] text-ink-secondary">
                  Your contribution directly strengthens grassroots programmes across India.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close support dialog"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-page text-ink transition-colors hover:bg-raised"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-accent/25 bg-accent-tint/60 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.75} />
                  <div>
                    <h3 className="text-[16px] font-semibold text-ink">
                      Contribution request prepared
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-ink-secondary">
                      An email draft for INR {amount} has been prepared for{" "}
                      <a
                        href="mailto:chairman@sdftrust.org"
                        className="font-medium text-accent underline underline-offset-2"
                      >
                        chairman@sdftrust.org
                      </a>
                      . Our trust office will reply with verified bank transfer / UPI details.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-4 text-[13px] font-semibold text-accent hover:underline"
                    >
                      Edit request
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First Name"
                    aria-label="First Name"
                    className="h-11 w-full rounded-xl border border-hairline-strong bg-page px-4 text-[14px] text-ink placeholder:text-ink-muted focus:border-accent focus:bg-card focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last Name"
                    aria-label="Last Name"
                    className="h-11 w-full rounded-xl border border-hairline-strong bg-page px-4 text-[14px] text-ink placeholder:text-ink-muted focus:border-accent focus:bg-card focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    aria-label="Email Address"
                    className="h-11 w-full rounded-xl border border-hairline-strong bg-page px-4 text-[14px] text-ink placeholder:text-ink-muted focus:border-accent focus:bg-card focus:outline-none"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone Number"
                    aria-label="Phone Number"
                    className="h-11 w-full rounded-xl border border-hairline-strong bg-page px-4 text-[14px] text-ink placeholder:text-ink-muted focus:border-accent focus:bg-card focus:outline-none"
                  />
                </div>

                <div>
                  <input
                    type="number"
                    min="1"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    aria-label="Contribution amount in INR"
                    className="h-12 w-full rounded-xl border-2 border-accent/60 bg-card px-4 text-[17px] font-semibold text-ink tabular-nums focus:border-accent focus:outline-none"
                  />
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {AMOUNTS.map((val) => {
                      const active = amount === String(val);
                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setAmount(String(val))}
                          className={`h-9 rounded-full border px-4 text-[13px] font-semibold tabular-nums transition-colors ${
                            active
                              ? "border-accent bg-accent text-white"
                              : "border-hairline-strong bg-page text-ink hover:bg-raised"
                          }`}
                        >
                          ₹{val.toLocaleString("en-IN")}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Residential Address"
                  aria-label="Residential Address"
                  className="h-11 w-full rounded-xl border border-hairline-strong bg-page px-4 text-[14px] text-ink placeholder:text-ink-muted focus:border-accent focus:bg-card focus:outline-none"
                />

                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-hairline bg-page px-4 py-3 text-[14px] font-medium text-ink">
                  <input
                    type="checkbox"
                    checked={want80G}
                    onChange={(e) => setWant80G(e.target.checked)}
                    className="h-4 w-4 rounded accent-accent"
                  />
                  <span>I want an 80G Tax Exemption Receipt</span>
                </label>

                <button
                  type="submit"
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-[15px] font-semibold text-white shadow-[0_8px_22px_rgba(29,93,66,0.28)] transition-colors hover:bg-accent-hover active:scale-[0.99]"
                >
                  <span>Request Verified Payment Details</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>

                <p className="flex items-center justify-center gap-2 text-[12px] text-ink-muted">
                  <Mail className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                  <span>Verified bank / UPI details sent directly from chairman@sdftrust.org</span>
                </p>
                {/* TODO: Wire live client-verified UPI QR generation once client confirms official trust bank/UPI ID and 80G registration */}
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
