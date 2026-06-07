"use client";

import { useState } from "react";

const givingOptions = [
  { amount: 25, label: "$25" },
  { amount: 50, label: "$50" },
  { amount: 100, label: "$100" },
  { amount: 250, label: "$250" },
  { amount: 500, label: "$500" },
];

const givingCategories = [
  { id: "tithe", label: "Tithe (ዐሥራት)", description: "Regular tithe offering to support church operations." },
  { id: "building", label: "Building Fund", description: "Contribute to our church building and maintenance." },
  { id: "missions", label: "Missions & Outreach", description: "Support community outreach and charitable assistance." },
  { id: "education", label: "Education Fund", description: "Support church courses, Sunday school, and youth programs." },
  { id: "clergy", label: "Clergy Support", description: "Support our priests, deacons, and church staff." },
];

export default function DonationsPage() {
  const [amount, setAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState("");
  const [category, setCategory] = useState("tithe");
  const [frequency, setFrequency] = useState("one-time");
  const [submitted, setSubmitted] = useState(false);

  const finalAmount = customAmount ? parseFloat(customAmount) : amount;

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#fbf4ea]">
        <div className="text-center parchment-card p-12 max-w-md mx-4">
          <div className="text-[#ce9a43] text-5xl mb-4">🙏</div>
          <h2 className="text-2xl font-bold text-[#003219] mb-3" style={{ fontFamily: "Playfair Display, serif" }}>
            Thank You for Your Gift!
          </h2>
          <p className="text-[#1e1a16]/75" style={{ fontFamily: "Source Serif 4, serif" }}>
            Your generous contribution of <strong>${finalAmount.toFixed(2)}</strong> has been received.
            May God bless you abundantly for your faithfulness.
          </p>
          <p className="text-sm text-[#1e1a16]/50 mt-4">
            Contact our stewardship team at{" "}
            <a href="mailto:giving@eotchurch.org" className="text-[#ce9a43]">giving@eotchurch.org</a>
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <section className="bg-[#003219] py-16">
        <div className="container mx-auto max-w-6xl px-4 text-center">
          <p className="text-[#ce9a43] text-sm uppercase tracking-widest mb-3">Stewardship</p>
          <h1 className="text-white text-4xl font-bold mb-4" style={{ fontFamily: "Playfair Display, serif" }}>
            Give & Support the Church
          </h1>
          <p className="text-white/70 max-w-xl mx-auto" style={{ fontFamily: "Source Serif 4, serif" }}>
            Your generous giving ensures stable funding for our programs and community outreach.
          </p>
        </div>
      </section>

      {/* Why Give */}
      <section className="py-12 bg-amber-50 border-b border-[#ce9a43]/30">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <p
            className="font-ethiopic text-[#ce9a43] text-xl mb-3"
            style={{ fontFamily: "Noto Serif Ethiopic, serif" }}
          >
            ስጥ ወደ ጌታ ደስ ብሎህ
          </p>
          <p className="text-[#1e1a16]/75 italic" style={{ fontFamily: "Source Serif 4, serif" }}>
            "Give to the Lord with a joyful heart" — The Orthodox tradition calls us to generous stewardship as an act of worship.
          </p>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-16 bg-[#fbf4ea]">
        <div className="container mx-auto max-w-2xl px-4">
          <div className="parchment-card p-8">
            <h2 className="text-2xl font-bold text-[#003219] mb-6" style={{ fontFamily: "Playfair Display, serif" }}>
              Make a Gift
            </h2>

            {/* Frequency */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-[#003219] mb-2">Giving Frequency</label>
              <div className="grid grid-cols-3 gap-2">
                {["one-time", "monthly", "annually"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFrequency(f)}
                    className={`py-2 px-3 rounded text-sm font-medium border transition-colors ${
                      frequency === f
                        ? "bg-[#003219] text-[#fbf4ea] border-[#003219]"
                        : "bg-white border-[oklch(87%_0.025_75)] text-[#1e1a16] hover:border-[#ce9a43]"
                    }`}
                  >
                    {f === "one-time" ? "One Time" : f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Amount */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-[#003219] mb-2">Select Amount</label>
              <div className="grid grid-cols-3 gap-2 mb-3">
                {givingOptions.map((o) => (
                  <button
                    key={o.amount}
                    onClick={() => { setAmount(o.amount); setCustomAmount(""); }}
                    className={`py-2 px-3 rounded text-sm font-bold border transition-colors ${
                      amount === o.amount && !customAmount
                        ? "bg-[#ce9a43] text-white border-[#ce9a43]"
                        : "bg-white border-[oklch(87%_0.025_75)] text-[#1e1a16] hover:border-[#ce9a43]"
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
              <div>
                <label className="block text-xs text-[#1e1a16]/60 mb-1">Or enter custom amount</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#1e1a16]/50">$</span>
                  <input
                    type="number"
                    min="1"
                    placeholder="0.00"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="church-input pl-6"
                  />
                </div>
              </div>
            </div>

            {/* Category */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-[#003219] mb-2">Giving Category</label>
              <div className="space-y-2">
                {givingCategories.map((c) => (
                  <label
                    key={c.id}
                    className={`flex items-start gap-3 p-3 rounded cursor-pointer border transition-colors ${
                      category === c.id
                        ? "border-[#ce9a43] bg-amber-50"
                        : "border-[oklch(87%_0.025_75)] hover:border-[#ce9a43]/40"
                    }`}
                  >
                    <input
                      type="radio"
                      name="category"
                      value={c.id}
                      checked={category === c.id}
                      onChange={() => setCategory(c.id)}
                      className="mt-0.5 accent-[#003219]"
                    />
                    <div>
                      <p className="font-semibold text-[#003219] text-sm">{c.label}</p>
                      <p className="text-xs text-[#1e1a16]/60">{c.description}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="bg-[#003219] rounded-lg p-4 mb-6 text-center">
              <p className="text-white/70 text-sm">Your gift</p>
              <p className="text-[#ce9a43] text-3xl font-bold" style={{ fontFamily: "Playfair Display, serif" }}>
                ${finalAmount.toFixed(2)}
              </p>
              <p className="text-white/60 text-xs capitalize">{frequency}</p>
            </div>

            <button
              onClick={() => setSubmitted(true)}
              className="btn-gold w-full text-center text-lg"
            >
              Donate Now →
            </button>

            <p className="text-center text-xs text-[#1e1a16]/50 mt-4" style={{ fontFamily: "Source Serif 4, serif" }}>
              Contact giving@eotchurch.org for banking details or other giving methods.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
