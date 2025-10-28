import {defineField, defineType} from 'sanity'

export const changelogType = defineType({
  name: 'changelog',
  title: 'Changelog',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'version',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'releaseDate',
      title: 'Release Date',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'impactLevel',
      title: 'Impact Level',
      type: 'string',
      options: {
        list: [
          {title: 'Low', value: 'low'},
          {title: 'Medium', value: 'medium'},
          {title: 'High', value: 'high'},
          {title: 'Critical', value: 'critical'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'changes',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'type',
              type: 'string',
              options: {
                list: [
                  {title: 'Feature', value: 'feature'},
                  {title: 'Fix', value: 'fix'},
                  {title: 'Enhancement', value: 'enhancement'},
                  {title: 'Deprecated', value: 'deprecated'},
                  {title: 'Security', value: 'security'},
                ],
              },
              validation: (rule) => rule.required(),
            },
            {
              name: 'body',
              type: 'array',
              of: [{type: 'block'}],
              validation: (rule) => rule.required(),
            },
            {
              name: 'product',
              type: 'reference',
              to: [{type: 'product'}],
            },
          ],
        },
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'migrationNotes',
      title: 'Migration Notes',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'breakingChange',
      title: 'Breaking Change',
      type: 'boolean',
      initialValue: false,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'label',
              type: 'string',
              validation: (rule) => rule.required(),
            },
            {
              name: 'url',
              type: 'url',
              validation: (rule) => rule.required(),
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'owner',
      type: 'reference',
      to: [{type: 'user'}],
    }),
    defineField({
      name: 'channels',
      type: 'array',
      of: [{type: 'string'}],
    }),
  ],
})

