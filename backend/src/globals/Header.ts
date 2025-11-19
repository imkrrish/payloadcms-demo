import { GlobalConfig } from 'payload'

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Global Header (Navigation)',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'logo',
      label: 'Site Logo',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'navigation',
      label: 'Navigation Menu Links',
      type: 'array',
      minRows: 1,
      fields: [
        {
          name: 'label',
          label: 'Link Label',
          type: 'text',
          required: true,
          localized: true,
        },
        {
          name: 'linkType',
          label: 'Link Type',
          type: 'radio',
          defaultValue: 'page',
          options: [
            {
              label: 'Internal Page',
              value: 'page',
            },
            {
              label: 'External Link',
              value: 'custom',
            },
          ],
          admin: {
            layout: 'horizontal',
          },
        },
        {
          name: 'internalPage',
          label: 'Select Internal Page',
          type: 'relationship',
          relationTo: 'pages',
          required: true,
          admin: {
            condition: (_, siblingData) => siblingData?.linkType === 'page',
          },
        },
        {
          name: 'externalURL',
          label: 'External URL',
          type: 'text',
          required: true,
          admin: {
            condition: (_, siblingData) => siblingData?.linkType === 'custom',
          },
        },
      ],
    },
  ],
}
