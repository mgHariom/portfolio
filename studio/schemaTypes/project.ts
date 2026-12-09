import {defineArrayMember, defineField, defineType} from 'sanity'

export const project = defineType({
  name: 'project',
  title: 'Project & Lab',
  type: 'document',
  fields: [
    defineField({
      name: 'orderRank',
      title: 'Order Rank',
      type: 'string',
      description: 'Display index such as "01", "02", "03".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'Build', value: 'Build'},
          {title: 'Primer', value: 'Primer'},
          {title: 'Lab', value: 'Lab'},
        ],
        layout: 'radio',
      },
      initialValue: 'Build',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          {title: 'Active', value: 'Active'},
          {title: 'Completed', value: 'Completed'},
          {title: 'In Progress', value: 'In Progress'},
        ],
        layout: 'radio',
      },
      initialValue: 'Active',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'featured',
      title: 'Featured in Proof-of-Work Row',
      type: 'boolean',
      description: 'Includes this item in the top 01 / 02 / 03 Proof-of-Work row.',
      initialValue: false,
    }),
    defineField({
      name: 'summary',
      title: 'Summary',
      type: 'text',
      rows: 2,
      description: 'Concise 2-line card description (max 180 characters).',
      validation: (rule) => rule.required().max(180),
    }),
    defineField({
      name: 'techStack',
      title: 'Tech Stack',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: 'interactiveWidget',
      title: 'Interactive Widget',
      type: 'string',
      options: {
        list: [
          {title: 'None', value: 'none'},
          {title: 'TLS 1.3 Handshake Primer', value: 'tls-handshake'},
        ],
      },
      initialValue: 'none',
    }),
    defineField({
      name: 'repoUrl',
      title: 'Repository URL',
      type: 'url',
    }),
    defineField({
      name: 'liveUrl',
      title: 'Live URL',
      type: 'url',
    }),
    defineField({
      name: 'writeup',
      title: 'Technical Write-Up',
      type: 'array',
      of: [
        defineArrayMember({type: 'block'}),
        defineArrayMember({
          type: 'code',
          options: {
            withFilename: true,
          },
        }),
        defineArrayMember({
          type: 'image',
          options: {
            hotspot: true,
          },
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'caption',
              title: 'Caption',
              type: 'string',
            }),
          ],
        }),
      ],
    }),
  ],
  orderings: [
    {
      title: 'Order Rank (Ascending)',
      name: 'orderRankAsc',
      by: [{field: 'orderRank', direction: 'asc'}],
    },
  ],
  preview: {
    select: {
      orderRank: 'orderRank',
      title: 'title',
      category: 'category',
      status: 'status',
    },
    prepare({orderRank, title, category, status}) {
      return {
        title: `${orderRank ? `${orderRank} / ` : ''}${title || 'Untitled'}`,
        subtitle: [category, status].filter(Boolean).join(' • '),
      }
    },
  },
})
