"use client";

import { useState } from "react";

type BaptismType = "infant" | "adult" | "";

export default function BaptismPage() {
  const [submitted, setSubmitted] = useState(false);
  const [baptismType, setBaptismType] = useState<BaptismType>("");
  const [form, setForm] = useState({
    contactName: "", email: "", phone: "", address: "",
    personName: "", baptismalName: "", dob: "",
    fatherName: "", fatherBaptismalName: "", motherName: "", motherBaptismalName: "",
    godFatherName: "", godFatherBaptismalName: "", godFatherPhone: "",
    godMotherName: "", godMotherBaptismalName: "", godMotherPhone: "",
    preferredDate: "", notes: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#fbf4ea]">
        <div className="text-center parchment-card p-12 max-w-md mx-4">
          <div className="text-[#ce9a43] text-5xl mb-4">💧</div>
          <h2 className="text-2xl font-bold text-[#003219] mb-3" style={{ fontFamily: "Playfair Display, serif" }}>
            Baptism Request Submitted!
          </h2>
          <p className="text-[#1e1a16]/75 mb-4" style={{ fontFamily: "Source Serif 4, serif" }}>
            We will contact you at {form.email || "the email provided"} to confirm the date and provide preparation instructions.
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
          <p className="text-[#ce9a43] text-sm uppercase tracking-widest mb-3">Sacrament of Initiation</p>
          <h1 className="text-white text-4xl font-bold mb-4" style={{ fontFamily: "Playfair Display, serif" }}>
            Baptism (ጥምቀት)
          </h1>
          <p className="text-white/70 max-w-xl mx-auto" style={{ fontFamily: "Source Serif 4, serif" }}>
            Baptism is the gateway to all other sacraments. Complete this form to request a baptism service.
          </p>
        </div>
      </section>

      {/* Info */}
      <section className="py-10 bg-amber-50 border-b border-[#ce9a43]/30">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <p className="text-[#1e1a16]/80 leading-relaxed" style={{ fontFamily: "Source Serif 4, serif" }}>
            Baptism is the first and most important sacrament. It washes away original sin and incorporates the
            believer into the body of Christ. Ethiopian tradition emphasizes the role of the Holy Spirit in baptism.
          </p>
        </div>
      </section>

      {/* Type Selection */}
      <section className="py-10 bg-[#fbf4ea]">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="text-xl font-bold text-[#003219] mb-4 text-center" style={{ fontFamily: "Playfair Display, serif" }}>
            Baptism Type
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {(["infant", "adult"] as BaptismType[]).map((t) => (
              <button
                key={t}
                onClick={() => setBaptismType(t)}
                className={`parchment-card p-6 text-center transition-all border-2 ${
                  baptismType === t ? "border-[#ce9a43] bg-amber-50" : "border-transparent hover:border-[#ce9a43]/40"
                }`}
              >
                <div className="text-3xl mb-2">{t === "infant" ? "👶" : "🙏"}</div>
                <p className="font-bold text-[#003219]" style={{ fontFamily: "Playfair Display, serif" }}>
                  {t === "infant" ? "Infant Baptism" : "Adult Baptism"}
                </p>
                <p className="text-xs text-[#1e1a16]/60 mt-1" style={{ fontFamily: "Source Serif 4, serif" }}>
                  {t === "infant" ? "Baptism (ጥምቀተ ክርስትና)" : "Adult Baptism"}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      {baptismType && (
        <section className="py-10 bg-white">
          <div className="container mx-auto max-w-2xl px-4">
            <div className="parchment-card p-8">
              <h2 className="text-2xl font-bold text-[#003219] mb-6" style={{ fontFamily: "Playfair Display, serif" }}>
                Baptism Request
              </h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Contact */}
                <div>
                  <h3 className="text-sm font-bold text-[#ce9a43] uppercase tracking-wider mb-3">Contact Information</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-semibold text-[#003219] mb-1">Contact Name *</label>
                      <input name="contactName" required value={form.contactName} onChange={handleChange} className="church-input" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-semibold text-[#003219] mb-1">Email *</label>
                        <input name="email" type="email" required value={form.email} onChange={handleChange} className="church-input" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#003219] mb-1">Phone *</label>
                        <input name="phone" type="tel" required value={form.phone} onChange={handleChange} className="church-input" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Person being baptized */}
                <div>
                  <h3 className="text-sm font-bold text-[#ce9a43] uppercase tracking-wider mb-3">
                    {baptismType === "infant" ? "Child Information" : "Person Being Baptized"}
                  </h3>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-semibold text-[#003219] mb-1">Full Name *</label>
                        <input name="personName" required value={form.personName} onChange={handleChange} className="church-input" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#003219] mb-1">Desired Baptismal Name</label>
                        <input name="baptismalName" value={form.baptismalName} onChange={handleChange} className="church-input" placeholder="e.g. Mariam, Mikael" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#003219] mb-1">Date of Birth *</label>
                      <input name="dob" type="date" required value={form.dob} onChange={handleChange} className="church-input" />
                    </div>
                  </div>
                </div>

                {/* Parents (for infant) */}
                {baptismType === "infant" && (
                  <div>
                    <h3 className="text-sm font-bold text-[#ce9a43] uppercase tracking-wider mb-3">Parents</h3>
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-semibold text-[#003219] mb-1">Father&apos;s Name</label>
                          <input name="fatherName" value={form.fatherName} onChange={handleChange} className="church-input" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-[#003219] mb-1">Father&apos;s Baptismal Name</label>
                          <input name="fatherBaptismalName" value={form.fatherBaptismalName} onChange={handleChange} className="church-input" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-semibold text-[#003219] mb-1">Mother&apos;s Name</label>
                          <input name="motherName" value={form.motherName} onChange={handleChange} className="church-input" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-[#003219] mb-1">Mother&apos;s Baptismal Name</label>
                          <input name="motherBaptismalName" value={form.motherBaptismalName} onChange={handleChange} className="church-input" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Godparents */}
                <div>
                  <h3 className="text-sm font-bold text-[#ce9a43] uppercase tracking-wider mb-3">Godparents</h3>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-semibold text-[#003219] mb-1">Godfather Name *</label>
                        <input name="godFatherName" required value={form.godFatherName} onChange={handleChange} className="church-input" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#003219] mb-1">Godfather Baptismal Name</label>
                        <input name="godFatherBaptismalName" value={form.godFatherBaptismalName} onChange={handleChange} className="church-input" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#003219] mb-1">Godfather Phone *</label>
                      <input name="godFatherPhone" required value={form.godFatherPhone} onChange={handleChange} className="church-input" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-semibold text-[#003219] mb-1">Godmother Name *</label>
                        <input name="godMotherName" required value={form.godMotherName} onChange={handleChange} className="church-input" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#003219] mb-1">Godmother Baptismal Name</label>
                        <input name="godMotherBaptismalName" value={form.godMotherBaptismalName} onChange={handleChange} className="church-input" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#003219] mb-1">Godmother Phone *</label>
                      <input name="godMotherPhone" required value={form.godMotherPhone} onChange={handleChange} className="church-input" />
                    </div>
                  </div>
                </div>

                {/* Date & Notes */}
                <div>
                  <h3 className="text-sm font-bold text-[#ce9a43] uppercase tracking-wider mb-3">Contact & Preferred Date</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-semibold text-[#003219] mb-1">Preferred Date</label>
                      <input name="preferredDate" type="date" value={form.preferredDate} onChange={handleChange} className="church-input" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#003219] mb-1">Additional Notes</label>
                      <textarea name="notes" value={form.notes} onChange={handleChange} rows={3} className="church-input resize-none" />
                    </div>
                  </div>
                </div>

                <button type="submit" className="btn-gold w-full text-center">
                  Submit Baptism Request
                </button>
              </form>
            </div>
          </div>
        </section>
      )}

      {!baptismType && (
        <section className="py-16 bg-[#fbf4ea] text-center">
          <p className="text-[#1e1a16]/50" style={{ fontFamily: "Source Serif 4, serif" }}>
            Please select a baptism type above to continue.
          </p>
        </section>
      )}
    </>
  );
}
