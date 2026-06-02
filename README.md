# Bikecraft

Sitio web completo para tienda de bicicletas. Construido con **Next.js 14**, **TailwindCSS**, **Prisma** y **Resend**.

---

## Stack

| Tecnología | Uso |
|---|---|
| Next.js 14 (App Router) | Framework principal |
| TypeScript | Tipado estático |
| TailwindCSS | Estilos |
| Prisma ORM | Acceso a base de datos |
| PostgreSQL | Base de datos |
| Resend | Envío de emails transaccionales |
| Vercel | Despliegue |

---

## Inicio rápido

### 1. Clonar e instalar dependencias

```bash
git clone https://github.com/tu-usuario/bikecraft.git
cd bikecraft
npm install
```

### 2. Configurar variables de entorno

```bash
cp .env.example .env
```

Edita `.env` con tus valores:

```env
# PostgreSQL — recomendamos Neon (neon.tech) para Vercel
DATABASE_URL="postgresql://user:password@host:5432/bikecraft?sslmode=require"
DIRECT_URL="postgresql://user:password@host:5432/bikecraft?sslmode=require"

# Resend — crea una cuenta en resend.com
RESEND_API_KEY="re_xxxxxxxxxxxxxxxxxxxxxxxxxxxx"
RESEND_FROM_EMAIL="contacto@bikecraft.cl"   # debe estar verificado en Resend

# URL pública del sitio
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

> **Nota sobre Neon:** Si usas Neon con connection pooling, el `DATABASE_URL` apunta al pooler
> (puerto 5432 o 6543) y el `DIRECT_URL` apunta a la conexión directa (para migraciones).

### 3. Ejecutar migraciones

```bash
npx prisma migrate dev --name init
```

### 4. Poblar la base de datos (seed)

```bash
npm run db:seed
```

Esto crea:
- **Admin:** `admin@bikecraft.cl` / `admin123!`
- **Team:** `equipo@bikecraft.cl` / `team123!`
- 4 servicios activos
- 6 productos activos

### 5. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

---

## Estructura del proyecto

```
bikecraft/
├── prisma/
│   ├── schema.prisma          # Modelos de base de datos
│   └── seed.ts                # Datos iniciales
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── contact/       # POST /api/contact
│   │   │   ├── products/      # GET /api/products
│   │   │   └── services/      # GET /api/services
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── Products.tsx
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── lib/
│   │   ├── prisma.ts          # Cliente Prisma singleton
│   │   └── resend.ts          # Cliente Resend
│   └── types/
│       └── index.ts
├── .env.example
├── next.config.ts
├── tailwind.config.ts
├── vercel.json
└── package.json
```

---

## API Routes

| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/api/contact` | Envía email al admin y confirmación al remitente |
| `GET` | `/api/products` | Retorna todos los productos activos |
| `GET` | `/api/services` | Retorna todos los servicios activos |

### Payload de contacto

```json
{
  "name": "Tu Nombre",
  "email": "tu@email.com",
  "message": "Mensaje..."
}
```

---

## Despliegue en Vercel

### Opción A: Via CLI

```bash
npm i -g vercel
vercel
```

Sigue las instrucciones y configura las variables de entorno en el dashboard.

### Opción B: Via GitHub

1. Conecta tu repositorio en [vercel.com/new](https://vercel.com/new)
2. En **Settings → Environment Variables**, agrega todas las variables de `.env.example`
3. Vercel detecta automáticamente Next.js

### Post-despliegue

Ejecuta las migraciones y seed en producción:

```bash
# Con Vercel CLI (apunta a la DB de producción)
DATABASE_URL="tu_url_produccion" npx prisma migrate deploy
DATABASE_URL="tu_url_produccion" npm run db:seed
```

---

## Scripts disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm run start        # Servidor de producción
npm run db:migrate   # Migración de base de datos (dev)
npm run db:seed      # Poblar base de datos
npm run db:studio    # Prisma Studio (GUI)
```

---

## Emails

El formulario de contacto envía:

1. **Email al administrador** (`paulinefugit@gmail.com`) con los datos del formulario
2. **Email de confirmación** al remitente

Para que funcione, verifica el dominio o email en [resend.com/domains](https://resend.com/domains).

---

## Licencia

MIT
