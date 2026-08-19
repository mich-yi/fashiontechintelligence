import { defineField, defineType } from 'sanity'

export const category = defineType({
  name: 'category',
  title: 'Category',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title (English)', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'titleKo', title: 'Title (Korean)', type: 'string', validation: (R) => R.required() }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 64 },
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Controls chip order on the Categories page. Leave blank to sort by creation date.',
    }),
  ],
  preview: {
    select: { title: 'title' },
  },
})

// Launch categories (create these once, then editors just pick from the list):
// AI & Future, Luxury & Brand Strategy, Sustainability & Regulation, Big Data & ML, Cloud Service
