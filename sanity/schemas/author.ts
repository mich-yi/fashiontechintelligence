import { defineField, defineType } from 'sanity'

export const author = defineType({
  name: 'author',
  title: 'Author',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name (English)', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'nameKo', title: 'Name (Korean)', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'role', title: 'Role (English)', type: 'string', description: 'e.g. "Fashion & IT Consultant, Oracle Korea"' }),
    defineField({ name: 'roleKo', title: 'Role (Korean)', type: 'string' }),
    defineField({ name: 'avatar', title: 'Headshot', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'bio', title: 'Bio (English)', type: 'blockContent', description: 'Optional — powers a future full author page.' }),
    defineField({ name: 'bioKo', title: 'Bio (Korean)', type: 'blockContent' }),
  ],
  preview: {
    select: { title: 'name', media: 'avatar' },
  },
})
