import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#003219] text-[#fbf4ea] mt-auto">
      <div className="container mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-[#ce9a43] text-lg font-bold mb-3" style={{ fontFamily: "Playfair Display, serif" }}>
              ✝ EOTC
            </h3>
            <p className="text-sm text-[#fbf4ea]/80 leading-relaxed" style={{ fontFamily: "Source Serif 4, serif" }}>
              Ethiopian Orthodox Tewahedo Church — rooted in 2,000 years of unbroken faith and tradition.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#ce9a43] font-semibold mb-3 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm text-[#fbf4ea]/80">
              {[
                { href: "/about", label: "About Us" },
                { href: "/history", label: "Church History" },
                { href: "/services", label: "Our Services" },
                { href: "/sermons", label: "Sermons" },
                { href: "/calendar", label: "Calendar" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-[#ce9a43] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="text-[#ce9a43] font-semibold mb-3 text-sm uppercase tracking-wider">Community</h4>
            <ul className="space-y-2 text-sm text-[#fbf4ea]/80">
              {[
                { href: "/membership", label: "Membership" },
                { href: "/baptism", label: "Baptism" },
                { href: "/courses", label: "Courses" },
                { href: "/donations", label: "Give / Donate" },
                { href: "/resources", label: "Resources" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-[#ce9a43] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#ce9a43] font-semibold mb-3 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-2 text-sm text-[#fbf4ea]/80">
              <li>123 Church Street</li>
              <li>City, State 00000</li>
              <li className="pt-1">
                <a href="mailto:info@eotchurch.org" className="hover:text-[#ce9a43] transition-colors">
                  info@eotchurch.org
                </a>
              </li>
              <li>
                <a href="mailto:giving@eotchurch.org" className="hover:text-[#ce9a43] transition-colors">
                  giving@eotchurch.org
                </a>
              </li>
              <li className="pt-1">
                <Link href="/contact" className="hover:text-[#ce9a43] transition-colors">
                  Contact Us →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#fbf4ea]/20 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-[#fbf4ea]/50">
          <p>© {new Date().getFullYear()} Ethiopian Orthodox Tewahedo Church. All rights reserved.</p>
          <p style={{ fontFamily: "Noto Serif Ethiopic, serif" }} className="font-ethiopic text-[#ce9a43]">
            የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን
          </p>
        </div>
      </div>
    </footer>
  );
}
