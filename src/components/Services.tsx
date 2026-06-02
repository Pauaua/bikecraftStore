"use client";

import Image from "next/image";
import { useInView } from "react-intersection-observer";

const SERVICES = [
  {
    title: "Mantención Básica",
    subtitle: "Limpieza + lubricación + ajuste de frenos",
    label: "Servicio 01",
    description:
      "Limpieza general, lubricación de cadena, ajuste de frenos y revisión de componentes esenciales para mantener tu bici en óptimas condiciones.",
    imageUrl:
      "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=1400&q=85&auto=format&fit=crop",
    cta: "Agendar",
  },
  {
    title: "Mantención Estándar",
    subtitle: "Todo lo básico + transmisión + centrado de ruedas",
    label: "Servicio 02",
    description:
      "Incluye todo lo de la básica más ajuste de transmisión, centrado de ruedas, revisión de rodamientos y limpieza profunda de grupo.",
    imageUrl:
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=1400&q=85&auto=format&fit=crop",
    cta: "Agendar",
  },
  {
    title: "Mantención Full",
    subtitle: "Revisión integral con garantía incluida",
    label: "Servicio 03",
    description:
      "Servicio completo de revisión integral: desarmado total, limpieza ultrasónica, ajuste de todos los componentes y entrega con garantía.",
    imageUrl:
      "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=1400&q=85&auto=format&fit=crop",
    cta: "Agendar",
  },
  {
    title: "Ajustes y Frenos",
    subtitle: "Mecánicos e hidráulicos — sangrado incluido",
    label: "Servicio 04",
    description:
      "Ajuste de frenos (piola, disco mecánico y sangrado hidráulico), afinación de transmisión, cambios y desviadores.",
    imageUrl:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=85&auto=format&fit=crop",
    cta: "Consultar",
  },
  {
    title: "Enrayado",
    subtitle: "Balanceo profesional y cambio de rayos",
    label: "Servicio 05",
    description:
      "Balanceo profesional de ruedas, cambio de rayos rotos, ajuste de tensión y alineación de llantas.",
    imageUrl:
      "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=1400&q=85&auto=format&fit=crop",
    cta: "Consultar",
  },
  {
    title: "Retiro y Entrega a Domicilio",
    subtitle: "Cobertura en toda la Región Metropolitana",
    label: "Servicio 06",
    description:
      "Retiramos y devolvemos tu bicicleta en tu domicilio dentro de la Región Metropolitana. Zona norte de Santiago con cobertura ampliada.",
    imageUrl:
      "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=1400&q=85&auto=format&fit=crop",
    cta: "Reservar",
  },
];

interface ServiceRowProps {
  service: (typeof SERVICES)[0];
  index: number;
  reverse: boolean;
}

function ServiceRow({ service, index, reverse }: ServiceRowProps) {
  const { ref: imgRef, inView: imgInView } = useInView({ threshold: 0.1, triggerOnce: true });
  const { ref: txtRef, inView: txtInView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <div className={`flex flex-col ${reverse ? "lg:flex-row-reverse" : "lg:flex-row"} min-h-[80vh]`}>
      {/* Image — 62% */}
      <div
        ref={imgRef}
        className="relative w-full lg:w-[62%] overflow-hidden"
        style={{
          minHeight: "55vw",
          opacity: imgInView ? 1 : 0,
          transform: imgInView ? "none" : reverse ? "translateX(40px)" : "translateX(-40px)",
          transition: "opacity 1s ease, transform 1s ease",
        }}
      >
        <Image
          src={service.imageUrl}
          alt={service.title}
          fill
          className="object-cover transition-transform duration-[1200ms] hover:scale-[1.03]"
          sizes="(max-width: 1024px) 100vw, 62vw"
        />
      </div>

      {/* Text — 38% — fondo siempre blanco */}
      <div
        ref={txtRef}
        className="w-full lg:w-[38%] flex flex-col justify-center px-10 md:px-16 lg:px-14 xl:px-20 py-16 lg:py-0 bg-white"
        style={{
          opacity: txtInView ? 1 : 0,
          transform: txtInView ? "none" : reverse ? "translateX(-40px)" : "translateX(40px)",
          transition: `opacity 1s ease ${index * 0.05}s, transform 1s ease ${index * 0.05}s`,
        }}
      >
        {/* Label — azul medio */}
        <span className="inline-block text-[10px] tracking-[0.35em] uppercase font-semibold text-brand-blue mb-5">
          {service.label}
        </span>

        {/* Title — azul profundo */}
        <h3 className="text-4xl md:text-5xl xl:text-6xl font-semibold text-brand-blue-deep tracking-tight leading-[1.05] mb-5">
          {service.title}
        </h3>

        {/* Separator — gradiente del logo */}
        <div className="w-10 h-0.5 bg-brand-gradient-h mb-5" />

        {/* Subtitle — azul cielo */}
        <p className="text-xs tracking-wide text-brand-blue-sky font-semibold uppercase mb-5">
          {service.subtitle}
        </p>

        {/* Body text — gris neutro #1A1A1A al 60% */}
        <p className="text-brand-ink/60 font-light leading-relaxed text-base md:text-lg mb-8 max-w-sm">
          {service.description}
        </p>

        {/* CTA — azul medio, hover azul profundo */}
        <button
          onClick={() =>
            document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" })
          }
          className="group inline-flex items-center gap-3 text-[11px] tracking-[0.25em] uppercase font-semibold text-brand-blue hover:text-brand-blue-deep transition-colors duration-300 w-fit"
        >
          {service.cta}
          <svg
            className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function Services() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="servicios" className="bg-white">
      {/* Header */}
      <div
        ref={ref}
        className="max-w-screen-xl mx-auto px-6 md:px-10 pt-24 pb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-4"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "none" : "translateY(20px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}
      >
        <div>
          {/* Label — azul medio */}
          <p className="text-[10px] tracking-[0.35em] uppercase text-brand-blue font-semibold mb-3">
            Lo que hacemos
          </p>
          {/* Título principal — gradiente del logo */}
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-brand-blue-deep">
            Servicios
          </h2>
        </div>
        {/* Descripción — gris neutro al 50% */}
        <p className="text-sm text-brand-ink/50 max-w-xs font-light leading-relaxed">
          Cada bicicleta es diferente. Cada ciclista también. Trabajamos con esa premisa en cada proyecto.
        </p>
      </div>

      {/* Separator — gradiente del logo al 20% */}
      <div className="h-px bg-brand-gradient-h opacity-20 mx-6 md:mx-10" />

      <div className="overflow-hidden">
        {SERVICES.map((service, i) => (
          <ServiceRow key={service.title} service={service} index={i} reverse={i % 2 !== 0} />
        ))}
      </div>
    </section>
  );
}
