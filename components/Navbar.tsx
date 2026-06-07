"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/sermons", label: "Sermons" },
  { href: "/courses", label: "Courses" },
  { href: "/calendar", label: "Calendar" },
  { href: "/membership", label: "Membership" },
  { href: "/donations", label: "Give" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#fbf4ea]/95 backdrop-blur border-b border-[oklch(87%_0.025_75)]">
      <div className="container mx-auto max-w-6xl px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-[#ce9a43] text-2xl font-bold" style={{ fontFamily: "Playfair Display, serif" }}>
            ✝
          </span>
          <span
            className="text-[#003219] font-bold text-sm leading-tight hidden sm:block"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Ethiopian Orthodox
            <br />
            <span className="text-[#ce9a43]">Tewahedo Church</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-1.5 text-sm font-medium transition-colors rounded-sm hover:text-[#ce9a43] ${
                pathname === link.href
                  ? "text-[#ce9a43] border-b-2 border-[#ce9a43]"
                  : "text-[#1e1a16]"
              }`}
              style={{ fontFamily: "Source Serif 4, serif" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-3">
          <Link href="/baptism" className="btn-church text-sm py-2 px-4 hidden sm:inline-block">
            Request Baptism
          </Link>
          <button
            className="lg:hidden p-2 text-[#003219]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav className="lg:hidden bg-[#fbf4ea] border-t border-[oklch(87%_0.025_75)] px-4 py-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`py-2 px-3 rounded text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "text-[#ce9a43] bg-amber-50"
                  : "text-[#1e1a16] hover:text-[#ce9a43]"
              }`}
              style={{ fontFamily: "Source Serif 4, serif" }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/baptism"
            onClick={() => setMenuOpen(false)}
            className="btn-church text-sm text-center mt-2"
          >
            Request Baptism
          </Link>
        </nav>
      )}
    </header>
  );
}
