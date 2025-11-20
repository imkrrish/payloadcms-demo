import type { CollectionConfig } from 'payload'
import { HeroBlock } from '@/blocks/Hero'
import { FeatureBlock } from '@/blocks/Feature'
import { TestimonialBlock } from '@/blocks/Testimonial'
import { CtaBlock } from '@/blocks/Cta'

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: {
    singular: 'Page',
    plural: 'Pages',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, locale }) => {
        const baseUrl = process.env.PAYLOAD_PUBLIC_FRONTEND_URL || 'http://localhost:4000'
        if (!data?.slug) return baseUrl
        return `${baseUrl}/${data.slug}?draft=true&locale=${locale.code}&date=${Date.now()}`
      },
    },
  },
  access: { read: () => true },
  fields: [
    {
      name: 'title',
      label: 'Page Title',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'slug',
      label: 'Page Slug (URL)',
      type: 'text',
      required: true,
      unique: true,
      localized: true,
      admin: {
        position: 'sidebar',
        description: 'Example: homepage, about, contact, pricing',
      },
    },

    // Flexible blocks for page content
    {
      name: 'layout',
      label: 'Page Layout Builder',
      type: 'blocks',
      blocks: [HeroBlock, FeatureBlock, TestimonialBlock, CtaBlock],
      required: false,
      localized: false,
    },

    // SEO metadata
    {
      name: 'meta',
      label: 'SEO Settings',
      type: 'group',
      fields: [
        {
          name: 'metaTitle',
          label: 'Meta Title',
          type: 'text',
          localized: true,
        },
        {
          name: 'metaDescription',
          label: 'Meta Description',
          type: 'textarea',
          localized: true,
        },
        {
          name: 'metaKeywords',
          label: 'Meta Keywords (comma separated)',
          type: 'text',
          localized: true,
        },
        {
          name: 'openGraphImage',
          label: 'Open Graph Image',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
  ],
  versions: {
    drafts: {
      autosave: {
        interval: 375,
      },
    },
  },
}
