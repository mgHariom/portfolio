import {defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'brandName',
      title: 'Brand Name',
      type: 'string',
      initialValue: 'SEC.LAB',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'availabilityText',
      title: 'Availability Status Text',
      type: 'string',
      initialValue: 'OPEN TO SUMMER 2027 INTERNSHIPS',
    }),
    defineField({
      name: 'isAvailable',
      title: 'Available for Opportunities',
      type: 'boolean',
      description: 'Controls the glowing emerald status indicator dot.',
      initialValue: true,
    }),
    defineField({
      name: 'heroHeadline',
      title: 'Hero Headline',
      type: 'string',
      initialValue:
        '2nd-Year Cybersecurity Student. Building Secure Systems & Defense Tools.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroSubheadline',
      title: 'Hero Subheadline',
      type: 'text',
      rows: 3,
      initialValue:
        'Explore hands-on defense primers, interactive network simulations, and zero-trust environments built for the modern web.',
    }),
    defineField({
      name: 'primaryCtaLabel',
      title: 'Primary CTA Label',
      type: 'string',
      initialValue: 'View Projects',
    }),
    defineField({
      name: 'secondaryCtaLabel',
      title: 'Secondary CTA Label',
      type: 'string',
      initialValue: 'Resume',
    }),
    defineField({
      name: 'resumePdf',
      title: 'Resume PDF',
      type: 'file',
      options: {
        accept: '.pdf',
      },
    }),
    defineField({
      name: 'githubUrl',
      title: 'GitHub URL',
      type: 'url',
    }),
    defineField({
      name: 'linkedinUrl',
      title: 'LinkedIn URL',
      type: 'url',
    }),
    defineField({
      name: 'email',
      title: 'Contact Email',
      type: 'string',
    }),
  ],
  preview: {
    select: {
      title: 'brandName',
      subtitle: 'availabilityText',
    },
    prepare({title, subtitle}) {
      return {
        title: title || 'Site Settings',
        subtitle: subtitle || 'Global Hero & Portfolio Configuration',
      }
    },
  },
})
