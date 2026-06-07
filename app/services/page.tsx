import Link from "next/link";

const sacraments = [
  {
    name: "Baptism (ጥምቀተ ክርስትና)",
    icon: "💧",
    description:
      "Baptism is the first and most important sacrament in the Ethiopian Orthodox Tewahedo Church. It washes away original sin and incorporates the believer into the body of Christ.",
    note: "Request a baptism service for your child or yourself using our online form.",
    link: "/baptism",
    linkLabel: "Request Baptism",
  },
  {
    name: "Holy Communion (ቅዱስ ቁርባን)",
    icon: "🍷",
    description:
      "The Eucharist is the center of Orthodox worship. Holy Communion is administered during the Divine Liturgy (Kidase) every Sunday and major feast days.",
    note: "Members must be fasting and in a state of repentance to receive Communion.",
  },
  {
    name: "Confession (ኑዛዜ)",
    icon: "🕊",
    description:
      "Confession is available before Holy Communion and during major fasting periods. Members are encouraged to confess regularly as part of their spiritual life.",
    note: "Confession is heard by appointment with the church priest.",
  },
  {
    name: "Holy Unction (ቅዱስ ቅባት)",
    icon: "🫙",
    description:
      "The anointing of the sick with blessed oil for healing of body and soul, administered by the clergy for those who are ill.",
  },
  {
    name: "Marriage (ጋብቻ)",
    icon: "💒",
    description:
      "Holy Matrimony is administered in the church according to the ancient rites of the Ethiopian Orthodox Tewahedo Church. Couples must be baptized members of the church.",
    note: "Contact the church office at least three months in advance.",
  },
  {
    name: "Holy Orders (ክህነት)",
    icon: "📿",
    description:
      "The ordination of deacons and priests into the sacred ministry of the church, administered by a bishop in the apostolic succession.",
  },
  {
    name: "Confirmation (ሜሮን)",
    icon: "✝",
    description:
      "The anointing with holy chrism (Myron) administered immediately after Baptism, conferring the gift of the Holy Spirit upon the newly baptized.",
  },
];

const regularServices = [
  { day: "Sunday", time: "5:00 AM", name: "Matins (Sebhat Le'llit)", amharic: "ሰብሐ ለሊት" },
  { day: "Sunday", time: "8:00 AM", name: "Divine Liturgy (Kidase)", amharic: "ቅዳሴ" },
  { day: "Wednesday", time: "6:00 PM", name: "Bible Study", amharic: "የቅዱሳት መጻህፍት ጥናት" },
  { day: "Friday", time: "6:30 PM", name: "Evening Prayer (Serk Tselot)", amharic: "ሰርክ ጸሎት" },
  { day: "Saturday", time: "9:00 AM", name: "Sunday School / Youth", amharic: "የሰንበት ትምህርት ቤት" },
  { day: "Major Feasts", time: "All day", name: "Feast Day Celebrations", amharic: "የዓቢይ በዓላት ክብረ በዓል" },
];

const specialServices = [
  { name: "Blessing of Home (የቤት ቡራኬ)", description: "Blessed homes through liturgical prayers and holy water." },
  { name: "Funerals & Memorial Services", description: "Burial rites and commemorative masses (Tazkar) for the departed." },
  { name: "Timkat (Epiphany)", description: "Grand outdoor celebration of Christ's baptism with processions." },
  { name: "Meskel (Finding of the True Cross)", description: "Annual celebration of the discovery of the Holy Cross." },
];

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#003219] py-16">
        <div className="container mx-auto max-w-6xl px-4 text-center">
          <p className="text-[#ce9a43] text-sm uppercase tracking-widest mb-3">Worship & Sacraments</p>
          <h1 className="text-white text-4xl font-bold mb-4" style={{ fontFamily: "Playfair Display, serif" }}>
            Church Services & Sacraments
          </h1>
          <p className="text-white/70 max-w-xl mx-auto" style={{ fontFamily: "Source Serif 4, serif" }}>
            The seven sacraments and sacred services of the Ethiopian Orthodox Tewahedo Church.
          </p>
        </div>
      </section>

      {/* Service Schedule */}
      <section className="py-16 bg-[#fbf4ea]">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-[#1e1a16]" style={{ fontFamily: "Playfair Display, serif" }}>
              Regular Service Schedule
            </h2>
            <div className="gold-accent-line mx-auto mt-4" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {regularServices.map((s) => (
              <div key={s.name} className="parchment-card p-5">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[#ce9a43] font-bold text-xs uppercase tracking-wide">{s.day}</span>
                  <span className="text-[#003219] text-xs font-semibold bg-amber-50 px-2 py-0.5 rounded">{s.time}</span>
                </div>
                <p className="text-[#1e1a16] font-medium">{s.name}</p>
                <p
                  className="text-[#ce9a43] text-sm mt-1 font-ethiopic"
                  style={{ fontFamily: "Noto Serif Ethiopic, serif" }}
                >
                  {s.amharic}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seven Sacraments */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-12">
            <p className="text-[#ce9a43] text-sm uppercase tracking-widest mb-2">The Seven Holy Mysteries</p>
            <h2 className="text-3xl font-bold text-[#1e1a16]" style={{ fontFamily: "Playfair Display, serif" }}>
              The Sacraments
            </h2>
            <div className="gold-accent-line mx-auto mt-4" />
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {sacraments.map((s) => (
              <div key={s.name} className="parchment-card p-6">
                <div className="flex items-start gap-4">
                  <div className="text-3xl flex-shrink-0">{s.icon}</div>
                  <div>
                    <h3 className="text-[#003219] font-bold mb-2" style={{ fontFamily: "Playfair Display, serif" }}>
                      {s.name}
                    </h3>
                    <p className="text-sm text-[#1e1a16]/75 leading-relaxed mb-2" style={{ fontFamily: "Source Serif 4, serif" }}>
                      {s.description}
                    </p>
                    {s.note && (
                      <p className="text-xs text-[#ce9a43] italic">{s.note}</p>
                    )}
                    {s.link && (
                      <Link href={s.link} className="btn-church text-sm py-1.5 px-4 mt-3 inline-block">
                        {s.linkLabel}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Services */}
      <section className="py-16 bg-[#fbf4ea]">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-[#1e1a16]" style={{ fontFamily: "Playfair Display, serif" }}>
              Special Services
            </h2>
            <div className="gold-accent-line mx-auto mt-4" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {specialServices.map((s) => (
              <div key={s.name} className="parchment-card p-5">
                <h3 className="text-[#003219] font-bold mb-1" style={{ fontFamily: "Playfair Display, serif" }}>
                  {s.name}
                </h3>
                <p className="text-sm text-[#1e1a16]/70" style={{ fontFamily: "Source Serif 4, serif" }}>
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
