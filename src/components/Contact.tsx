"use client";

import { useState } from "react";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import type { ContactFormData, ContactFormStatus } from "@/types";

export default function Contact() {
  const [form, setForm] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<ContactFormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error ?? "Ocurrió un error. Intenta nuevamente.");
        setStatus("error");
        return;
      }
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      setErrorMsg("Error de conexión. Intenta nuevamente.");
      setStatus("error");
    }
  };

  // Input: borde inferior azul claro, foco azul medio
  const inputBase =
    "w-full bg-transparent border-b border-brand-blue-light/50 text-brand-ink text-sm font-light py-3.5 px-0 outline-none placeholder:text-brand-ink/30 focus:border-brand-blue transition-colors duration-300 resize-none";

  return (
    <section id="contacto" className="bg-white overflow-hidden">
      <div className="flex flex-col lg:flex-row min-h-[80vh]">

        {/* Columna izquierda — imagen con overlay oscuro (no fondo azul sólido) */}
        <div className="relative w-full lg:w-[45%] overflow-hidden" style={{ minHeight: "50vw" }}>
          <Image
            src="https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=1200&q=85&auto=format&fit=crop"
            alt="Taller Bikecraft contacto"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
          {/* Overlay oscuro sobre imagen — texto blanco */}
          <div className="absolute inset-0 bg-brand-ink/62 flex flex-col justify-end p-10 md:p-14">
            {/* Label — azul cielo sobre oscuro */}
            <p className="text-[10px] tracking-[0.3em] uppercase text-brand-blue-sky font-semibold mb-6">
              Encuéntranos
            </p>
            <div className="space-y-5">
              {[
                { label: "Dirección", value: "Av. Italia 1234, Providencia\nSantiago, Chile" },
                { label: "Horario", value: "Lun–Vie 09:00–19:00\nSáb 10:00–15:00" },
                { label: "Email", value: "contacto@bikecraft.cl" },
              ].map((item) => (
                <div key={item.label} className="flex gap-8">
                  {/* Labels de info — azul claro sobre oscuro */}
                  <span className="text-[9px] tracking-[0.2em] uppercase text-brand-blue-light w-16 shrink-0 pt-0.5">
                    {item.label}
                  </span>
                  {/* Valores — blanco puro sobre imagen */}
                  <span className="text-sm font-light text-white/85 whitespace-pre-line leading-relaxed">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
            {/* Línea decorativa — gradiente del logo */}
            <div className="mt-10 h-0.5 w-16 bg-brand-gradient-h opacity-70" />
          </div>
        </div>

        {/* Columna derecha — formulario sobre fondo blanco */}
        <div
          ref={ref}
          className="w-full lg:w-[55%] flex flex-col justify-center px-10 md:px-16 lg:px-16 xl:px-24 py-20 lg:py-16 bg-white"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "none" : "translateX(30px)",
            transition: "opacity 0.9s ease, transform 0.9s ease",
          }}
        >
          {/* Label — azul medio */}
          <p className="text-[10px] tracking-[0.35em] uppercase text-brand-blue font-semibold mb-5">
            Hablemos
          </p>
          {/* Título — gradiente del logo */}
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.05] mb-3 text-brand-blue-deep">
            Contacto
          </h2>
          {/* Descripción — gris neutro al 50% */}
          <p className="text-brand-ink/50 font-light text-sm md:text-base leading-relaxed max-w-sm mb-12">
            ¿Tienes tu bicicleta en la cabeza? Cuéntanos. Respondemos en menos de 24 horas.
          </p>

          {status === "success" ? (
            <div>
              {/* Separator — gradiente del logo */}
              <div className="w-12 h-0.5 bg-brand-gradient-h mb-7" />
              {/* Mensaje éxito — gris neutro */}
              <h3 className="text-2xl font-light text-brand-ink mb-3 tracking-wide">
                Mensaje enviado.
              </h3>
              <p className="text-brand-ink/50 font-light text-sm leading-relaxed mb-8">
                Te confirmaremos por email y nos pondremos en contacto a la brevedad.
              </p>
              {/* CTA texto — azul medio */}
              <button
                onClick={() => setStatus("idle")}
                className="group inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase font-semibold text-brand-blue hover:text-brand-blue-deep transition-colors duration-300"
              >
                Enviar otro mensaje
                <span className="w-5 h-0.5 bg-current transition-all duration-300 group-hover:w-8" />
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-9 max-w-md">
              {[
                { name: "name", label: "Nombre", type: "text", placeholder: "Tu nombre completo" },
                { name: "email", label: "Email", type: "email", placeholder: "tu@email.com" },
                { name: "phone", label: "Teléfono (opcional)", type: "tel", placeholder: "+56 9 1234 5678" },
              ].map((field) => (
                <div key={field.name}>
                  {/* Label del input — azul medio */}
                  <label className="block text-[9px] tracking-[0.3em] uppercase text-brand-blue font-semibold mb-3">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    name={field.name}
                    value={form[field.name as keyof ContactFormData]}
                    onChange={handleChange}
                    required={field.name !== "phone"}
                    placeholder={field.placeholder}
                    className={inputBase}
                    disabled={status === "loading"}
                  />
                </div>
              ))}

              <div>
                {/* Label — azul medio */}
                <label className="block text-[9px] tracking-[0.3em] uppercase text-brand-blue font-semibold mb-3">
                  Mensaje
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Cuéntanos sobre tu bicicleta o lo que necesitas..."
                  className={inputBase}
                  disabled={status === "loading"}
                />
              </div>

              {errorMsg && (
                <p className="text-red-500 text-xs font-light">{errorMsg}</p>
              )}

              {/* Botón CTA — gradiente del logo */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="group flex items-center gap-4 bg-brand-gradient-h text-white text-[11px] tracking-[0.25em] uppercase font-semibold px-8 py-4 hover:opacity-90 transition-opacity duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {status === "loading" ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    Enviar mensaje
                    <svg
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </>
                )}
              </button>
              {/* Nota — gris neutro muy sutil */}
              <p className="text-[10px] text-brand-ink/30 font-light">
                Recibirás un email de confirmación al enviar.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
