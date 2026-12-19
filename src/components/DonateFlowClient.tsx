"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  CreditCard,
  Info,
  Lock,
  Printer,
  QrCode,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

const PRESET_AMOUNTS = [500, 1000, 2500, 5000, 10000];

const ALLOCATIONS = [
  "Where needed most",
  "Health & Maternal Nutrition",
  "Education & Green Village Schools",
  "Agriculture & Farmer Training",
  "Women Livelihood & Artisan Crafts",
  "Gender Equality & Inclusion",
  "Environment & Climate Resilience",
  "Water and Sanitation (WASH)",
];

const BANKS = [
  "State Bank of India",
  "HDFC Bank",
  "ICICI Bank",
  "Axis Bank",
  "Punjab National Bank",
  "Kotak Mahindra Bank",
  "Bank of Baroda",
];

type Step = "details" | "gateway" | "receipt";
type PayMethod = "upi" | "card" | "netbanking";

export function DonateFlowClient() {
  const [step, setStep] = useState<Step>("details");
  const [frequency, setFrequency] = useState<"one-time" | "monthly">("one-time");
  const [amount, setAmount] = useState("1000");
  const [allocation, setAllocation] = useState(ALLOCATIONS[0]);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [want80G, setWant80G] = useState(false);
  const [pan, setPan] = useState("");

  const [method, setMethod] = useState<PayMethod>("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const [selectedBank, setSelectedBank] = useState(BANKS[0]);

  const [refId] = useState(() => `SDF-${new Date().getFullYear()}-${String(104200 + Math.floor(Math.random() * 900))}`);
  const numericAmount = Math.max(1, Number(amount) || 0);
  const formattedAmount = numericAmount.toLocaleString("en-IN");

  function handleDetailsSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || numericAmount < 1) return;
    setStep("gateway");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handlePaymentSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStep("receipt");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="mx-auto max-w-[1040px]">
      {/* Step indicator */}
      <div className="mb-8 flex items-center justify-center gap-2 sm:gap-4">
        {[
          { id: "details", label: "1. Your Details" },
          { id: "gateway", label: "2. Payment" },
          { id: "receipt", label: "3. Confirmation" },
        ].map((item, idx) => {
          const order = { details: 0, gateway: 1, receipt: 2 };
          const active = step === item.id;
          const done = order[step] > idx;
          return (
            <div key={item.id} className="flex items-center gap-2 sm:gap-4">
              <div
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors sm:px-4 sm:text-[13px] ${
                  active
                    ? "bg-accent text-white"
                    : done
                    ? "bg-accent-tint text-accent"
                    : "bg-raised text-ink-muted"
                }`}
              >
                {done && <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} />}
                <span>{item.label}</span>
              </div>
              {idx < 2 && <span className="hidden h-px w-8 bg-hairline-strong sm:block" />}
            </div>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {step === "details" && (
          <motion.form
            key="step-details"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handleDetailsSubmit}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            <div className="space-y-6 rounded-3xl border border-hairline bg-card p-6 shadow-[0_8px_32px_rgba(17,24,21,0.05)] sm:p-8 lg:col-span-8">
              <div>
                <h2 className="font-serif text-[26px] font-medium text-ink">
                  Contribution Amount
                </h2>
                <p className="mt-1 text-[14px] text-ink-secondary">
                  Choose a suggested amount or enter any custom amount in INR.
                </p>

                <div className="mt-4 inline-flex rounded-full border border-hairline bg-page p-1">
                  {(["one-time", "monthly"] as const).map((freq) => (
                    <button
                      key={freq}
                      type="button"
                      onClick={() => setFrequency(freq)}
                      className={`rounded-full px-5 py-2 text-[13.5px] font-semibold capitalize transition-colors ${
                        frequency === freq
                          ? "bg-accent text-white"
                          : "text-ink-secondary hover:text-ink"
                      }`}
                    >
                      {freq === "one-time" ? "One-time" : "Monthly"}
                    </button>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {PRESET_AMOUNTS.map((val) => {
                    const active = amount === String(val);
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setAmount(String(val))}
                        className={`h-11 rounded-xl border px-4 text-[14px] font-semibold tabular-nums transition-colors ${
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

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="donate-amount" className="block text-[13px] font-medium text-ink">
                      Custom Amount (INR)
                    </label>
                    <input
                      id="donate-amount"
                      type="number"
                      min="1"
                      required
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="mt-1.5 h-12 w-full rounded-xl border-2 border-accent/50 bg-white px-4 text-[17px] font-semibold text-ink tabular-nums focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="donate-alloc" className="block text-[13px] font-medium text-ink">
                      Support Area
                    </label>
                    <select
                      id="donate-alloc"
                      value={allocation}
                      onChange={(e) => setAllocation(e.target.value)}
                      className="mt-1.5 h-12 w-full rounded-xl border border-hairline-strong bg-page px-3.5 text-[14px] text-ink focus:border-accent focus:bg-white focus:outline-none"
                    >
                      {ALLOCATIONS.map((a) => (
                        <option key={a} value={a}>
                          {a}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="border-t border-hairline pt-6">
                <h2 className="font-serif text-[22px] font-medium text-ink">
                  Donor &amp; Contact Details
                </h2>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="d-fname" className="block text-[13px] font-medium text-ink">
                      First Name *
                    </label>
                    <input
                      id="d-fname"
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First name"
                      className="mt-1.5 h-11 w-full rounded-xl border border-hairline-strong bg-page px-3.5 text-[14px] text-ink focus:border-accent focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="d-lname" className="block text-[13px] font-medium text-ink">
                      Last Name *
                    </label>
                    <input
                      id="d-lname"
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Last name"
                      className="mt-1.5 h-11 w-full rounded-xl border border-hairline-strong bg-page px-3.5 text-[14px] text-ink focus:border-accent focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="d-email" className="block text-[13px] font-medium text-ink">
                      Email Address *
                    </label>
                    <input
                      id="d-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 h-11 w-full rounded-xl border border-hairline-strong bg-page px-3.5 text-[14px] text-ink focus:border-accent focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="d-phone" className="block text-[13px] font-medium text-ink">
                      Phone Number *
                    </label>
                    <input
                      id="d-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="mt-1.5 h-11 w-full rounded-xl border border-hairline-strong bg-page px-3.5 text-[14px] text-ink focus:border-accent focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4 space-y-4">
                  <div>
                    <label htmlFor="d-address" className="block text-[13px] font-medium text-ink">
                      Residential Address *
                    </label>
                    <input
                      id="d-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House / Flat no., Street, Locality"
                      className="mt-1.5 h-11 w-full rounded-xl border border-hairline-strong bg-page px-3.5 text-[14px] text-ink focus:border-accent focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label htmlFor="d-city" className="block text-[13px] font-medium text-ink">
                        City *
                      </label>
                      <input
                        id="d-city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="City"
                        className="mt-1.5 h-11 w-full rounded-xl border border-hairline-strong bg-page px-3.5 text-[14px] text-ink focus:border-accent focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="d-state" className="block text-[13px] font-medium text-ink">
                        State *
                      </label>
                      <input
                        id="d-state"
                        type="text"
                        required
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        placeholder="State"
                        className="mt-1.5 h-11 w-full rounded-xl border border-hairline-strong bg-page px-3.5 text-[14px] text-ink focus:border-accent focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="d-pin" className="block text-[13px] font-medium text-ink">
                        PIN Code *
                      </label>
                      <input
                        id="d-pin"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        required
                        value={pinCode}
                        onChange={(e) => setPinCode(e.target.value)}
                        placeholder="110059"
                        className="mt-1.5 h-11 w-full rounded-xl border border-hairline-strong bg-page px-3.5 text-[14px] text-ink tabular-nums focus:border-accent focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-hairline bg-page p-4">
                  <label className="flex cursor-pointer items-center gap-3 text-[14px] font-medium text-ink">
                    <input
                      type="checkbox"
                      checked={want80G}
                      onChange={(e) => setWant80G(e.target.checked)}
                      className="h-4 w-4 rounded accent-accent"
                    />
                    <span>I want an 80G Tax Exemption Receipt</span>
                  </label>
                  {want80G && (
                    <div className="mt-3">
                      <label htmlFor="d-pan" className="block text-[12.5px] font-medium text-ink-secondary">
                        PAN Number (optional for preview)
                      </label>
                      <input
                        id="d-pan"
                        type="text"
                        maxLength={10}
                        value={pan}
                        onChange={(e) => setPan(e.target.value.toUpperCase())}
                        placeholder="ABCDE1234F"
                        className="mt-1 h-10 w-full rounded-lg border border-hairline-strong bg-white px-3 text-[14px] uppercase text-ink focus:border-accent focus:outline-none sm:max-w-xs"
                      />
                    </div>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-[15px] font-semibold text-white shadow-[0_8px_22px_rgba(29,93,66,0.28)] transition-colors hover:bg-accent-hover active:scale-[0.99]"
              >
                <span>Proceed to Payment (₹{formattedAmount})</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            {/* Right Summary Sidebar */}
            <aside className="space-y-4 lg:col-span-4">
              <div className="sticky top-24 rounded-3xl border border-hairline bg-card p-6 shadow-[0_6px_24px_rgba(17,24,21,0.04)]">
                <p className="text-[12px] font-semibold text-accent">
                  Contribution Summary
                </p>
                <p className="mt-2 font-serif text-[36px] font-medium leading-none text-ink tabular-nums">
                  ₹{formattedAmount}
                </p>
                <p className="mt-1 text-[13px] capitalize text-ink-muted">
                  {frequency} contribution
                </p>

                <dl className="mt-5 space-y-2.5 border-t border-hairline pt-4 text-[13.5px]">
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-muted">Allocation</dt>
                    <dd className="text-right font-medium text-ink">{allocation}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-muted">Organisation</dt>
                    <dd className="text-right font-medium text-ink">SDF Trust</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-muted">80G Receipt</dt>
                    <dd className="text-right font-medium text-ink">{want80G ? "Requested" : "No"}</dd>
                  </div>
                </dl>

                <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-page p-3.5 text-[12px] leading-relaxed text-ink-secondary">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} />
                  <span>
                    Sustainable Development Foundation is registered under the Indian Trust Registration Act 1882 (16 September 2014).
                  </span>
                </div>
              </div>
            </aside>
          </motion.form>
        )}

        {step === "gateway" && (
          <motion.form
            key="step-gateway"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handlePaymentSubmit}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            <div className="space-y-6 rounded-3xl border border-hairline bg-card p-6 shadow-[0_8px_32px_rgba(17,24,21,0.06)] sm:p-8 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white">
                    <Lock className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h2 className="font-serif text-[22px] font-medium text-ink">
                      Payment Gateway
                    </h2>
                    <p className="text-[12.5px] text-ink-muted">
                      Choose your preferred payment method
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setStep("details")}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent hover:underline"
                >
                  <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Edit details</span>
                </button>
              </div>

              <div className="flex items-start gap-2.5 rounded-2xl border border-water/25 bg-water-tint p-4 text-[13px] text-ink">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-water" strokeWidth={1.75} />
                <span>
                  Frontend checkout preview only. No live payment gateway is connected and no money will be charged.
                </span>
              </div>

              {/* Payment method tabs */}
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: "upi", label: "UPI / QR", Icon: Smartphone },
                  { id: "card", label: "Card", Icon: CreditCard },
                  { id: "netbanking", label: "Net Banking", Icon: Building2 },
                ].map(({ id, label, Icon }) => {
                  const active = method === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setMethod(id as PayMethod)}
                      className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border p-3.5 text-[13px] font-semibold transition-colors sm:flex-row sm:gap-2 ${
                        active
                          ? "border-accent bg-accent-tint text-accent"
                          : "border-hairline bg-page text-ink-secondary hover:bg-raised hover:text-ink"
                      }`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>

              {method === "upi" && (
                <div className="space-y-5 rounded-2xl border border-hairline bg-page p-5 sm:p-6">
                  <div className="flex flex-col items-center gap-4 sm:flex-row">
                    <div className="flex h-36 w-36 shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-hairline-strong bg-white text-ink-muted">
                      <QrCode className="h-16 w-16 text-accent/70" strokeWidth={1.2} />
                      <span className="mt-1 text-[11px] font-medium">Sample QR Slot</span>
                    </div>
                    <div className="space-y-2 text-center sm:text-left">
                      <p className="text-[15px] font-semibold text-ink">
                        Pay ₹{formattedAmount} with any UPI app
                      </p>
                      <p className="text-[13px] leading-relaxed text-ink-secondary">
                        Google Pay, PhonePe, Paytm, BHIM or any UPI app. Live merchant QR will appear here once gateway credentials are connected.
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-hairline pt-4">
                    <label htmlFor="pay-upi" className="block text-[13px] font-medium text-ink">
                      Or enter UPI ID
                    </label>
                    <input
                      id="pay-upi"
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="name@okhdfcbank"
                      className="mt-1.5 h-11 w-full rounded-xl border border-hairline-strong bg-white px-3.5 text-[14px] text-ink focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {method === "card" && (
                <div className="space-y-4 rounded-2xl border border-hairline bg-page p-5 sm:p-6">
                  <div>
                    <label htmlFor="c-num" className="block text-[13px] font-medium text-ink">
                      Card Number
                    </label>
                    <input
                      id="c-num"
                      type="text"
                      inputMode="numeric"
                      maxLength={19}
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4111 1111 1111 1111"
                      className="mt-1.5 h-11 w-full rounded-xl border border-hairline-strong bg-white px-3.5 text-[14px] tabular-nums text-ink focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-name" className="block text-[13px] font-medium text-ink">
                      Name on Card
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder={`${firstName} ${lastName}`.trim() || "Cardholder Name"}
                      className="mt-1.5 h-11 w-full rounded-xl border border-hairline-strong bg-white px-3.5 text-[14px] text-ink focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-exp" className="block text-[13px] font-medium text-ink">
                        Expiry (MM/YY)
                      </label>
                      <input
                        id="c-exp"
                        type="text"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="08/29"
                        className="mt-1.5 h-11 w-full rounded-xl border border-hairline-strong bg-white px-3.5 text-[14px] tabular-nums text-ink focus:border-accent focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-cvv" className="block text-[13px] font-medium text-ink">
                        CVV
                      </label>
                      <input
                        id="c-cvv"
                        type="password"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="***"
                        className="mt-1.5 h-11 w-full rounded-xl border border-hairline-strong bg-white px-3.5 text-[14px] tabular-nums text-ink focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {method === "netbanking" && (
                <div className="space-y-3 rounded-2xl border border-hairline bg-page p-5 sm:p-6">
                  <label htmlFor="nb-bank" className="block text-[13px] font-medium text-ink">
                    Select Bank
                  </label>
                  <select
                    id="nb-bank"
                    value={selectedBank}
                    onChange={(e) => setSelectedBank(e.target.value)}
                    className="h-11 w-full rounded-xl border border-hairline-strong bg-white px-3.5 text-[14px] text-ink focus:border-accent focus:outline-none"
                  >
                    {BANKS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-[15px] font-semibold text-white shadow-[0_8px_22px_rgba(29,93,66,0.28)] transition-colors hover:bg-accent-hover active:scale-[0.99]"
              >
                <Lock className="h-4 w-4" strokeWidth={1.75} />
                <span>Complete Payment Preview (₹{formattedAmount})</span>
              </button>
            </div>

            <aside className="lg:col-span-4">
              <div className="rounded-3xl border border-hairline bg-card p-6 shadow-[0_6px_24px_rgba(17,24,21,0.04)]">
                <p className="text-[12px] font-semibold text-accent">Order Summary</p>
                <p className="mt-2 font-serif text-[32px] font-medium text-ink tabular-nums">
                  ₹{formattedAmount}
                </p>
                <dl className="mt-4 space-y-2.5 border-t border-hairline pt-4 text-[13px]">
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-muted">Donor</dt>
                    <dd className="text-right font-medium text-ink">
                      {firstName} {lastName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-muted">Email</dt>
                    <dd className="truncate text-right font-medium text-ink">{email}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-muted">Location</dt>
                    <dd className="text-right font-medium text-ink">
                      {city}, {stateName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-muted">Purpose</dt>
                    <dd className="text-right font-medium text-ink">{allocation}</dd>
                  </div>
                </dl>
              </div>
            </aside>
          </motion.form>
        )}

        {step === "receipt" && (
          <motion.div
            key="step-receipt"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-2xl rounded-3xl border border-hairline bg-card p-7 text-center shadow-[0_12px_36px_rgba(17,24,21,0.06)] sm:p-10"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white">
              <CheckCircle2 className="h-7 w-7" strokeWidth={1.75} />
            </div>
            <h2 className="mt-4 font-serif text-[30px] font-medium text-ink">
              Thank You for Your Preview Pledge
            </h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-ink-secondary">
              This is a frontend checkout confirmation preview. No payment has been deducted. When a live gateway is connected, this screen will issue the official receipt.
            </p>

            <dl className="mt-6 space-y-2.5 rounded-2xl border border-hairline bg-page p-5 text-left text-[14px]">
              <div className="flex justify-between gap-3">
                <dt className="text-ink-muted">Reference ID</dt>
                <dd className="font-semibold text-ink tabular-nums">{refId}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-muted">Amount</dt>
                <dd className="font-semibold text-accent tabular-nums">₹{formattedAmount}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-muted">Donor</dt>
                <dd className="font-medium text-ink">
                  {firstName} {lastName}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-muted">Allocation</dt>
                <dd className="font-medium text-ink">{allocation}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-muted">Payment Method</dt>
                <dd className="font-medium uppercase text-ink">{method}</dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-hairline-strong bg-page px-5 text-[14px] font-medium text-ink hover:bg-raised"
              >
                <Printer className="h-4 w-4" strokeWidth={1.6} />
                <span>Print Summary</span>
              </button>
              <Link
                href="/"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-6 text-[14px] font-semibold text-white hover:bg-accent-hover"
              >
                <span>Return Home</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
