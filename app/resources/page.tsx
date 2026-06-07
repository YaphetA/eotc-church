import Link from "next/link";

const resources = [
  {
    category: "Scripture & Prayer",
    items: [
      { title: "The Ethiopian Orthodox Bible (Kibre Negest)", description: "The Ethiopian Orthodox Biblical canon includes 81 books, including Enoch and Jubilees." },
      { title: "The Book of Prayer (Seʿatate Tselot)", description: "Daily prayer book used in the Ethiopian Orthodox tradition for morning, midday, and evening prayers." },
      { title: "The Psalms of David (Dawit)", description: "The complete Psalter in Ge'ez, widely memorized and chanted in our tradition." },
    ],
  },
  {
    category: "Fasting & Liturgy",
    items: [
      { title: "Complete Fasting Calendar", description: "A full year guide to all 200+ Orthodox fasting days including major and minor fasts." },
      { title: "Guide to the Divine Liturgy (Kidase)", description: "Step-by-step guide to the Divine Liturgy with Ge'ez text, English translation, and explanations." },
      { title: "Timkat Celebration Guide", description: "History, meaning, and preparation for the Ethiopian Epiphany celebration." },
    ],
  },
  {
    category: "Church Fathers & Saints",
    items: [
      { title: "Lives of the Ethiopian Saints (Sinaxar)", description: "The Ethiopian Orthodox Synaxarion — commemorations and lives of the saints for every day of the year." },
      { title: "Teachings of Abba Selama (Frumentius)", description: "The life and teachings of the Apostle of Ethiopia, who brought Christianity to the Aksumite Empire." },
      { title: "Saint Tekle Haymanot — Life & Miracles", description: "The life of one of Ethiopia's most beloved saints, founder of Debre Libanos Monastery." },
    ],
  },
  {
    category: "Ethiopian Orthodox Music",
    items: [
      { title: "Zema — Sacred Chant Collection", description: "Recordings and notation for the ancient church music system developed by Saint Yared in the 6th century." },
      { title: "Mezmur — Hymn Book", description: "A collection of sacred hymns in Amharic for congregational worship." },
    ],
  },
];

const links = [
  { name: "Ethiopian Orthodox Tewahedo Church (Official)", url: "https://ethiopianorthodox.org" },
  { name: "Tewahedo.com — Resources & Studies", url: "https://tewahedo.com" },
  { name: "Debre Libanos Monastery", url: "#" },
];

export default function ResourcesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#003219] py-16">
        <div className="container mx-auto max-w-6xl px-4 text-center">
          <p className="text-[#ce9a43] text-sm uppercase tracking-widest mb-3">Faith Resources</p>
          <h1 className="text-white text-4xl font-bold mb-4" style={{ fontFamily: "Playfair Display, serif" }}>
            Resources
          </h1>
          <p className="text-white/70 max-w-xl mx-auto" style={{ fontFamily: "Source Serif 4, serif" }}>
            Study materials, prayer guides, and resources to deepen your Orthodox Christian faith.
          </p>
        </div>
      </section>

      {/* Resources */}
      <section className="py-16 bg-[#fbf4ea]">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="space-y-12">
            {resources.map((section) => (
              <div key={section.category}>
                <div className="flex items-center gap-4 mb-6">
                  <h2 className="text-xl font-bold text-[#003219]" style={{ fontFamily: "Playfair Display, serif" }}>
                    {section.category}
                  </h2>
                  <div className="flex-1 h-px bg-[#ce9a43]/30" />
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {section.items.map((item) => (
                    <div key={item.title} className="parchment-card p-5 hover:shadow-md transition-shadow cursor-pointer">
                      <div className="flex items-start gap-3">
                        <span className="text-[#ce9a43] text-lg mt-0.5">📖</span>
                        <div>
                          <h3 className="font-bold text-[#003219] mb-1 text-sm leading-snug" style={{ fontFamily: "Playfair Display, serif" }}>
                            {item.title}
                          </h3>
                          <p className="text-xs text-[#1e1a16]/65 leading-relaxed" style={{ fontFamily: "Source Serif 4, serif" }}>
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* External Links */}
      <section className="py-12 bg-white">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="text-xl font-bold text-[#003219] mb-6 text-center" style={{ fontFamily: "Playfair Display, serif" }}>
            Recommended External Resources
          </h2>
          <div className="space-y-3">
            {links.map((l) => (
              <a
                key={l.name}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="parchment-card p-4 flex items-center justify-between hover:shadow-md transition-shadow group"
              >
                <span className="font-medium text-[#003219] group-hover:text-[#ce9a43] transition-colors text-sm">
                  {l.name}
                </span>
                <span className="text-[#ce9a43] text-sm">→</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-[#fbf4ea] text-center">
        <div className="container mx-auto max-w-3xl px-4">
          <p className="text-[#1e1a16]/70 mb-4" style={{ fontFamily: "Source Serif 4, serif" }}>
            Want to go deeper? Enroll in our church courses for structured faith formation.
          </p>
          <Link href="/courses" className="btn-church">
            Explore Church Courses
          </Link>
        </div>
      </section>
    </>
  );
}
