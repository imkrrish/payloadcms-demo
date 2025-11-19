import { Block } from 'payload'

export const FeatureBlock: Block = {
  slug: 'FeatureBlock',
  labels: {
    singular: 'Feature Section',
    plural: 'Feature Sections',
  },
  imageAltText: 'A section listing product features with icons and descriptions',
  fields: [
    {
      name: 'heading',
      label: 'Section Heading (Optional)',
      type: 'text',
      localized: true,
    },
    {
      name: 'subheading',
      label: 'Section Subheading (Optional)',
      type: 'text',
      localized: true,
    },
    {
      name: 'features',
      label: 'Features',
      type: 'array',
      minRows: 1,
      fields: [
        {
          name: 'title',
          label: 'Feature Title',
          type: 'text',
          required: true,
          localized: true,
        },
        {
          name: 'description',
          label: 'Feature Description',
          type: 'textarea',
          required: true,
          localized: true,
        },
        {
          name: 'icon',
          label: 'Feature Icon (SVG or Image)',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
  ],
}
