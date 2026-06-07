import Link from "next/link";

const stats = [
  { label: "Years of Faith", value: "2,000+" },
  { label: "Active Members", value: "500+" },
  { label: "Weekly Services", value: "7" },
  { label: "Courses Offered", value: "12" },
];

const upcomingEvents = [
  { time: "Sunday 8:00 AM", name: "Sunday Liturgy (Kidase)", amharic: "ቅዳሴ" },
  { time: "Wednesday 6:00 PM", name: "Midweek Bible Study", amharic: "የቅዱሳት መጻህፍት ጥናት" },
  { time: "Friday 6:30 PM", name: "Evening Prayer", amharic: "ሰርክ ጸሎት" },
  { time: "Saturday 9:00 AM", name: "Sunday School", amharic: "የሰንበት ትምህርት ቤት" },
];

const ministries = [
  {
    icon: "🎵",
    title: "Deacons & Choir",
    description: "Preserving ancient liturgical chants and hymns passed down through generations.",
  },
  {
    icon: "📖",
    title: "Bible Study",
    description: "Weekly scripture study in Amharic and English for all ages.",
  },
  {
    icon: "🤝",
    title: "Community Outreach",
    description: "Serving our neighbors through charitable work and pastoral care.",
  },
  {
    icon: "🎓",
    title: "Youth Ministry",
    description: "Nurturing the next generation in the Orthodox Christian faith.",
  },
];

export default function Home() {
  return (
    <>
      {/* ── Hero Section with Video ── */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in-up">
          <p className="text-[#ce9a43] tracking-[0.3em] text-sm uppercase mb-4 font-medium">
            Ancient Faith & Tradition
          </p>
          <h1
            className="text-white text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6"
            style={{ fontFamily: "Playfair Display, Georgia, serif" }}
          >
            Ethiopian Orthodox
            <br />
            <span className="gold-shimmer">Tewahedo Church</span>
          </h1>
          <p className="text-white/85 text-lg sm:text-xl mb-4 max-w-xl mx-auto leading-relaxed" style={{ fontFamily: "Source Serif 4, serif" }}>
            2,000 Years of Unbroken Faith
          </p>
          <p
            className="font-ethiopic text-[#ce9a43]/90 text-lg mb-8"
            style={{ fontFamily: "Noto Serif Ethiopic, serif" }}
          >
            የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/sermons" className="btn-gold text-base text-center">
              Watch Sermon
            </Link>
            <Link href="/about" className="btn-church text-base text-center bg-white/10 border border-white/30 hover:bg-white/20">
              Learn More
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-[#003219] py-8">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-[#ce9a43] text-3xl font-bold mb-1" style={{ fontFamily: "Playfair Display, serif" }}>
                  {s.value}
                </div>
                <div className="text-white/70 text-sm" style={{ fontFamily: "Source Serif 4, serif" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Welcome Section ── */}
      <section className="py-20 bg-[#fbf4ea]">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center max-w-3xl mx-auto">
            <div className="cross-divider mb-6">
              <span className="text-[#ce9a43] text-xl">✝</span>
            </div>
            <h2 className="text-[#1e1a16] text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "Playfair Display, serif" }}>
              Welcome to Our Church
            </h2>
            <div className="gold-accent-line mx-auto mb-6" />
            <p className="text-[#1e1a16]/75 text-lg leading-relaxed mb-8" style={{ fontFamily: "Source Serif 4, serif" }}>
              The Ethiopian Orthodox Tewahedo Church is one of the oldest Christian churches in the world,
              founded in the 4th century. Our faith is rooted in scripture, tradition, and the Holy Spirit —
              preserving the apostolic faith through ancient liturgy, fasting, prayer, and sacramental life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/history" className="btn-church text-center">
                Our History
              </Link>
              <Link href="/membership" className="btn-gold text-center">
                Become a Member
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Services / Schedule ── */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-12">
            <p className="text-[#ce9a43] text-sm uppercase tracking-widest mb-2">Join Us</p>
            <h2 className="text-3xl font-bold text-[#1e1a16]" style={{ fontFamily: "Playfair Display, serif" }}>
              Weekly Schedule
            </h2>
            <div className="gold-accent-line mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {upcomingEvents.map((ev) => (
              <div key={ev.name} className="parchment-card p-5 flex items-start gap-4">
                <div className="text-[#ce9a43] text-2xl">✝</div>
                <div>
                  <p className="text-[#003219] text-sm font-semibold uppercase tracking-wide">{ev.time}</p>
                  <p className="text-[#1e1a16] font-medium mt-0.5">{ev.name}</p>
                  <p
                    className="text-[#ce9a43] text-sm font-ethiopic mt-0.5"
                    style={{ fontFamily: "Noto Serif Ethiopic, serif" }}
                  >
                    {ev.amharic}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/services" className="btn-church">All Services</Link>
          </div>
        </div>
      </section>

      {/* ── Ministries ── */}
      <section className="py-20 bg-[#fbf4ea]">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-12">
            <p className="text-[#ce9a43] text-sm uppercase tracking-widest mb-2">Get Involved</p>
            <h2 className="text-3xl font-bold text-[#1e1a16]" style={{ fontFamily: "Playfair Display, serif" }}>
              Our Ministries
            </h2>
            <div className="gold-accent-line mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ministries.map((m) => (
              <div key={m.title} className="parchment-card p-6 text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{m.icon}</div>
                <h3 className="text-[#003219] font-bold text-lg mb-2" style={{ fontFamily: "Playfair Display, serif" }}>
                  {m.title}
                </h3>
                <p className="text-[#1e1a16]/70 text-sm leading-relaxed" style={{ fontFamily: "Source Serif 4, serif" }}>
                  {m.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Call To Action ── */}
      <section
        className="relative py-24 bg-cover bg-center"
        style={{ backgroundColor: "#003219" }}
      >
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "repeating-linear-gradient(0deg, #ce9a43 0, #ce9a43 1px, transparent 0, transparent 50%)", backgroundSize: "40px 40px" }} />
        <div className="relative container mx-auto max-w-6xl px-4 text-center">
          <h2 className="text-white text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Playfair Display, serif" }}>
            Join Our Community of Faith
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto" style={{ fontFamily: "Source Serif 4, serif" }}>
            Whether you are new to the faith or returning home, we welcome you with open arms.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/membership" className="btn-gold text-center">
              Become a Member
            </Link>
            <Link href="/contact" className="btn-church text-center border border-white/30 bg-white/10 hover:bg-white/20">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
