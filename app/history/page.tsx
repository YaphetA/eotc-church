const timeline = [
  {
    year: "~33 AD",
    title: "The Ethiopian Eunuch",
    description:
      "According to the Acts of the Apostles, the Ethiopian official was baptized by Philip the Evangelist, marking the earliest connection between Ethiopia and Christianity.",
  },
  {
    year: "341 AD",
    title: "Official Christianization",
    description:
      "King Ezana of the Aksumite Empire adopted Christianity as the state religion, making Ethiopia one of the first Christian nations in the world. Saint Frumentius (Abba Selama) was consecrated bishop.",
  },
  {
    year: "5th Century",
    title: "The Nine Saints",
    description:
      "Nine Syrian monks (the Nine Saints) arrived in Ethiopia, translated the Bible into Ge'ez, established monasteries, and spread Christianity throughout the country.",
  },
  {
    year: "1270",
    title: "Solomonic Dynasty",
    description:
      "The restoration of the Solomonic dynasty under Yekuno Amlak strengthened the church's role. The royal line claimed descent from King Solomon and the Queen of Sheba.",
  },
  {
    year: "1450",
    title: "Debre Libanos Monastery",
    description:
      "One of Ethiopia's most important monasteries, founded by Saint Tekle Haymanot, became a center of learning, spirituality, and religious authority.",
  },
  {
    year: "1974–1991",
    title: "Communist Persecution",
    description:
      "The Derg communist regime persecuted the church, imprisoned Patriarch Theophilos, and nationalized church properties. Many clergy fled or were martyred.",
  },
  {
    year: "Today",
    title: "A Thriving Global Church",
    description:
      "With over 50 million members worldwide, the Ethiopian Orthodox Tewahedo Church continues to preserve its ancient traditions while serving diaspora communities across the globe.",
  },
];

export default function HistoryPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#003219] py-16">
        <div className="container mx-auto max-w-6xl px-4 text-center">
          <p className="text-[#ce9a43] text-sm uppercase tracking-widest mb-3">2,000 Years</p>
          <h1 className="text-white text-4xl font-bold mb-4" style={{ fontFamily: "Playfair Display, serif" }}>
            Church History & Tradition
          </h1>
          <p className="text-white/70 max-w-xl mx-auto" style={{ fontFamily: "Source Serif 4, serif" }}>
            Tracing an unbroken thread of faith from the apostolic age to the present day.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-[#fbf4ea]">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <div className="cross-divider mb-6">
            <span className="text-[#ce9a43] text-xl">✝</span>
          </div>
          <p className="text-[#1e1a16]/80 text-lg leading-relaxed" style={{ fontFamily: "Source Serif 4, serif" }}>
            The Ethiopian Orthodox Tewahedo Church holds one of the most ancient and uninterrupted traditions
            in all of Christendom. Rooted in both Jewish and apostolic heritage, Ethiopia&apos;s church has
            preserved the original apostolic faith across centuries of conquests, persecutions, and political upheaval.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-3xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1e1a16]" style={{ fontFamily: "Playfair Display, serif" }}>
              Ethiopian Orthodox Church History
            </h2>
            <div className="gold-accent-line mx-auto mt-4" />
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-[#ce9a43]/30" />

            <div className="space-y-8">
              {timeline.map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="relative flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-[#003219] border-2 border-[#ce9a43] flex items-center justify-center text-[#ce9a43] text-xs font-bold z-10 relative">
                      ✝
                    </div>
                  </div>
                  <div className="parchment-card p-5 flex-1 mb-2">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className="text-[#ce9a43] font-bold text-sm bg-[#003219] px-2 py-0.5 rounded text-xs">
                        {item.year}
                      </span>
                      <h3 className="font-bold text-[#003219]" style={{ fontFamily: "Playfair Display, serif" }}>
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-[#1e1a16]/75 text-sm leading-relaxed" style={{ fontFamily: "Source Serif 4, serif" }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ge'ez language note */}
      <section className="py-16 bg-[#fbf4ea]">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-2xl font-bold text-[#003219] mb-4" style={{ fontFamily: "Playfair Display, serif" }}>
            The Ge&apos;ez Liturgical Language
          </h2>
          <p className="text-[#1e1a16]/75 leading-relaxed mb-4" style={{ fontFamily: "Source Serif 4, serif" }}>
            The Ethiopian Orthodox Church uses Ge&apos;ez (Classical Ethiopic) as its liturgical language — one
            of the oldest continuously used languages of Christian worship in the world. Our liturgy, the Kidase
            (Divine Liturgy), dates back to the 4th century.
          </p>
          <p
            className="font-ethiopic text-[#ce9a43] text-2xl"
            style={{ fontFamily: "Noto Serif Ethiopic, serif" }}
          >
            ለዓለም ዓለም ይኩን ።
          </p>
          <p className="text-[#1e1a16]/50 text-sm mt-2 italic">"World without end. Amen." — from the Liturgy of Saint Basil</p>
        </div>
      </section>
    </>
  );
}
