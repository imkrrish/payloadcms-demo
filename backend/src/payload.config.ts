// storage-adapter-import-placeholder
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Contacts } from './collections/Contacts'
import { Header } from './globals/Header'
import { Footer } from './globals/Footer'
import { previewEndpoint } from './endpoints/preview'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: process.env.PAYLOAD_PUBLIC_SERVER_URL || 'http://localhost:3000',
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' – Restroworks CMS',
    },
    livePreview: {
      url: ({ data }) => {
        if (!data?.slug) return process.env.PAYLOAD_PUBLIC_FRONTEND_URL || 'http://localhost:4000'
        return `${process.env.PAYLOAD_PUBLIC_FRONTEND_URL || 'http://localhost:4000'}/${data.slug}`
      },
    },
  },
  collections: [Pages, Users, Media, Contacts],
  globals: [Header, Footer],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || '',
  }),
  sharp,
  plugins: [],
  localization: {
    locales: ['en', 'hi'],
    defaultLocale: 'en',
    fallback: true,
  },
  cors: [
    process.env.PAYLOAD_PUBLIC_FRONTEND_URL || 'http://localhost:4000',
    process.env.PAYLOAD_PUBLIC_SERVER_URL || 'http://localhost:3000',
  ],
  csrf: [
    process.env.PAYLOAD_PUBLIC_FRONTEND_URL || 'http://localhost:4000',
    process.env.PAYLOAD_PUBLIC_SERVER_URL || 'http://localhost:3000',
  ],
  endpoints: [previewEndpoint],
})
