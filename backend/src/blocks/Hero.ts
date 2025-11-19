import { Block } from 'payload'

export const HeroBlock: Block = {
  slug: 'HeroBlock',
  labels: {
    singular: 'Hero Section',
    plural: 'Hero Sections',
  },
  imageAltText: 'A large section with a title, text, and image',
  fields: [
    {
      name: 'heading',
      label: 'Heading',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'subheading',
      label: 'Sub-heading',
      type: 'text',
      localized: true,
    },
    {
      name: 'image',
      label: 'Background Image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'ctaButton',
      label: 'Call to Action Button',
      type: 'group',
      fields: [
        {
          name: 'text',
          label: 'Button Label',
          type: 'text',
          required: true,
          localized: true,
        },
        {
          name: 'link',
          label: 'Button Link URL',
          type: 'text',
          required: true,
          localized: true,
        },
      ],
    },
  ],
}
