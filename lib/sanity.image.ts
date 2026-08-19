import imageUrlBuilder from '@sanity/image-url'
import { client } from './sanity.client'
import type { SanityImageRef } from './sanity.queries'

const builder = client ? imageUrlBuilder(client) : null

/** Responsive Sanity CDN URL for an image ref; null when unconfigured/missing. */
export function urlFor(img: SanityImageRef | undefined, width: number): string | null {
  if (!img?.asset || !builder) return null
  return builder.image(img as never).width(width).auto('format').fit('max').url()
}
