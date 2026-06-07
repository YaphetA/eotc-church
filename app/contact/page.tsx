"use client";

import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Header */}
      <section className="bg-[#003219] py-16">
        <div className="container mx-auto max-w-6xl px-4 text-center">
          <p className="text-[#ce9a43] text-sm uppercase tracking-widest mb-3">Get in Touch</p>
          <h1 className="text-white text-4xl font-bold mb-4" style={{ fontFamily: "Playfair Display, serif" }}>
            Contact Us
          </h1>
          <p className="text-white/70 max-w-xl mx-auto" style={{ fontFamily: "Source Serif 4, serif" }}>
            We would love to hear from you. Reach out with any questions, prayer requests, or to learn more about our community.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#fbf4ea]">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-[#003219] mb-6" style={{ fontFamily: "Playfair Display, serif" }}>
                Church Information
              </h2>
              <div className="space-y-5">
                {[
                  {
                    icon: "📍",
                    title: "Address",
                    lines: ["123 Church Street", "City, State 00000"],
                  },
                  {
                    icon: "📧",
                    title: "Email",
                    lines: ["info@eotchurch.org", "giving@eotchurch.org"],
                  },
                  {
                    icon: "🕐",
                    title: "Office Hours",
                    lines: ["Monday–Friday: 9am–5pm", "Sunday: After liturgy"],
                  },
                  {
                    icon: "✝",
                    title: "Sunday Service",
                    lines: ["Matins: 5:00 AM", "Divine Liturgy (Kidase): 8:00 AM"],
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="text-2xl w-8 text-center">{item.icon}</div>
                    <div>
                      <p className="font-bold text-[#003219] mb-1">{item.title}</p>
                      {item.lines.map((l) => (
                        <p key={l} className="text-[#1e1a16]/70 text-sm" style={{ fontFamily: "Source Serif 4, serif" }}>
                          {l}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-[#003219] rounded-xl p-6 text-center">
                <p
                  className="font-ethiopic text-[#ce9a43] text-xl mb-2"
                  style={{ fontFamily: "Noto Serif Ethiopic, serif" }}
                >
                  እንኳን ደህና መጡ
                </p>
                <p className="text-white/80 text-sm italic" style={{ fontFamily: "Source Serif 4, serif" }}>
                  "Welcome" — You are always welcome in God&apos;s house.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              {submitted ? (
                <div className="parchment-card p-8 text-center">
                  <div className="text-[#ce9a43] text-5xl mb-4">✝</div>
                  <h3 className="text-xl font-bold text-[#003219] mb-3" style={{ fontFamily: "Playfair Display, serif" }}>
                    Message Sent!
                  </h3>
                  <p className="text-[#1e1a16]/75 text-sm" style={{ fontFamily: "Source Serif 4, serif" }}>
                    Thank you for contacting us. We will respond within 1–2 business days.
                  </p>
                </div>
              ) : (
                <div className="parchment-card p-8">
                  <h2 className="text-2xl font-bold text-[#003219] mb-6" style={{ fontFamily: "Playfair Display, serif" }}>
                    Send a Message
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-[#003219] mb-1">Your Name *</label>
                      <input name="name" required value={form.name} onChange={handleChange} className="church-input" />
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
                      <label className="block text-sm font-semibold text-[#003219] mb-1">Subject *</label>
                      <select name="subject" required value={form.subject} onChange={handleChange} className="church-input">
                        <option value="">Select a topic...</option>
                        <option value="general">General Inquiry</option>
                        <option value="membership">Membership</option>
                        <option value="baptism">Baptism</option>
                        <option value="marriage">Marriage</option>
                        <option value="funeral">Funeral Services</option>
                        <option value="prayer">Prayer Request</option>
                        <option value="giving">Giving / Donations</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#003219] mb-1">Message *</label>
                      <textarea
                        name="message"
                        required
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                        className="church-input resize-none"
                        placeholder="How can we help you?"
                      />
                    </div>
                    <button type="submit" className="btn-church w-full text-center">
                      Send Message
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
