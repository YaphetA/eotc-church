"use client";

import { useState } from "react";

const courses = [
  {
    id: 1,
    title: "Introduction to the Ethiopian Orthodox Faith",
    language: "Amharic & English",
    duration: "8 weeks",
    level: "Beginner",
    description: "A foundational course covering the beliefs, practices, and history of the Ethiopian Orthodox Tewahedo Church. Ideal for new members and seekers.",
    schedule: "Saturdays 10:00 AM",
    instructor: "Kesis Tewodros Haile",
  },
  {
    id: 2,
    title: "Ge'ez Language for Worship",
    language: "Ge'ez / Amharic",
    duration: "12 weeks",
    level: "All levels",
    description: "Learn the classical Ge'ez language used in our liturgy, prayers, and hymns. Students will be able to follow the Divine Liturgy (Kidase) and participate in chanting.",
    schedule: "Tuesdays 7:00 PM",
    instructor: "Deacon Mikael Girma",
  },
  {
    id: 3,
    title: "The Orthodox Bible — Canon & Interpretation",
    language: "English",
    duration: "10 weeks",
    level: "Intermediate",
    description: "Study the distinctive Ethiopian Orthodox Biblical canon, including the Books of Enoch and Jubilees. Learn patristic interpretation and Church teaching.",
    schedule: "Wednesdays 6:30 PM",
    instructor: "Kesis Tewodros Haile",
  },
  {
    id: 4,
    title: "Sacramental Preparation",
    language: "Amharic & English",
    duration: "6 weeks",
    level: "All levels",
    description: "Preparation for receiving the Holy Sacraments, including Communion and Confession. Required for new members and those returning to the sacraments.",
    schedule: "Sundays 12:00 PM",
    instructor: "Deacon Mikael Girma",
  },
  {
    id: 5,
    title: "Ethiopian Church Music & Chanting (Zema)",
    language: "Ge'ez / Amharic",
    duration: "16 weeks",
    level: "All levels",
    description: "Learn the ancient Ethiopian church music tradition (Zema) developed by Saint Yared. Students will learn hymns, melodies, and liturgical chanting.",
    schedule: "Fridays 6:00 PM",
    instructor: "Merigeta Hailu Bekele",
  },
  {
    id: 6,
    title: "Orthodox Fasting & Spiritual Disciplines",
    language: "Amharic & English",
    duration: "4 weeks",
    level: "All levels",
    description: "A practical guide to the Orthodox fasting calendar (200+ fasting days), the spiritual benefits of fasting, and how to live a life of prayer and discipline.",
    schedule: "Saturdays 2:00 PM",
    instructor: "Kesis Tewodros Haile",
  },
];

export default function CoursesPage() {
  const [enrolledCourse, setEnrolledCourse] = useState<number | null>(null);

  return (
    <>
      {/* Header */}
      <section className="bg-[#003219] py-16">
        <div className="container mx-auto max-w-6xl px-4 text-center">
          <p className="text-[#ce9a43] text-sm uppercase tracking-widest mb-3">Faith Formation</p>
          <h1 className="text-white text-4xl font-bold mb-4" style={{ fontFamily: "Playfair Display, serif" }}>
            Church Courses
          </h1>
          <p className="text-white/70 max-w-xl mx-auto" style={{ fontFamily: "Source Serif 4, serif" }}>
            Deepen your faith and knowledge through our structured courses taught by experienced priests and deacons.
            Courses are offered in Amharic and English.
          </p>
        </div>
      </section>

      {/* Course Grid */}
      <section className="py-16 bg-[#fbf4ea]">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((c) => (
              <div key={c.id} className="parchment-card p-6 flex flex-col">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs font-bold text-[#ce9a43] uppercase tracking-wide bg-amber-50 px-2 py-0.5 rounded">
                    {c.level}
                  </span>
                  <span className="text-xs text-[#1e1a16]/50">{c.duration}</span>
                </div>
                <h3 className="text-[#003219] font-bold text-lg mb-2 leading-snug" style={{ fontFamily: "Playfair Display, serif" }}>
                  {c.title}
                </h3>
                <p className="text-xs text-[#ce9a43] mb-1">🌐 {c.language}</p>
                <p className="text-xs text-[#1e1a16]/60 mb-3">🕐 {c.schedule} · {c.instructor}</p>
                <p className="text-sm text-[#1e1a16]/75 leading-relaxed flex-1" style={{ fontFamily: "Source Serif 4, serif" }}>
                  {c.description}
                </p>
                <button
                  onClick={() => setEnrolledCourse(c.id)}
                  className={`mt-4 btn-church text-sm py-2 text-center ${enrolledCourse === c.id ? "opacity-75" : ""}`}
                >
                  {enrolledCourse === c.id ? "✓ Enrolled" : "Enroll in Course"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Note */}
      <section className="py-10 bg-white">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <p className="text-[#1e1a16]/70 text-sm leading-relaxed" style={{ fontFamily: "Source Serif 4, serif" }}>
            After enrolling, you will be contacted with course details and start date. All courses are free for
            church members. For more information, please{" "}
            <a href="/contact" className="text-[#ce9a43] hover:underline">contact us</a>.
          </p>
        </div>
      </section>
    </>
  );
}
