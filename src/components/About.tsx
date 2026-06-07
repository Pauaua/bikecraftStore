"use client";

import Image from "next/image";
import { useInView } from "react-intersection-observer";

export default function About() {
  const { ref: imageRef, inView: imageInView } = useInView({ threshold: 0.1, triggerOnce: true });
  const { ref: textRef, inView: textInView } = useInView({ threshold: 0.1, triggerOnce: true });
  const { ref: stripRef, inView: stripInView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="nosotros" className="bg-white overflow-hidden">
      {/* Split — imagen 58% / texto 42% */}
      <div className="flex flex-col lg:flex-row min-h-[85vh]">
        {/* Imagen */}
        <div
          ref={imageRef}
          className="relative w-full lg:w-[58%] overflow-hidden"
          style={{
            minHeight: "clamp(260px, 65vw, 90vh)",
            opacity: imageInView ? 1 : 0,
            transform: imageInView ? "none" : "translateX(-40px)",
            transition: "opacity 1.1s ease, transform 1.1s ease",
          }}
        >
          <Image
            src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1400&q=85&auto=format&fit=crop"
            alt="Taller Bikecraft"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 58vw"
          />
        </div>

        {/* Texto — fondo blanco */}
        <div
          ref={textRef}
          className="w-full lg:w-[42%] flex flex-col justify-center px-6 md:px-12 lg:px-14 xl:px-20 py-14 lg:py-16 bg-white"
          style={{
            opacity: textInView ? 1 : 0,
            transform: textInView ? "none" : "translateX(30px)",
            transition: "opacity 1.1s ease 0.15s, transform 1.1s ease 0.15s",
          }}
        >
          {/* Label — azul medio */}
          <p className="text-[10px] tracking-[0.35em] uppercase text-brand-blue font-semibold mb-6">
            Nuestra historia
          </p>

          {/* Título — gradiente del logo + azul cielo en italic */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl xl:text-[2.8rem] font-semibold leading-[1.1] tracking-tight mb-6">
            <span className="text-brand-blue-deep">Más que un taller,</span>
            <br />
            <em className="not-italic font-extralight text-brand-blue-sky">
              una forma de moverse.
            </em>
          </h2>

          {/* Separator — gradiente del logo */}
          <div className="w-12 h-0.5 bg-brand-gradient-h mb-8" />

          {/* Cuerpo — gris neutro #1A1A1A al 60% */}
          <div className="space-y-4 text-brand-ink/60 font-light leading-relaxed text-[15px] md:text-base max-w-sm">
            <p>
              Bikecraft nació en Santiago con una idea simple: que cada bicicleta
              merece cuidado, y cada ciclista merece orientación honesta.
            </p>
            <p>
              Desde nuestro taller en Barrio Italia, hemos intervenido cientos de
              bicicletas — desde reparaciones urgentes hasta proyectos de
              personalización que tardaron meses en concebirse.
            </p>
            <p>
              Creemos que la bicicleta más bonita es la que se usa. Por eso
              trabajamos con las manos, con criterio y con pasión genuina.
            </p>
          </div>

          {/* Stats — números en azul profundo, labels en gris neutro/45% */}
          <div className="grid grid-cols-3 gap-2 md:gap-6 mt-10 md:mt-12 pt-8 md:pt-10 border-t border-brand-blue-light/25">
            {[
              { value: "800+", label: "Bicicletas intervenidas" },
              { value: "6 años", label: "De experiencia" },
              { value: "100%", label: "Garantía servicios" },
            ].map((stat) => (
              <div key={stat.label}>
                {/* Número — azul profundo */}
                <p className="text-xl md:text-3xl font-light text-brand-blue-deep mb-1 tracking-tight">
                  {stat.value}
                </p>
                {/* Label — gris neutro al 45% */}
                <p className="text-[10px] tracking-[0.1em] uppercase text-brand-ink/45 leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Values strip — borde azul claro/25 */}
      <div
        ref={stripRef}
        className="border-t border-brand-blue-light/25 grid grid-cols-1 md:grid-cols-3"
        style={{
          opacity: stripInView ? 1 : 0,
          transform: stripInView ? "none" : "translateY(20px)",
          transition: "opacity 0.8s ease, transform 0.8s ease",
        }}
      >
        {[
          {
            title: "Reparación garantizada",
            text: "Cada intervención respaldada. Si algo no queda bien, vuelve sin costo.",
            titleColor: "text-brand-blue-deep",
          },
          {
            title: "Diseño sin límites",
            text: "Trabajamos tu visión desde cero. No hay proyecto demasiado ambicioso.",
            titleColor: "text-brand-blue",
          },
          {
            title: "Asesoría real",
            text: "Te decimos lo que necesitas escuchar, no lo que quieres comprar.",
            titleColor: "text-brand-blue-sky",
          },
        ].map((item, i) => (
          <div
            key={item.title}
            className={`px-6 md:px-10 py-10 md:py-12 ${i < 2 ? "md:border-r border-brand-blue-light/25" : ""} border-t md:border-t-0 border-brand-blue-light/25 group`}
          >
            {/* Underline animado — gradiente del logo */}
            <div className="w-0 h-0.5 bg-brand-gradient-h mb-6 transition-all duration-500 group-hover:w-12" />
            {/* Título de valor — gradación de azules */}
            <h4 className={`text-lg md:text-xl lg:text-2xl font-semibold mb-3 tracking-tight ${item.titleColor}`}>
              {item.title}
            </h4>
            {/* Descripción — gris neutro al 55% */}
            <p className="text-base text-brand-ink/55 font-light leading-relaxed">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
