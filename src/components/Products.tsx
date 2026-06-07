"use client";

import Image from "next/image";
import { useInView } from "react-intersection-observer";

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  tag?: string;
}

const FEATURED_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Kit Frenos Shimano XT",
    price: 189000,
    imageUrl:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=85&auto=format&fit=crop",
    category: "Repuestos",
    tag: "Destacado",
  },
  {
    id: "2",
    name: "Cassette SRAM Eagle 12v",
    price: 145000,
    imageUrl:
      "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=900&q=85&auto=format&fit=crop",
    category: "Repuestos",
  },
  {
    id: "3",
    name: "Casco Urbano Slate",
    price: 85000,
    imageUrl:
      "https://images.unsplash.com/photo-1519311965067-36d3e5f33d39?w=900&q=85&auto=format&fit=crop",
    category: "Accesorios",
    tag: "Destacado",
  },
  {
    id: "4",
    name: "Mochila Bikepacker 20L",
    price: 95000,
    imageUrl:
      "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?w=900&q=85&auto=format&fit=crop",
    category: "Accesorios",
  },
  {
    id: "5",
    name: "Portabicicletas Techo 2 Bicis",
    price: 220000,
    imageUrl:
      "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=900&q=85&auto=format&fit=crop",
    category: "Portabicicletas",
    tag: "Nuevo",
  },
  {
    id: "6",
    name: "Carro de Arrastre Niños",
    price: 490000,
    imageUrl:
      "https://images.unsplash.com/photo-1511994298241-608e28f14fde?w=900&q=85&auto=format&fit=crop",
    category: "Carros de Arrastre",
    tag: "Premium",
  },
];

function formatPrice(price: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    minimumFractionDigits: 0,
  }).format(price);
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.08, triggerOnce: true });

  return (
    <div
      ref={ref}
      className="group cursor-pointer"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.7s ease ${index * 0.08}s, transform 0.7s ease ${index * 0.08}s`,
      }}
    >
      {/* Image — fondo azul claro/10 como placeholder */}
      <div
        className="relative overflow-hidden"
        style={{ aspectRatio: "3/4", background: "#90CBF410" }}
      >
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Tag — gradiente del logo */}
        {product.tag && (
          <div className="absolute top-4 left-4">
            <span className="bg-brand-gradient text-white text-[9px] tracking-[0.2em] uppercase font-semibold px-3 py-1.5">
              {product.tag}
            </span>
          </div>
        )}

        {/* Hover bar — fondo blanco, borde azul claro */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-400 bg-white/96 backdrop-blur-sm px-5 py-4 flex items-center justify-between border-t border-brand-blue-light/40">
          <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-brand-ink">
            Ver detalle
          </span>
          {/* Icono — azul medio */}
          <svg className="w-4 h-4 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>

      {/* Info debajo de la imagen */}
      <div className="pt-4 pb-2">
        <div className="flex items-center gap-2 mb-1.5">
          {/* Categoría — azul medio */}
          <p className="text-[10px] tracking-[0.25em] uppercase text-brand-blue font-semibold">
            {product.category}
          </p>
          {/* Línea decorativa on hover — azul claro */}
          <span className="flex-1 h-px bg-brand-blue-light opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
        </div>
        <div className="flex items-baseline justify-between gap-2">
          {/* Nombre — gris neutro */}
          <h3 className="text-base font-light text-brand-ink leading-snug tracking-wide">
            {product.name}
          </h3>
          {/* Precio — azul profundo */}
          <p className="text-sm font-semibold text-brand-blue-deep whitespace-nowrap">
            {formatPrice(product.price)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  const { ref: titleRef, inView: titleInView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="productos" className="bg-white py-24 md:py-32">
      {/* Header */}
      <div
        ref={titleRef}
        className="max-w-screen-xl mx-auto px-6 md:px-10 mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        style={{
          opacity: titleInView ? 1 : 0,
          transform: titleInView ? "none" : "translateY(20px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}
      >
        <div>
          {/* Label — azul medio */}
          <p className="text-[10px] tracking-[0.35em] uppercase text-brand-blue font-semibold mb-3">
            Colección
          </p>
          {/* Título — gradiente del logo */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-brand-blue-deep">
            Productos destacados
          </h2>
        </div>
        {/* CTA texto — azul medio */}
        <button
          onClick={() =>
            document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" })
          }
          className="group inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase font-semibold text-brand-blue hover:text-brand-blue-deep transition-colors duration-300 shrink-0"
        >
          Consultar disponibilidad
          {/* Underline animado — azul medio */}
          <span className="w-6 h-0.5 bg-current transition-all duration-300 group-hover:w-10" />
        </button>
      </div>

      {/* Separator — gradiente al 20% */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 mb-14">
        <div className="h-px bg-brand-gradient-h opacity-20" />
      </div>

      {/* Grid */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 md:gap-y-12">
        {FEATURED_PRODUCTS.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>

      <BannerStrip />
    </section>
  );
}

function BannerStrip() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <div
      ref={ref}
      className="relative mt-20 overflow-hidden"
      style={{
        height: "45vw",
        minHeight: 320,
        maxHeight: 560,
        opacity: inView ? 1 : 0,
        transition: "opacity 1s ease",
      }}
    >
      <Image
        src="https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=1920&q=85&auto=format&fit=crop"
        alt="Ciclismo urbano"
        fill
        className="object-cover"
        sizes="100vw"
      />
      {/* Overlay oscuro sobre imagen — nunca fondo azul sólido */}
      <div className="absolute inset-0 bg-brand-ink/55 flex flex-col items-center justify-center text-center px-6">
        {/* Label — azul cielo (sobre oscuro) */}
        <p className="text-[10px] md:text-[11px] tracking-[0.4em] uppercase text-brand-blue-sky font-semibold mb-4">
          Bikecraft — Santiago
        </p>
        {/* Texto blanco sobre imagen */}
        <h3 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-light text-white leading-tight tracking-tight max-w-2xl mb-6 md:mb-8">
          Pasa por el taller.
          <br />
          {/* Azul claro como acento sobre oscuro */}
          <em className="not-italic font-extralight text-brand-blue-light">Potenciemos tu bicicleta.</em>
        </h3>
        {/* CTA — gradiente del logo */}
        <button
          onClick={() =>
            document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" })
          }
          className="bg-brand-gradient-h text-white text-[10px] tracking-[0.25em] uppercase font-semibold px-8 py-3.5 hover:opacity-90 transition-opacity duration-300"
        >
          Contactar
        </button>
      </div>
    </div>
  );
}
