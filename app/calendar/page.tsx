const ethiopianMonths = [
  { number: 1, name: "Meskerem", amharic: "መስከረም", gregorian: "Sep–Oct", meaning: "Beginning, renewal" },
  { number: 2, name: "Tikimt", amharic: "ጥቅምት", gregorian: "Oct–Nov", meaning: "Harvest season" },
  { number: 3, name: "Hidar", amharic: "ህዳር", gregorian: "Nov–Dec", meaning: "Rainy/planting season" },
  { number: 4, name: "Tahsas", amharic: "ታሕሣሥ", gregorian: "Dec–Jan", meaning: "Feast of Nativity season" },
  { number: 5, name: "Tir", amharic: "ጥር", gregorian: "Jan–Feb", meaning: "Epiphany season" },
  { number: 6, name: "Yekatit", amharic: "የካቲት", gregorian: "Feb–Mar", meaning: "Mid-winter" },
  { number: 7, name: "Megabit", amharic: "መጋቢት", gregorian: "Mar–Apr", meaning: "Spring/Lent season" },
  { number: 8, name: "Miazia", amharic: "ሚያዝያ", gregorian: "Apr–May", meaning: "Passover/Easter season" },
  { number: 9, name: "Ginbot", amharic: "ግንቦት", gregorian: "May–Jun", meaning: "Ascension season" },
  { number: 10, name: "Sene", amharic: "ሰኔ", gregorian: "Jun–Jul", meaning: "Pentecost season" },
  { number: 11, name: "Hamle", amharic: "ሐምሌ", gregorian: "Jul–Aug", meaning: "Rainy season" },
  { number: 12, name: "Nehase", amharic: "ነሐሴ", gregorian: "Aug–Sep", meaning: "Harvest/flooding season" },
  { number: 13, name: "Pagume", amharic: "ጳጉሜ", gregorian: "Sep (5 or 6 days)", meaning: "Intercalary month" },
];

const majorFeasts = [
  { name: "Genna (Christmas)", amharic: "ገና", date: "January 7", description: "The Feast of the Nativity of Our Lord Jesus Christ." },
  { name: "Timkat (Epiphany)", amharic: "ጥምቀት", date: "January 19–20", description: "Celebration of Christ's Baptism in the Jordan River — the most festive Ethiopian holiday." },
  { name: "Fasika (Easter)", amharic: "ፋሲካ", date: "Varies (March/April/May)", description: "The Resurrection of Our Lord. Preceded by 55 days of strict fasting (Abiy Tsom)." },
  { name: "Meskel (Finding of the True Cross)", amharic: "መስቀል", date: "September 27", description: "Commemoration of Empress Helena's discovery of the True Cross." },
  { name: "Enkutatash (Ethiopian New Year)", amharic: "እንቁጣጣሽ", date: "September 11", description: "Ethiopian New Year (1st of Meskerem). A day of flowers, singing, and renewal." },
  { name: "Kiremt Kidane Mehret", amharic: "ኪዳነ ምህረት", date: "August (varies)", description: "Feast of the Covenant of Mercy — one of the major feasts of the Virgin Mary." },
  { name: "Lideta (Nativity of Mary)", amharic: "ልደታ", date: "May 1 (Ge'ez calendar)", description: "The birth of the Virgin Mary, Mother of God." },
  { name: "Debre Zeyit (Ascension)", amharic: "ዕርገት", date: "40 days after Easter", description: "The Ascension of Our Lord Jesus Christ into Heaven." },
];

const fastingPeriods = [
  { name: "Abiy Tsom (Great Lent)", duration: "55 days", before: "Easter" },
  { name: "Tsome Apostolat (Apostles' Fast)", duration: "Until July 12", before: "" },
  { name: "Tsome Filseta (Assumption Fast)", duration: "15 days", before: "Assumption of Mary" },
  { name: "Tsome Gahad (Christmas Fast)", duration: "43 days", before: "Christmas (Genna)" },
  { name: "Wednesday & Friday fasting", duration: "Weekly", before: "" },
];

