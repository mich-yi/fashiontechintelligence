'use client'

import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemas'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || ''
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

/**
 * Embedded Studio config. Uses only the public project id/dataset — the
 * Studio itself authenticates the editor via Sanity's own login (a session
 * cookie / OAuth flow), never a bundled write token. See "Keeping
 * credentials secure" in the README for why this is safe to ship client-side.
 */
export default defineConfig({
  name: 'fashion-tech-intelligence',
  title: 'Fashion Tech Intelligence',
  projectId,
  dataset,
  basePath: '/studio',
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Site Settings')
              .id('siteSettings')
              .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
            S.divider(),
            S.documentTypeListItem('article').title('Articles'),
            S.documentTypeListItem('category').title('Categories'),
            S.documentTypeListItem('author').title('Authors'),
          ]),
    }),
    visionTool(),
  ],
})
