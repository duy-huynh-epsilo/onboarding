import {defineField, defineType} from 'sanity'

export const userType = defineType({
  name: 'user',
  title: 'User',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'email',
      type: 'string',
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: 'role',
      type: 'string',
      options: {
        list: [
          {title: 'Developer', value: 'developer'},
          {title: 'Product Manager', value: 'product_manager'},
          {title: 'Tech Writer', value: 'tech_writer'},
          {title: 'Support', value: 'support'},
        ],
      },
    }),
    defineField({
      name: 'avatar',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
  ],
})

