import { defineField, defineType } from 'sanity'

// Article schema, designed around the brief: the editor should mainly touch
// titleEn, titleKo, bodyEn, bodyKo, category, publishedAt, featuredImage, and
// optional extra images. Everything else either has a sane default, is
// auto-derived at query/render time (see README section 4), or is hidden
// behind an "Advanced" collapse so it never blocks a normal publish.
export const article = defineType({
  name: 'article',
  title: 'Article',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'advanced', title: 'Advanced (optional)' },
  ],
  fields: [
    defineField({
      name: 'titleEn',
      title: 'Title (English)',
      type: 'string',
      group: 'content',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'titleKo',
      title: 'Title (Korean)',
      type: 'string',
      group: 'content',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      group: 'content',
      description: 'Auto-generated from the English title. Only change this if you need a custom URL.',
      options: { source: 'titleEn', maxLength: 96 },
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{ type: 'category' }],
      group: 'content',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Publication Date',
      type: 'datetime',
      group: 'content',
      initialValue: () => new Date().toISOString(),
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'featuredImage',
      title: 'Featured Image',
      type: 'image',
      group: 'content',
      options: { hotspot: true },
      validation: (R) => R.required(),
      fields: [
        { name: 'alt', title: 'Alt text', type: 'string' },
        { name: 'caption', title: 'Caption (English)', type: 'string', description: 'Optional.' },
        { name: 'captionKo', title: 'Caption (Korean)', type: 'string', description: 'Optional.' },
      ],
    }),
    defineField({
      name: 'additionalImages',
      title: 'Additional Images (optional)',
      description: 'Extra images available to reference/insert while writing the body. Not required.',
      type: 'array',
      group: 'content',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            { name: 'alt', title: 'Alt text', type: 'string' },
            { name: 'caption', title: 'Caption (English)', type: 'string' },
            { name: 'captionKo', title: 'Caption (Korean)', type: 'string' },
          ],
        },
      ],
    }),
    defineField({
      name: 'bodyEn',
      title: 'Article Body (English)',
      type: 'blockContent',
      group: 'content',
      description: 'Paste your finished article here. Paragraphs, headings, bold/italic, and lists carry over automatically.',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'bodyKo',
      title: 'Article Body (Korean)',
      type: 'blockContent',
      group: 'content',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{ type: 'author' }],
      group: 'advanced',
      description: 'Defaults to the site\u2019s default author (Site Settings). Only set this to override.',
    }),
    defineField({
      name: 'featured',
      title: 'Feature on Homepage',
      type: 'boolean',
      group: 'advanced',
      initialValue: false,
      description: 'Optional. If off, homepage placement is fully automatic (most recent).',
    }),
    defineField({
      name: 'excerptEn',
      title: 'Deck / Excerpt (English)',
      type: 'text',
      group: 'advanced',
      description: 'The italic subtitle shown under the headline. Leave blank to auto-generate from the body\u2019s opening sentence.',
    }),
    defineField({
      name: 'excerptKo',
      title: 'Deck / Excerpt (Korean)',
      type: 'text',
      group: 'advanced',
    }),
    defineField({
      name: 'seoTitle',
      title: 'SEO Title Override',
      type: 'string',
      group: 'advanced',
      description: 'Leave blank to use the English title.',
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO Description Override',
      type: 'text',
      group: 'advanced',
      description: 'Leave blank to auto-generate from the excerpt / opening text.',
    }),
    defineField({
      name: 'referencesEn',
      title: 'References (English)',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'advanced',
      description: 'Optional. One line per reference, e.g. "1. Schema.org — structured data vocabulary."',
    }),
    defineField({
      name: 'referencesKo',
      title: 'References (Korean)',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'advanced',
    }),
  ],
  preview: {
    select: { title: 'titleEn', media: 'featuredImage', date: 'publishedAt' },
    prepare({ title, media, date }) {
      return { title, subtitle: date ? new Date(date).toLocaleDateString() : undefined, media }
    },
  },
})

// NOT stored on this schema (computed at render time instead \u2014 see README \u00a74):
// - reading time            -> derive from bodyEn/bodyKo word count
// - table of contents       -> derive from h2-style blocks in bodyEn/bodyKo
// - related articles        -> GROQ: same category, exclude self, most recent, limit 2
// - prev/next article       -> GROQ: order by publishedAt, take neighbor
// - final SEO title/desc    -> seoTitle ?? titleEn / seoDescription ?? excerptEn ?? body[0]
