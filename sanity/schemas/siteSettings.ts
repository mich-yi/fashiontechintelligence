import { defineField, defineType } from 'sanity'

// Singleton document — in sanity.config.ts, restrict creation to one instance
// (e.g. via the `documentTypeIsSingleton` pattern in the desk structure).
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({ name: 'siteTitle', title: 'Site Title (English)', type: 'string', initialValue: 'Fashion Tech Intelligence' }),
    defineField({ name: 'siteTitleKo', title: 'Site Title (Korean)', type: 'string' }),
    defineField({ name: 'tagline', title: 'Tagline (English)', type: 'string', initialValue: 'Where Fashion, AI & Data Meet' }),
    defineField({ name: 'taglineKo', title: 'Tagline (Korean)', type: 'string' }),
    defineField({
      name: 'defaultAuthor',
      title: 'Default Author',
      type: 'reference',
      to: [{ type: 'author' }],
      description: 'Auto-filled onto every new article unless overridden.',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'translationDisclaimer',
      title: 'Translation Disclaimer (English)',
      type: 'text',
      initialValue: 'This article was originally written in Korean. The English version is an AI translation and may contain errors.',
      description: 'Shown on every article\u2019s English version below the byline.',
    }),
    defineField({ name: 'translationDisclaimerKo', title: 'Translation Disclaimer (Korean)', type: 'text' }),
    defineField({
      name: 'aboutLead',
      title: 'About Page Lead Line (English)',
      type: 'string',
      description: 'The large opening line, e.g. "Fashion has been the passion of my life."',
    }),
    defineField({ name: 'aboutLeadKo', title: 'About Page Lead Line (Korean)', type: 'string' }),
    defineField({ name: 'aboutBody', title: 'About Page Body (English)', type: 'blockContent' }),
    defineField({ name: 'aboutBodyKo', title: 'About Page Body (Korean)', type: 'blockContent' }),
    defineField({ name: 'footerCopyright', title: 'Footer Copyright', type: 'string', initialValue: '\u00a9 2026 Fashion Tech Intelligence' }),
    defineField({ name: 'favicon', title: 'Favicon', type: 'image' }),
  ],
})