export default function CalendarPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#003219] py-16">
        <div className="container mx-auto max-w-6xl px-4 text-center">
          <p className="text-[#ce9a43] text-sm uppercase tracking-widest mb-3">Liturgical Year</p>
          <h1 className="text-white text-4xl font-bold mb-4" style={{ fontFamily: "Playfair Display, serif" }}>
            Ethiopian Church Calendar
          </h1>
          <p className="text-white/70 max-w-xl mx-auto" style={{ fontFamily: "Source Serif 4, serif" }}>
            The Ethiopian Orthodox liturgical calendar is 7–8 years behind the Gregorian calendar and features
            13 months. It preserves the ancient Christian calendar tradition.
          </p>
        </div>
      </section>

      {/* Ethiopian Months */}
      <section className="py-16 bg-[#fbf4ea]">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-[#1e1a16]" style={{ fontFamily: "Playfair Display, serif" }}>
              Ethiopian Calendar Months (የኢትዮጵያ ወሮች)
            </h2>
            <div className="gold-accent-line mx-auto mt-4" />
            <p className="text-[#1e1a16]/60 text-sm mt-3">
              The Ethiopian calendar has 13 months — 12 months of 30 days each, and a 13th month (Pagume) of 5–6 days.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {ethiopianMonths.map((m) => (
              <div key={m.number} className="parchment-card p-4 text-center">
                <div className="text-[#ce9a43] font-bold text-2xl mb-1">{m.number}</div>
                <p className="font-bold text-[#003219]" style={{ fontFamily: "Playfair Display, serif" }}>{m.name}</p>
                <p
                  className="font-ethiopic text-[#ce9a43] text-lg"
                  style={{ fontFamily: "Noto Serif Ethiopic, serif" }}
                >
                  {m.amharic}
                </p>
                <p className="text-xs text-[#1e1a16]/50 mt-1">{m.gregorian}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Major Feasts */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-10">
            <p className="text-[#ce9a43] text-sm uppercase tracking-widest mb-2">Liturgical Feasts</p>
            <h2 className="text-2xl font-bold text-[#1e1a16]" style={{ fontFamily: "Playfair Display, serif" }}>
              Major Feast Days & Celebrations
            </h2>
            <div className="gold-accent-line mx-auto mt-4" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {majorFeasts.map((f) => (
              <div key={f.name} className="parchment-card p-5">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-bold text-[#003219]" style={{ fontFamily: "Playfair Display, serif" }}>{f.name}</h3>
                  <span
                    className="font-ethiopic text-[#ce9a43] text-sm ml-3 flex-shrink-0"
                    style={{ fontFamily: "Noto Serif Ethiopic, serif" }}
                  >
                    {f.amharic}
                  </span>
                </div>
                <p className="text-xs text-[#ce9a43] font-semibold mb-2">{f.date}</p>
                <p className="text-sm text-[#1e1a16]/70 leading-relaxed" style={{ fontFamily: "Source Serif 4, serif" }}>
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fasting Calendar */}
      <section className="py-16 bg-[#fbf4ea]">
        <div className="container mx-auto max-w-3xl px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-[#1e1a16]" style={{ fontFamily: "Playfair Display, serif" }}>
              Fasting Calendar
            </h2>
            <div className="gold-accent-line mx-auto mt-4" />
            <p className="text-[#1e1a16]/60 text-sm mt-3">
              The Ethiopian Orthodox Church observes over 200 fasting days per year.
            </p>
          </div>
          <div className="space-y-3">
            {fastingPeriods.map((f) => (
              <div key={f.name} className="parchment-card p-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[#003219]">{f.name}</p>
                  {f.before && <p className="text-xs text-[#1e1a16]/50">Before {f.before}</p>}
                </div>
                <span className="text-[#ce9a43] text-sm font-semibold bg-amber-50 px-3 py-1 rounded-full">
                  {f.duration}
                </span>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-[#1e1a16]/50 mt-6" style={{ fontFamily: "Source Serif 4, serif" }}>
            For the complete fasting and feast schedule, see the Calendar Legend and consult with the church clergy.
          </p>
        </div>
      </section>
    </>
  );
}
