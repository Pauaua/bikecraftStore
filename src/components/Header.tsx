"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#productos", label: "Productos" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-sm shadow-sm border-b border-brand-blue-light/30"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-screen-xl mx-auto px-6 md:px-10 flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => handleNav("#inicio")}
            className="flex items-center group"
            aria-label="Bikecraft — inicio"
          >
            <Image
              src="/logo.png"
              alt="Bikecraft"
              width={200}
              height={64}
              className="h-10 md:h-14 w-auto object-contain"
              priority
            />
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={`text-[11px] tracking-widest uppercase transition-colors duration-300 relative group ${
                  scrolled
                    ? "text-brand-ink hover:text-brand-blue"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-accent transition-all duration-400 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-2"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menú"
          >
            <span
              className={`block w-6 h-px transition-all duration-300 ${
                scrolled ? "bg-brand-ink" : "bg-white"
              } ${menuOpen ? "rotate-45 translate-y-[9px]" : ""}`}
            />
            <span
              className={`block w-6 h-px transition-all duration-300 ${
                scrolled ? "bg-brand-ink" : "bg-white"
              } ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-6 h-px transition-all duration-300 ${
                scrolled ? "bg-brand-ink" : "bg-white"
              } ${menuOpen ? "-rotate-45 -translate-y-[9px]" : ""}`}
            />
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 bg-brand-blue-deep flex flex-col justify-center items-center gap-10 transition-all duration-500 md:hidden ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {navLinks.map((link) => (
          <button
            key={link.href}
            onClick={() => handleNav(link.href)}
            className="text-2xl tracking-widest uppercase text-brand-gray-200 hover:text-brand-white transition-colors duration-300"
          >
            {link.label}
          </button>
        ))}
      </div>
    </>
  );
}
