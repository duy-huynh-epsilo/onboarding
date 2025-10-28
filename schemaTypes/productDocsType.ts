import {defineField, defineType} from 'sanity'

export const productDocsType = defineType({
  name: 'productDocs',
  title: 'Product Docs',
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
      name: 'docType',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      type: 'reference',
      to: [{type: 'category'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'product',
      type: 'reference',
      to: [{type: 'product'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'estimatedReadTime',
      title: 'Estimated Read Time (minutes)',
      type: 'number',
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'body',
      type: 'array',
      of: [{type: 'block'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'relatedDocs',
      title: 'Related Documentation',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'productDocs'}]}],
    }),
    defineField({
      name: 'version',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'effectiveFrom',
      title: 'Effective From',
      type: 'datetime',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'effectiveTo',
      title: 'Effective To',
      type: 'datetime',
    }),
    defineField({
      name: 'keywords',
      type: 'array',
      of: [{type: 'string'}],
    }),
  ],
})

