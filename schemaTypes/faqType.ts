import {defineField, defineType} from 'sanity'

export const faqType = defineType({
  name: 'faq',
  title: 'FAQs',
  type: 'document',
  fields: [
    defineField({
      name: 'question',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'answer',
      type: 'array',
      of: [{type: 'block'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'affects',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'relatedArticles',
      title: 'Related Articles',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{type: 'helpArticle'}, {type: 'productDocs'}, {type: 'useCaseArticle'}],
        },
      ],
    }),
    defineField({
      name: 'order',
      type: 'number',
      validation: (rule) => rule.required().min(0),
    }),
    defineField({
      name: 'channels',
      type: 'array',
      of: [{type: 'string'}],
    }),
  ],
})

