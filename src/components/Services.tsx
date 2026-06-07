"use client";

import Image from "next/image";
import { useInView } from "react-intersection-observer";

const SERVICES = [
  {
    title: "Mantención Básica",
    subtitle: "Limpieza · lubricación · ajuste de frenos",
    label: "01",
    description:
      "Limpieza general, lubricación de cadena, ajuste de frenos y revisión de componentes esenciales para mantener tu bici en óptimas condiciones.",
    imageUrl:
      "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=1400&q=85&auto=format&fit=crop",
    cta: "Agendar",
  },
  {
    title: "Mantención Estándar",
    subtitle: "Básica · transmisión · centrado de ruedas",
    label: "02",
    description:
      "Incluye todo lo de la básica más ajuste de transmisión, centrado de ruedas, revisión de rodamientos y limpieza profunda de grupo.",
    imageUrl:
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=1400&q=85&auto=format&fit=crop",
    cta: "Agendar",
  },
  {
    title: "Mantención Full",
    subtitle: "Revisión integral · garantía incluida",
    label: "03",
    description:
      "Servicio completo de revisión integral: desarmado total, limpieza ultrasónica, ajuste de todos los componentes y entrega con garantía.",
    imageUrl:
      "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=1400&q=85&auto=format&fit=crop",
    cta: "Agendar",
  },
  {
    title: "Ajustes y Frenos",
    subtitle: "Mecánicos · hidráulicos · sangrado incluido",
    label: "04",
    description:
      "Ajuste de frenos (piola, disco mecánico y sangrado hidráulico), afinación de transmisión, cambios y desviadores.",
    imageUrl:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=85&auto=format&fit=crop",
    cta: "Consultar",
  },
  {
    title: "Enrayado",
    subtitle: "Balanceo profesional · cambio de rayos",
    label: "05",
    description:
      "Balanceo profesional de ruedas, cambio de rayos rotos, ajuste de tensión y alineación de llantas.",
    imageUrl:
      "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=1400&q=85&auto=format&fit=crop",
    cta: "Consultar",
  },
  {
    title: "Retiro y Entrega",
    subtitle: "Cobertura · Región Metropolitana",
    label: "06",
    description:
      "Retiramos y devolvemos tu bicicleta en tu domicilio dentro de la Región Metropolitana. Zona norte de Santiago con cobertura ampliada.",
    imageUrl:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1400&q=85&auto=format&fit=crop",
    cta: "Reservar",
  },
];

interface ServiceRowProps {
  service: (typeof SERVICES)[0];
  index: number;
  reverse: boolean;
}

function ServiceRow({ service, index, reverse }: ServiceRowProps) {
  const { ref, inView } = useInView({ threshold: 0.08, triggerOnce: true });

  return (
    <div
      ref={ref}
      className={`flex flex-col ${reverse ? "lg:flex-row-reverse" : "lg:flex-row"}`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : "translateY(30px)",
        transition: `opacity 0.9s ease ${index * 0.04}s, transform 0.9s ease ${index * 0.04}s`,
      }}
    >
      {/* Imagen — 58% */}
      <div className="relative w-full lg:w-[58%] overflow-hidden" style={{ minHeight: "clamp(260px, 65vw, 90vh)" }}>
        <Image
          src={service.imageUrl}
          alt={service.title}
          fill
          className="object-cover transition-transform duration-[1400ms] hover:scale-[1.04]"
          sizes="(max-width: 1024px) 100vw, 58vw"
        />
        {/* Overlay azul muy sutil */}
        <div className="absolute inset-0 bg-brand-blue-deep/10" />
      </div>

      {/* Panel de texto — 42% */}
      <div className="relative w-full lg:w-[42%] flex flex-col justify-center px-6 md:px-12 lg:px-14 xl:px-20 py-14 lg:py-0 bg-white overflow-hidden">

        {/* Número fantasma de fondo */}
        <span
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[18vw] lg:text-[10vw] font-black text-brand-blue-deep/[0.04] leading-none select-none pointer-events-none"
          aria-hidden
        >
          {service.label}
        </span>

        {/* Barra lateral de acento */}
        <div className={`absolute top-0 ${reverse ? "right-0" : "left-0"} w-1 h-full bg-brand-gradient opacity-60`} />

        {/* Contenido */}
        <div className="relative z-10">
          {/* Número + label */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-brand-blue">
              Servicio {service.label}
            </span>
            <div className="flex-1 h-px bg-brand-blue-light/40 max-w-[40px]" />
          </div>

          {/* Título */}
          <h3 className="text-3xl sm:text-4xl md:text-5xl xl:text-[3.5rem] font-semibold text-brand-blue-deep tracking-tight leading-[1.05] mb-4">
            {service.title}
          </h3>

          {/* Subtítulo */}
          <p className="text-sm tracking-wide text-brand-blue-sky font-medium mb-6">
            {service.subtitle}
          </p>

          {/* Separador */}
          <div className="w-12 h-0.5 bg-brand-gradient-h mb-6" />

          {/* Descripción */}
          <p className="text-brand-ink/55 font-light leading-relaxed text-sm md:text-base lg:text-lg mb-8 md:mb-10 max-w-full md:max-w-xs">
            {service.description}
          </p>

          {/* CTA */}
          <button
            onClick={() =>
              document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" })
            }
            className="group inline-flex items-center gap-4 bg-brand-blue-deep text-white text-[11px] tracking-[0.3em] uppercase font-semibold px-7 py-3.5 hover:bg-brand-blue transition-colors duration-300"
          >
            {service.cta}
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="servicios" className="bg-white">

      {/* Header de sección */}
      <div
        ref={ref}
        className="w-full px-6 md:px-16 xl:px-24 pt-16 md:pt-24 pb-10 md:pb-16"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "none" : "translateY(20px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase text-brand-blue font-bold mb-4">
              Lo que hacemos
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-semibold tracking-tight text-brand-blue-deep leading-none">
              Servicios
            </h2>
          </div>
          <div className="md:text-right max-w-xs">
            <p className="text-base text-brand-ink/45 font-light leading-relaxed">
              Cada bicicleta es diferente.<br />
              Cada ciclista también.
            </p>
          </div>
        </div>

        {/* Línea separadora full width */}
        <div className="mt-12 h-px bg-brand-gradient-h opacity-15" />
      </div>

      {/* Servicios */}
      <div className="overflow-hidden">
        {SERVICES.map((service, i) => (
          <div key={service.title}>
            <ServiceRow service={service} index={i} reverse={i % 2 !== 0} />
            {i < SERVICES.length - 1 && (
              <div className="h-px bg-brand-blue-light/20" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
