import { defineArrayMember, defineType } from 'sanity'

// Shared rich-text schema for bodyEn / bodyKo on the Article type.
// Deliberately restricted so the Studio toolbar mirrors a plain document
// editor: headings, paragraphs, bold/italic, links, lists, images, and
// blockquotes (rendered by the frontend as the site's existing pull-quote
// style — no separate "pull quote" field needed).
export const blockContent = defineType({
  title: 'Article Body',
  name: 'blockContent',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Normal', value: 'normal' },
        { title: 'Section Heading', value: 'h2' },
        { title: 'Pull Quote', value: 'blockquote' },
      ],
      lists: [
        { title: 'Bulleted list', value: 'bullet' },
        { title: 'Numbered list', value: 'number' },
      ],
      marks: {
        decorators: [
          { title: 'Bold', value: 'strong' },
          { title: 'Italic', value: 'em' },
        ],
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'Link',
            fields: [
              {
                name: 'href',
                type: 'url',
                title: 'URL',
                validation: (Rule) =>
                  Rule.uri({ scheme: ['http', 'https', 'mailto'] }),
              },
            ],
          },
        ],
      },
    }),
    // Inline / block images — reproduces the <figure>+<figcaption> pattern
    // already used in the Voice-First article (ASR pipeline diagram).
    defineArrayMember({
      type: 'image',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alt text',
          description: 'Describe the image for screen readers and SEO.',
        },
        {
          name: 'caption',
          type: 'string',
          title: 'Caption (English)',
          description: 'Optional. Leave blank for no caption.',
        },
        {
          name: 'captionKo',
          type: 'string',
          title: 'Caption (Korean)',
          description: 'Optional. Leave blank for no caption.',
        },
      ],
    }),
    // Optional decorative divider the editor can insert between sections.
    // Never required — the design also renders section breaks automatically
    // around H2 headings without one.
    defineArrayMember({
      type: 'object',
      name: 'divider',
      title: 'Divider',
      fields: [{ name: 'style', type: 'string', hidden: true, initialValue: 'hairline' }],
      preview: { prepare: () => ({ title: '— divider —' }) },
    }),
  ],
})
