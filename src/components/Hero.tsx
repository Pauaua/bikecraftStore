"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function Hero() {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    // Fade-in on mount
    requestAnimationFrame(() => {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    });
  }, []);

  const scrollToServices = () => {
    document
      .querySelector("#servicios")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="inicio" className="relative w-full h-screen min-h-[600px] overflow-hidden">
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=85&auto=format&fit=crop"
        alt="Ciclismo urbano Bikecraft"
        fill
        priority
        className="object-cover object-center scale-105"
        sizes="100vw"
      />

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-black/60 via-brand-black/20 to-brand-black/70" />

      {/* Content */}
      <div
        ref={textRef}
        className="absolute inset-0 flex flex-col justify-end pb-20 md:pb-28 px-8 md:px-16 lg:px-24"
        style={{
          opacity: 0,
          transform: "translateY(20px)",
          transition: "opacity 1s ease, transform 1s ease",
        }}
      >
        <p className="text-[10px] md:text-[11px] tracking-[0.35em] uppercase text-brand-accent mb-5 font-medium">
          Santiago, Chile
        </p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-brand-white leading-[1.05] max-w-3xl mb-8 tracking-tight">
          La bicicleta
          <br />
          <em className="not-italic font-extralight text-brand-gray-200">
            es el camino.
          </em>
        </h1>
        <p className="text-sm md:text-base text-brand-gray-300 max-w-md mb-12 leading-relaxed font-light tracking-wide">
          Taller especializado en reparación, personalización y venta de bicicletas
          urbanas, de ruta y gravel.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={scrollToServices}
            className="inline-flex items-center gap-3 border border-brand-white text-brand-white text-[11px] tracking-[0.25em] uppercase px-8 py-4 hover:bg-brand-white hover:text-brand-black transition-all duration-400 w-fit group"
          >
            Nuestros servicios
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
          <button
            onClick={() =>
              document
                .querySelector("#productos")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-3 text-brand-gray-300 text-[11px] tracking-[0.25em] uppercase px-8 py-4 hover:text-brand-white transition-colors duration-300 w-fit"
          >
            Ver productos
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 md:right-16 flex flex-col items-center gap-2">
        <div className="w-px h-16 bg-gradient-to-b from-transparent to-brand-gray-500" />
        <span className="text-[9px] tracking-[0.3em] uppercase text-brand-gray-500 rotate-90 origin-center translate-y-4">
          scroll
        </span>
      </div>
    </section>
  );
}
