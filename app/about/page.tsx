import Link from "next/link";

const leaders = [
  { title: "Abba", name: "Kesis Tewodros Haile", role: "Head Priest", amharic: "ቄስ ቴዎድሮስ ሃይሌ" },
  { title: "Abba", name: "Deacon Mikael Girma", role: "Senior Deacon", amharic: "ዲያቆን ሚካኤል ጊርማ" },
  { title: "Ato", name: "Yohannes Bekele", role: "Church Council Chair", amharic: "ዮሐንስ በቀለ" },
];

const values = [
  { icon: "✝", title: "Apostolic Faith", text: "We hold fast to the faith delivered to the saints, preserved in scripture, tradition, and the Church Fathers." },
  { icon: "🕊", title: "Prayer & Fasting", text: "The Church observes over 200 fasting days per year, following the ancient practice handed down through the ages." },
  { icon: "📿", title: "Sacramental Life", text: "Seven sacraments anchor our spiritual life: Baptism, Confirmation, Eucharist, Confession, Marriage, Holy Orders, and Unction." },
  { icon: "🌍", title: "Community", text: "We serve our neighbors through charitable works, pastoral care, and outreach in the name of Christ." },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-[#003219] py-16">
        <div className="container mx-auto max-w-6xl px-4 text-center">
          <p className="text-[#ce9a43] text-sm uppercase tracking-widest mb-3">Who We Are</p>
          <h1 className="text-white text-4xl font-bold mb-4" style={{ fontFamily: "Playfair Display, serif" }}>
            About Our Church
          </h1>
          <p className="text-white/70 max-w-xl mx-auto" style={{ fontFamily: "Source Serif 4, serif" }}>
            A community of faith rooted in 2,000 years of unbroken Christian tradition.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-[#fbf4ea]">
        <div className="container mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#ce9a43] text-sm uppercase tracking-widest mb-2">Our Mission</p>
            <h2 className="text-3xl font-bold text-[#1e1a16] mb-4" style={{ fontFamily: "Playfair Display, serif" }}>
              Ancient Faith & Tradition
            </h2>
            <div className="gold-accent-line mb-6" />
            <p className="text-[#1e1a16]/75 leading-relaxed mb-4" style={{ fontFamily: "Source Serif 4, serif" }}>
              The Ethiopian Orthodox Tewahedo Church is one of the pre-Chalcedonian Oriental Orthodox churches.
              Founded in the 4th century by Saint Frumentius (Abba Selama), our church has preserved the apostolic
              faith through millennia of history, culture, and devotion.
            </p>
            <p className="text-[#1e1a16]/75 leading-relaxed" style={{ fontFamily: "Source Serif 4, serif" }}>
              Our mission is to glorify God through worship, to nurture our congregation in the Orthodox Christian
              life, and to serve our community with love and compassion.
            </p>
          </div>
          <div className="bg-[#003219] rounded-2xl p-8 text-center">
            <span className="text-[#ce9a43] text-6xl block mb-4">✝</span>
            <p
              className="font-ethiopic text-[#ce9a43] text-2xl mb-3"
              style={{ fontFamily: "Noto Serif Ethiopic, serif" }}
            >
              ስብሐት ለእግዚአብሔር
            </p>
            <p className="text-white/80 italic text-sm" style={{ fontFamily: "Source Serif 4, serif" }}>
              "Glory be to God"
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1e1a16]" style={{ fontFamily: "Playfair Display, serif" }}>
              Our Core Values
            </h2>
            <div className="gold-accent-line mx-auto mt-4" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="parchment-card p-6 text-center">
                <div className="text-3xl mb-3">{v.icon}</div>
                <h3 className="text-[#003219] font-bold mb-2" style={{ fontFamily: "Playfair Display, serif" }}>
                  {v.title}
                </h3>
                <p className="text-sm text-[#1e1a16]/70 leading-relaxed" style={{ fontFamily: "Source Serif 4, serif" }}>
                  {v.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-[#fbf4ea]">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-12">
            <p className="text-[#ce9a43] text-sm uppercase tracking-widest mb-2">Church Leadership</p>
            <h2 className="text-3xl font-bold text-[#1e1a16]" style={{ fontFamily: "Playfair Display, serif" }}>
              Our Clergy & Council
            </h2>
            <div className="gold-accent-line mx-auto mt-4" />
          </div>
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {leaders.map((l) => (
              <div key={l.name} className="parchment-card p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-[#003219] flex items-center justify-center text-[#ce9a43] text-2xl mx-auto mb-4">
                  ✝
                </div>
                <h3 className="font-bold text-[#003219]" style={{ fontFamily: "Playfair Display, serif" }}>
                  {l.name}
                </h3>
                <p className="text-[#ce9a43] text-sm mt-1">{l.role}</p>
                <p
                  className="font-ethiopic text-[#1e1a16]/50 text-xs mt-1"
                  style={{ fontFamily: "Noto Serif Ethiopic, serif" }}
                >
                  {l.amharic}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#003219] text-center">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="text-white text-3xl font-bold mb-4" style={{ fontFamily: "Playfair Display, serif" }}>
            Ready to Join Our Family?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
            <Link href="/membership" className="btn-gold text-center">Become a Member</Link>
            <Link href="/contact" className="btn-church border border-white/30 bg-white/10 hover:bg-white/20 text-center">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
