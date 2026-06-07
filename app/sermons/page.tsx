const sermons = [
  {
    title: "The Baptism of Christ — Timkat",
    speaker: "Kesis Tewodros Haile",
    date: "January 19, 2025",
    duration: "45 min",
    description:
      "A deep exploration of the spiritual significance of Epiphany and the Baptism of Christ in the Jordan River.",
    category: "Holy Days",
  },
  {
    title: "Fasting as Spiritual Discipline",
    speaker: "Deacon Mikael Girma",
    date: "February 12, 2025",
    duration: "38 min",
    description:
      "Understanding the Orthodox practice of fasting — its purpose, traditions, and transformative power in the Christian life.",
    category: "Spiritual Life",
  },
  {
    title: "The Book of Enoch & Ethiopian Canon",
    speaker: "Kesis Tewodros Haile",
    date: "March 3, 2025",
    duration: "52 min",
    description:
      "An examination of the Ethiopian Biblical canon, which uniquely includes the Book of Enoch and Jubilees, and what this tells us about our ancient heritage.",
    category: "Scripture",
  },
  {
    title: "Mary Theotokos — Mother of God",
    speaker: "Kesis Tewodros Haile",
    date: "April 7, 2025",
    duration: "41 min",
    description:
      "The Ethiopian Orthodox veneration of the Virgin Mary (Kidane Mehret), her role in salvation history, and the meaning of her many feasts.",
    category: "Theology",
  },
  {
    title: "Living the Orthodox Life in a Modern World",
    speaker: "Deacon Mikael Girma",
    date: "April 28, 2025",
    duration: "35 min",
    description:
      "Practical guidance for maintaining the Orthodox Christian way of life — prayer, fasting, church attendance — in today's busy world.",
    category: "Spiritual Life",
  },
  {
    title: "The Meaning of the Holy Cross (Meskel)",
    speaker: "Kesis Tewodros Haile",
    date: "September 27, 2024",
    duration: "44 min",
    description:
      "A meditation on the discovery of the True Cross by Empress Helena, and the annual Meskel celebration unique to the Ethiopian Orthodox Church.",
    category: "Holy Days",
  },
];

const categories = ["All", "Holy Days", "Spiritual Life", "Scripture", "Theology"];

export default function SermonsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#003219] py-16">
        <div className="container mx-auto max-w-6xl px-4 text-center">
          <p className="text-[#ce9a43] text-sm uppercase tracking-widest mb-3">Recorded Teachings</p>
          <h1 className="text-white text-4xl font-bold mb-4" style={{ fontFamily: "Playfair Display, serif" }}>
            Sermons & Teachings
          </h1>
          <p className="text-white/70 max-w-xl mx-auto" style={{ fontFamily: "Source Serif 4, serif" }}>
            Browse our recorded sermons and subscribe to receive notifications for new teachings.
          </p>
        </div>
      </section>

      {/* Subscribe Banner */}
      <section className="bg-amber-50 border-y border-[#ce9a43]/30 py-6">
        <div className="container mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#1e1a16] font-medium" style={{ fontFamily: "Source Serif 4, serif" }}>
            Subscribe to receive notifications for new sermons.
          </p>
          <form className="flex gap-2 w-full sm:w-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="church-input flex-1 sm:w-64"
            />
            <button type="submit" className="btn-church whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-[#fbf4ea] border-b border-[oklch(87%_0.025_75)]">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  c === "All"
                    ? "bg-[#003219] text-[#fbf4ea]"
                    : "bg-white border border-[oklch(87%_0.025_75)] text-[#1e1a16] hover:border-[#ce9a43] hover:text-[#ce9a43]"
                }`}
                style={{ fontFamily: "Source Serif 4, serif" }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Sermon Grid */}
      <section className="py-16 bg-[#fbf4ea]">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sermons.map((s) => (
              <div key={s.title} className="parchment-card overflow-hidden hover:shadow-lg transition-shadow">
                {/* Thumbnail placeholder */}
                <div className="bg-[#003219] h-40 flex items-center justify-center">
                  <div className="text-center">
                    <span className="text-[#ce9a43] text-4xl block mb-2">▶</span>
                    <span className="text-white/60 text-xs">{s.duration}</span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-[#ce9a43] font-semibold uppercase tracking-wide">
                      {s.category}
                    </span>
                    <span className="text-xs text-[#1e1a16]/50">{s.date}</span>
                  </div>
                  <h3 className="text-[#003219] font-bold mb-1 leading-snug" style={{ fontFamily: "Playfair Display, serif" }}>
                    {s.title}
                  </h3>
                  <p className="text-sm text-[#ce9a43] mb-2">{s.speaker}</p>
                  <p className="text-sm text-[#1e1a16]/70 leading-relaxed" style={{ fontFamily: "Source Serif 4, serif" }}>
                    {s.description}
                  </p>
                  <button className="mt-4 btn-church text-sm py-2 px-4 w-full text-center">
                    Watch Sermon
                  </button>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-[#1e1a16]/50 text-sm mt-10" style={{ fontFamily: "Source Serif 4, serif" }}>
            Browse All Sermons — more being added regularly.
          </p>
        </div>
      </section>
    </>
  );
}
