import { Block } from 'payload'

export const TestimonialBlock: Block = {
  slug: 'TestimonialBlock',
  labels: {
    singular: 'Testimonial Section',
    plural: 'Testimonial Sections',
  },
  imageAltText: 'A section displaying customer quotes and images',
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
      name: 'testimonials',
      label: 'Testimonials',
      type: 'array',
      minRows: 1,
      fields: [
        {
          name: 'quote',
          label: 'Customer Quote',
          type: 'textarea',
          required: true,
          localized: true,
        },
        {
          name: 'authorName',
          label: 'Author Name',
          type: 'text',
          required: true,
          localized: true,
        },
        {
          name: 'authorTitle',
          label: 'Author Title / Company',
          type: 'text',
          localized: true,
        },
        {
          name: 'authorImage',
          label: 'Author Photo',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
  ],
}
