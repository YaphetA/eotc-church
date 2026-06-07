"use client";

import { useState } from "react";

export default function MembershipPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", state: "", zip: "",
    baptized: "", previousChurch: "", membershipType: "full",
    notes: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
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
          <div className="text-[#ce9a43] text-5xl mb-4">✝</div>
          <h2 className="text-2xl font-bold text-[#003219] mb-3" style={{ fontFamily: "Playfair Display, serif" }}>
            Application Submitted!
          </h2>
          <p className="text-[#1e1a16]/75 mb-6" style={{ fontFamily: "Source Serif 4, serif" }}>
            Thank you for your interest in becoming a member. Our church office will contact you within 3–5 business days.
          </p>
          <p className="text-sm text-[#1e1a16]/50">
            Contact our church office for assistance with your membership application.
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
          <p className="text-[#ce9a43] text-sm uppercase tracking-widest mb-3">Join Our Family</p>
          <h1 className="text-white text-4xl font-bold mb-4" style={{ fontFamily: "Playfair Display, serif" }}>
            Church Membership
          </h1>
          <p className="text-white/70 max-w-xl mx-auto" style={{ fontFamily: "Source Serif 4, serif" }}>
            Become part of our congregation and participate fully in the life of the church.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 bg-[#fbf4ea]">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: "🕊", title: "Full Sacramental Life", text: "Access to all seven sacraments of the Church including Holy Communion and Confession." },
              { icon: "📿", title: "Pastoral Care", text: "Community support and pastoral care from our clergy for you and your family." },
              { icon: "🎓", title: "Courses & Programs", text: "Access to church courses, youth programs, and community events throughout the year." },
            ].map((b) => (
              <div key={b.title} className="parchment-card p-6 text-center">
                <div className="text-3xl mb-3">{b.icon}</div>
                <h3 className="font-bold text-[#003219] mb-2" style={{ fontFamily: "Playfair Display, serif" }}>{b.title}</h3>
                <p className="text-sm text-[#1e1a16]/70" style={{ fontFamily: "Source Serif 4, serif" }}>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-2xl px-4">
          <div className="parchment-card p-8">
            <h2 className="text-2xl font-bold text-[#003219] mb-2" style={{ fontFamily: "Playfair Display, serif" }}>
              Membership Application
            </h2>
            <p className="text-sm text-[#1e1a16]/60 mb-6" style={{ fontFamily: "Source Serif 4, serif" }}>
              * Required fields. Your information is kept confidential and used only for church records.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#003219] mb-1">First Name *</label>
                  <input name="firstName" required value={form.firstName} onChange={handleChange} className="church-input" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#003219] mb-1">Last Name *</label>
                  <input name="lastName" required value={form.lastName} onChange={handleChange} className="church-input" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#003219] mb-1">Email *</label>
                <input name="email" type="email" required value={form.email} onChange={handleChange} className="church-input" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#003219] mb-1">Phone</label>
                <input name="phone" type="tel" value={form.phone} onChange={handleChange} className="church-input" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#003219] mb-1">Address</label>
                <input name="address" value={form.address} onChange={handleChange} className="church-input" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#003219] mb-1">City</label>
                  <input name="city" value={form.city} onChange={handleChange} className="church-input" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#003219] mb-1">State</label>
                  <input name="state" value={form.state} onChange={handleChange} className="church-input" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#003219] mb-1">ZIP</label>
                  <input name="zip" value={form.zip} onChange={handleChange} className="church-input" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#003219] mb-1">Are you baptized? *</label>
                <select name="baptized" required value={form.baptized} onChange={handleChange} className="church-input">
                  <option value="">Select...</option>
                  <option value="yes">Yes, I am baptized</option>
                  <option value="no">No, I need to be baptized</option>
                  <option value="other">Other Christian baptism</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#003219] mb-1">Previous Church (if any)</label>
                <input name="previousChurch" value={form.previousChurch} onChange={handleChange} className="church-input" placeholder="Name of your previous church" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#003219] mb-1">Membership Type</label>
                <select name="membershipType" value={form.membershipType} onChange={handleChange} className="church-input">
                  <option value="full">Full Member</option>
                  <option value="associate">Associate Member</option>
                  <option value="student">Student Member</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#003219] mb-1">Additional Notes</label>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  rows={3}
                  className="church-input resize-none"
                  placeholder="Any questions or special circumstances..."
                />
              </div>
              <button type="submit" className="btn-church w-full text-center">
                Submit Application
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
