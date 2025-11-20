import { Block } from 'payload'

export const CtaBlock: Block = {
  slug: 'ctaBlock',
  labels: {
    singular: 'Call to Action Section',
    plural: 'Call to Action Sections',
  },
  imageAltText: 'A prominent section encouraging a user action',
  fields: [
    {
      name: 'headline',
      label: 'Main CTA Headline',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'subtext',
      label: 'Sub-Text / Supporting Detail (Optional)',
      type: 'textarea',
      localized: true,
    },

    {
      name: 'button',
      label: 'CTA Button',
      type: 'array',
      minRows: 1,
      maxRows: 2,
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
        {
          name: 'style',
          label: 'Button Style',
          type: 'select',
          options: [
            { label: 'Primary', value: 'primary' },
            { label: 'Secondary', value: 'secondary' },
          ],
          defaultValue: 'primary',
        },
      ],
    },
  ],
}
