import { GlobalConfig } from 'payload'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Global Footer',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'copyright',
      label: 'Copyright / Legal Text',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'columnLinks',
      label: 'Footer Column Links',
      type: 'array',
      fields: [
        {
          name: 'columnTitle',
          label: 'Column Title',
          type: 'text',
          required: true,
          localized: true,
        },
        {
          name: 'links',
          label: 'Links',
          type: 'array',
          fields: [
            {
              name: 'text',
              label: 'Link Text',
              type: 'text',
              required: true,
              localized: true,
            },
            {
              name: 'url',
              label: 'Link URL',
              type: 'text',
              required: true,
            },
          ],
        },
      ],
    },

    {
      name: 'socialLinks',
      label: 'Social Media Links',
      type: 'array',
      fields: [
        {
          name: 'platform',
          type: 'select',
          options: [
            { label: 'Twitter', value: 'twitter' },
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'Instagram', value: 'instagram' },
            { label: 'Facebook', value: 'facebook' },
            { label: 'YouTube', value: 'youtube' },
          ],
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}
