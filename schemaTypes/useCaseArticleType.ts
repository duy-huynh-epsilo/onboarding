import {defineField, defineType} from 'sanity'

export const useCaseArticleType = defineType({
  name: 'useCaseArticle',
  title: 'Use Case Article',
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
      name: 'audience',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'outcome',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'problem',
      type: 'text',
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
              name: 'media',
              type: 'image',
              options: {
                hotspot: true,
              },
            },
          ],
        },
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'kpis',
      title: 'KPIs',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'name',
              type: 'string',
              validation: (rule) => rule.required(),
            },
            {
              name: 'formula',
              type: 'string',
              validation: (rule) => rule.required(),
            },
            {
              name: 'goal',
              type: 'string',
              validation: (rule) => rule.required(),
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'beforeAfter',
      title: 'Before/After',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'proof',
      type: 'reference',
      to: [{type: 'caseStudy'}],
    }),
    defineField({
      name: 'cta',
      title: 'Call to Action',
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
    }),
    defineField({
      name: 'seoTitle',
      title: 'SEO Title',
      type: 'string',
      validation: (rule) => rule.max(60),
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO Description',
      type: 'text',
      validation: (rule) => rule.max(160),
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
  ],
})

