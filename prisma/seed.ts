import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // ── Users ──────────────────────────────────────────────────────────────
  const adminPassword = await bcrypt.hash("admin123!", 12);
  const teamPassword = await bcrypt.hash("team123!", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@bikecraft.cl" },
    update: {},
    create: {
      name: "Administrador Bikecraft",
      email: "admin@bikecraft.cl",
      password: adminPassword,
      role: Role.ADMIN,
    },
  });

  const teamMember = await prisma.user.upsert({
    where: { email: "equipo@bikecraft.cl" },
    update: {},
    create: {
      name: "Marco Rivera",
      email: "equipo@bikecraft.cl",
      password: teamPassword,
      role: Role.TEAM,
    },
  });

  console.log(`✅ Users: ${admin.email}, ${teamMember.email}`);

  // ── Services ───────────────────────────────────────────────────────────
  const services = [
    {
      id: "svc-1",
      title: "Mantención Básica",
      subtitle: "Incluye limpieza + lubricación + ajuste de frenos",
      description:
        "Limpieza general, lubricación de cadena, ajuste de frenos y revisión de componentes esenciales para mantener tu bici en óptimas condiciones.",
      price: null,
      imageUrl:
        "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=1400&q=85&auto=format&fit=crop",
      featured: true,
      active: true,
    },
    {
      id: "svc-2",
      title: "Mantención Estándar",
      subtitle: "Todo lo básico + transmisión + centrado de ruedas",
      description:
        "Incluye todo lo de la básica más ajuste de transmisión, centrado de ruedas, revisión de rodamientos y limpieza profunda de grupo.",
      price: null,
      imageUrl:
        "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=1400&q=85&auto=format&fit=crop",
      featured: true,
      active: true,
    },
    {
      id: "svc-3",
      title: "Mantención Full",
      subtitle: "Revisión integral con garantía incluida",
      description:
        "Servicio completo de revisión integral: desarmado total, limpieza ultrasónica, ajuste de todos los componentes y entrega con garantía.",
      price: null,
      imageUrl:
        "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=1400&q=85&auto=format&fit=crop",
      featured: false,
      active: true,
    },
    {
      id: "svc-4",
      title: "Ajustes y Frenos",
      subtitle: "Mecánicos e hidráulicos — sangrado incluido",
      description:
        "Ajuste de frenos (piola, disco mecánico y sangrado hidráulico), afinación de transmisión, cambios y desviadores.",
      price: null,
      imageUrl:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=85&auto=format&fit=crop",
      featured: false,
      active: true,
    },
    {
      id: "svc-5",
      title: "Enrayado",
      subtitle: "Balanceo profesional y cambio de rayos",
      description:
        "Balanceo profesional de ruedas, cambio de rayos rotos, ajuste de tensión y alineación de llantas.",
      price: null,
      imageUrl:
        "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=1400&q=85&auto=format&fit=crop",
      featured: false,
      active: true,
    },
    {
      id: "svc-6",
      title: "Retiro y Entrega a Domicilio",
      subtitle: "Cobertura en toda la Región Metropolitana",
      description:
        "Retiramos y devolvemos tu bicicleta en tu domicilio dentro de la Región Metropolitana. Zona norte de Santiago con cobertura ampliada.",
      price: null,
      imageUrl:
        "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=1400&q=85&auto=format&fit=crop",
      featured: false,
      active: true,
    },
  ];

  for (const service of services) {
    await prisma.service.upsert({
      where: { id: service.id },
      update: service,
      create: service,
    });
  }

  console.log(`✅ Services: ${services.length} created`);

  // ── Products ───────────────────────────────────────────────────────────
  // Categories: "Repuestos" | "Accesorios" | "Portabicicletas" | "Carros de Arrastre"
  const products = [
    {
      id: "prod-1",
      name: "Kit Frenos Shimano XT",
      description:
        "Frenos de disco hidráulico Shimano Deore XT M8100. 2 pistones, mordaza de aluminio forjado. Compatible con rotores de 160/180/203mm.",
      price: 189000,
      stock: 8,
      imageUrl:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85&auto=format&fit=crop",
      category: "Repuestos",
      featured: true,
      active: true,
    },
    {
      id: "prod-2",
      name: "Cassette SRAM Eagle 12v",
      description:
        "Cassette SRAM XG-1295 Eagle 10-52T, 12 velocidades. Construcción en acero inoxidable y titanio. Compatible con buje XD.",
      price: 145000,
      stock: 5,
      imageUrl:
        "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=800&q=85&auto=format&fit=crop",
      category: "Repuestos",
      featured: false,
      active: true,
    },
    {
      id: "prod-3",
      name: "Casco Urbano Slate",
      description:
        "Casco certificado CE EN1078 con visera integrada y cierre magnético FIDLOCK. Ventilación optimizada para ciudad. Tallas S/M/L.",
      price: 85000,
      stock: 12,
      imageUrl:
        "https://images.unsplash.com/photo-1519311965067-36d3e5f33d39?w=800&q=85&auto=format&fit=crop",
      category: "Accesorios",
      featured: true,
      active: true,
    },
    {
      id: "prod-4",
      name: "Mochila Bikepacker 20L",
      description:
        "Diseñada para ciclistas urbanos. Compartimento laptop 15\", reflectante lateral 360°, cubierta impermeable y correa de seguridad incluida.",
      price: 95000,
      stock: 9,
      imageUrl:
        "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?w=800&q=85&auto=format&fit=crop",
      category: "Accesorios",
      featured: false,
      active: true,
    },
    {
      id: "prod-5",
      name: "Portabicicletas Techo 2 Bicis",
      description:
        "Portabicicletas para techo compatible con barras universales. Carga máxima 30kg. Sistema de sujeción por tubo y rueda delantera. Plegable.",
      price: 220000,
      stock: 4,
      imageUrl:
        "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=800&q=85&auto=format&fit=crop",
      category: "Portabicicletas",
      featured: true,
      active: true,
    },
    {
      id: "prod-6",
      name: "Portabicicletas Enganche 3 Bicis",
      description:
        "Portabicicletas de enganche tipo bola para 3 bicicletas. Plegable, con iluminación LED y placa de matrícula. Carga máxima 45kg.",
      price: 380000,
      stock: 3,
      imageUrl:
        "https://images.unsplash.com/photo-1502744688674-c619d1586c9e?w=800&q=85&auto=format&fit=crop",
      category: "Portabicicletas",
      featured: false,
      active: true,
    },
    {
      id: "prod-7",
      name: "Carro de Arrastre Niños",
      description:
        "Carro de arrastre para 1-2 niños, convertible en cochecito y silla de paseo. Chasis de aluminio, cinturones de seguridad y cubierta de lluvia.",
      price: 490000,
      stock: 2,
      imageUrl:
        "https://images.unsplash.com/photo-1511994298241-608e28f14fde?w=800&q=85&auto=format&fit=crop",
      category: "Carros de Arrastre",
      featured: true,
      active: true,
    },
    {
      id: "prod-8",
      name: "Carro de Arrastre Carga",
      description:
        "Carro de carga utilitario para bicicleta. Capacidad 100kg, plataforma de 80×50cm. Ideal para compras, reparto urbano y transporte de equipaje.",
      price: 320000,
      stock: 3,
      imageUrl:
        "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&q=85&auto=format&fit=crop",
      category: "Carros de Arrastre",
      featured: false,
      active: true,
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { id: product.id },
      update: product,
      create: product,
    });
  }

  console.log(`✅ Products: ${products.length} created (4 categories)`);
  console.log("🎉 Seed complete!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
