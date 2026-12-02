import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { es } from '@payloadcms/translations/languages/es'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Courses } from './collections/Courses'
import { Customers } from './collections/Customers'
import { LessonProgress } from './collections/LessonProgress'
import { Lessons } from './collections/Lessons'
import { Media } from './collections/Media'
import { Purchases } from './collections/Purchases'
import { Subscriptions } from './collections/Subscriptions'
import { Users } from './collections/Users'
import { Membership } from './globals/Membership'
import { SiteSettings } from './globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

function requireEnv(name: string): string {
  const value = process.env[name]
  if (!value) {
    throw new Error(`Falta la variable de entorno ${name}. Revisa tu archivo .env (ver .env.example).`)
  }
  return value
}

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: { titleSuffix: ' · Áviva Yoga' },
  },
  i18n: {
    supportedLanguages: { es },
    fallbackLanguage: 'es',
  },
  collections: [Courses, Lessons, Media, Customers, Purchases, Subscriptions, LessonProgress, Users],
  globals: [Membership, SiteSettings],
  editor: lexicalEditor(),
  secret: requireEnv('PAYLOAD_SECRET'),
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: requireEnv('DATABASE_URL'),
    },
    // En desarrollo Payload sincroniza las tablas solo ("push"). Contra una base de producción
    // (Neon) se desactiva con DATABASE_PUSH=false y los cambios van por migraciones.
    push: process.env.DATABASE_PUSH !== 'false',
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  sharp,
  plugins: [
    // En Vercel el disco no es persistente: las imágenes subidas van a Vercel Blob.
    // Sin token (desarrollo local) se guardan en la carpeta /media como siempre.
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
})
