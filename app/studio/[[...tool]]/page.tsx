'use client'

import { NextStudio } from 'next-sanity/studio'
import config from '@/sanity/sanity.config'

export const dynamic = 'force-static'

/** Mounts the embedded Sanity Studio at /studio (and every sub-path it needs). */
export default function StudioPage() {
  return <NextStudio config={config} />
}
