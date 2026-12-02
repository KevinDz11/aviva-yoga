# Áviva Yoga

Plataforma de cursos de yoga en línea: cursos individuales de pago único y membresía mensual o anual que desbloquea todo el catálogo.

## Stack

| Capa | Herramienta |
|---|---|
| App web + backend | Next.js 16 (App Router) + TypeScript |
| Panel de administración y auth | Payload CMS 3 |
| Base de datos | PostgreSQL (local en desarrollo, Neon en producción) |
| Estilos | Tailwind CSS 4 con los tokens de marca (`src/app/(frontend)/styles.css`) |
| Pagos (fase 4) | Stripe |
| Video (fase 5) | Bunny Stream con URLs firmadas |
| Tests | Vitest (unitarios) + Playwright (E2E) |

## Requisitos

- Node `^22.23.5` o `^24.22.3`
- PostgreSQL con una base llamada `aviva_yoga`

## Primeros pasos

```bash
npm install
cp .env.example .env   # y completa DATABASE_URL y PAYLOAD_SECRET
npm run dev
```

- Sitio: http://localhost:3000
- Panel de admin: http://localhost:3000/admin (la primera vez pide crear la cuenta administradora)

En desarrollo, Payload sincroniza las tablas automáticamente al arrancar.

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run test:int` | Tests unitarios e de integración (Vitest) |
| `npm run test:e2e` | Tests E2E (Playwright) |
| `npm run generate:types` | Regenera `src/payload-types.ts` tras cambiar colecciones |

## Estructura

```
src/
├── access/        # Reglas de permisos de Payload (admins, alumnas, publicados)
├── collections/   # Modelo de datos: cursos, lecciones, alumnas, compras, membresías, progreso
├── lib/           # Lógica pura: quién puede ver qué (entitlements), slugify
└── app/
    ├── (frontend)/  # Sitio público
    └── (payload)/   # Panel de admin y API (generado por Payload)
public/brand/      # Logos y patrón de la marca (desde la guía de uso)
tests/
├── unit/          # Tests de lógica pura
├── int/           # Tests contra la base de datos
└── e2e/           # Tests en navegador
```

## Reglas de acceso al contenido

Ver `src/lib/entitlements.ts`. Una lección se puede ver si:

1. es la clase de prueba gratuita del curso, o
2. la alumna tiene una membresía activa y vigente, o
3. la alumna compró ese curso y el pago está confirmado.

Las compras y membresías **solo** se crean o cambian desde los webhooks de Stripe, nunca desde la página de "pago exitoso".

## Base de datos en producción y migraciones

En desarrollo, Payload crea y modifica las tablas solo ("push"). En producción **no**: cada cambio
de colecciones necesita una migración versionada en `src/migrations/`.

```bash
npm run payload -- migrate:create nombre-del-cambio   # después de cambiar colecciones
npm run migrate                                      # aplica las pendientes a DATABASE_URL
```

## Vista previa en Vercel

`vercel.json` usa `npm run ci`, que aplica las migraciones y después compila. Variables necesarias
en Vercel:

| Variable | Valor |
|---|---|
| `DATABASE_URL` | Cadena de conexión de Neon (con pooling) |
| `PAYLOAD_SECRET` | Cadena aleatoria nueva, distinta a la local |
| `DATABASE_PUSH` | `false` |
| `BLOB_READ_WRITE_TOKEN` | Se crea sola al conectar un Blob store al proyecto |

Las vistas previas no se indexan en buscadores; solo el sitio final usa `SITE_INDEXING=true`.

Para cargar el contenido de ejemplo en Neon desde tu equipo (nunca en el sitio final):

```bash
DATABASE_URL="<cadena de Neon>" DATABASE_PUSH=false npm run seed
```
