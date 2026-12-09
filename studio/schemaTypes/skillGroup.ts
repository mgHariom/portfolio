import {defineArrayMember, defineField, defineType} from 'sanity'

export const skillGroup = defineType({
  name: 'skillGroup',
  title: 'Skill Group',
  type: 'document',
  fields: [
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      validation: (rule) => rule.required().integer().min(1),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'skills',
      title: 'Skills',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'skillItem',
          fields: [
            defineField({
              name: 'name',
              title: 'Skill Name',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'tag',
              title: 'Tag / Context',
              type: 'string',
            }),
          ],
          preview: {
            select: {
              title: 'name',
              subtitle: 'tag',
            },
          },
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
  ],
  orderings: [
    {
      title: 'Display Order (Ascending)',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
  ],
  preview: {
    select: {
      order: 'order',
      title: 'category',
    },
    prepare({order, title}) {
      return {
        title: `${order !== undefined ? `${order}. ` : ''}${title || 'Skill Group'}`,
      }
    },
  },
})
