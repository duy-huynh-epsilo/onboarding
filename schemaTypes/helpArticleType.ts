import {defineField, defineType} from 'sanity'

export const helpArticleType = defineType({
  name: 'helpArticle',
  title: 'Help Article',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'problem',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'appliesTo',
      title: 'Applies To',
      type: 'array',
      of: [{type: 'string'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'timeRequired',
      title: 'Time Required',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'prerequisites',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'steps',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'title',
              type: 'string',
              validation: (rule) => rule.required(),
            },
            {
              name: 'description',
              type: 'array',
              of: [{type: 'block'}],
              validation: (rule) => rule.required(),
            },
            {
              name: 'image',
              type: 'image',
              options: {
                hotspot: true,
              },
            },
            {
              name: 'video',
              type: 'file',
              options: {
                accept: 'video/*',
              },
            },
          ],
        },
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'expectedResult',
      title: 'Expected Result',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'ifFails',
      title: 'If Fails',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'contactCTA',
      title: 'Contact CTA',
      type: 'boolean',
      initialValue: false,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      type: 'reference',
      to: [{type: 'category'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tags',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'status',
      type: 'string',
      options: {
        list: [
          {title: 'Draft', value: 'draft'},
          {title: 'Published', value: 'published'},
          {title: 'Archived', value: 'archived'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'reviewDate',
      title: 'Review Date',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
  ],
})

