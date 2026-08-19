// Node script — run with `npm run seed`. Uses the WRITE token from a local
// .env.local (never bundled into the app; see README "Environment variables").
import { config as loadEnv } from 'dotenv'
import { createClient } from '@sanity/client'
import { readFileSync, existsSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
loadEnv({ path: join(__dirname, '..', '.env.local') })
const IMG_DIR = join(__dirname, 'images')

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const token = process.env.SANITY_API_WRITE_TOKEN

if (!projectId || !token) {
  console.error(
    '\nMissing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN in .env.local.\n' +
      'See README "Environment variables" for how to get these.\n'
  )
  process.exit(1)
}

const client = createClient({ projectId, dataset, apiVersion: '2025-01-01', token, useCdn: false })

const pBlock = (key, text) => ({
  _type: 'block',
  _key: key,
  style: 'normal',
  markDefs: [],
  children: [{ _type: 'span', _key: key + 's', text, marks: [] }],
})
const h2Block = (key, text) => ({
  _type: 'block',
  _key: key,
  style: 'h2',
  markDefs: [],
  children: [{ _type: 'span', _key: key + 's', text, marks: [] }],
})
const quoteBlock = (key, text) => ({
  _type: 'block',
  _key: key,
  style: 'blockquote',
  markDefs: [],
  children: [{ _type: 'span', _key: key + 's', text, marks: [] }],
})

const missingImages = new Set()

async function uploadImage(filename) {
  if (!filename) return null
  const path = join(IMG_DIR, filename)
  if (!existsSync(path)) {
    missingImages.add(filename)
    return null
  }
  const asset = await client.assets.upload('image', readFileSync(path), { filename })
  return { _type: 'image', asset: { _type: 'reference', _ref: asset._id } }
}

/** Rewrite Portable Text image blocks (marked with _seedImageFile) into real asset refs. */
async function resolveBody(blocks) {
  const out = []
  for (const b of blocks ?? []) {
    if (b._type === 'image' && b._seedImageFile) {
      const img = await uploadImage(b._seedImageFile)
      if (img) {
        const { _seedImageFile, ...rest } = b
        out.push({ ...rest, ...img })
      }
      // silently drop the block if the source image wasn't in seed/images
    } else {
      out.push(b)
    }
  }
  return out
}

async function run() {
  console.log(`Seeding project ${projectId} / dataset ${dataset}\n`)

  // 1. Categories
  const CATS = [
    { title: 'AI & Future', titleKo: 'AI & 미래', slug: 'ai-future', order: 1 },
    { title: 'Luxury & Brand Strategy', titleKo: '럭셔리 & 브랜드 전략', slug: 'luxury-brand-strategy', order: 2 },
    { title: 'Sustainability & Regulation', titleKo: '지속가능성 & 규제', slug: 'sustainability-regulation', order: 3 },
    { title: 'Big Data & ML', titleKo: '빅데이터 & ML', slug: 'big-data-ml', order: 4 },
    { title: 'Cloud Service', titleKo: '클라우드 서비스', slug: 'cloud-service', order: 5 },
  ]
  const catIds = {}
  for (const c of CATS) {
    const id = `category-${c.slug}`
    await client.createOrReplace({
      _id: id,
      _type: 'category',
      title: c.title,
      titleKo: c.titleKo,
      slug: { _type: 'slug', current: c.slug },
      order: c.order,
    })
    catIds[c.title] = id
    console.log(`  category: ${c.title}`)
  }

  // 2. Author
  const avatar = await uploadImage('headshot.jpeg')
  const authorId = 'author-kim-eun-hie'
  await client.createOrReplace({
    _id: authorId,
    _type: 'author',
    name: 'Kim Eun-hie',
    nameKo: '김은희',
    role: 'Fashion & IT Consultant, Oracle Korea',
    roleKo: '오라클코리아 패션 & IT 컨설턴트',
    ...(avatar ? { avatar } : {}),
  })
  console.log(`  author: Kim Eun-hie`)

  // 3. Site settings (singleton)
  const aboutBody = [
    h2Block('about-h1', 'THE BEGINNING'),
    pBlock('about-p1', "Growing up watching my father build an apparel manufacturing business, I witnessed Korea's fashion industry evolve from OEM manufacturing to global sourcing, supply chain innovation, and today's technology-driven ecosystem."),
    pBlock('about-p2', 'That was where my own journey began. It inspired me to dedicate my career to the future of fashion.'),
    h2Block('about-h2', 'FROM NEW YORK TO MIT'),
    pBlock('about-p3', 'Over the years, that journey has taken me from fashion journalism in New York to MIT, where I earned a Master of Engineering in Logistics & Supply Chain Management, and later into product development, supply chain management, artificial intelligence, and enterprise transformation.'),
    quoteBlock('about-q1', 'Through every stage of my career, I have come to believe that the future of fashion will be shaped by people who understand both creativity and technology.'),
    h2Block('about-h3', 'WHY FASHION TECH INTELLIGENCE EXISTS'),
    pBlock('about-p4', 'I created Fashion Tech Intelligence to share what I continue to learn. My goal is to make topics such as Artificial Intelligence, Digital Product Passport (DPP), digital product development, enterprise data, and intelligent supply chains easier to understand and more relevant to the fashion industry.'),
    h2Block('about-h4', 'A CONTINUING CONVERSATION'),
    pBlock('about-p5', "I don't claim to have all the answers. I simply hope that the ideas, research, and experiences shared here will help fashion professionals navigate change with greater confidence and discover new opportunities for innovation."),
    quoteBlock('about-q2', 'If this blog helps even one person better understand the future of fashion, it will have achieved its purpose.'),
  ]
  // The original design's Korean About page is a single short paragraph (not a
  // section-by-section mirror of the English) — preserved exactly as written.
  const aboutBodyKo = [
    pBlock(
      'about-ko-p1',
      '김은희는 오라클코리아의 패션 & IT 컨설턴트로, 패션과 인공지능, 엔터프라이즈 데이터 시스템이 만나는 지점에서 글을 씁니다. AI, 클라우드 인프라, 데이터 플랫폼이 패션 산업 전반의 디자인, 공급망, 브랜드 전략을 어떻게 바꾸어 놓고 있는지를 중심으로 다룹니다.'
    ),
  ]

  await client.createOrReplace({
    _id: 'siteSettings',
    _type: 'siteSettings',
    siteTitle: 'Fashion Tech Intelligence',
    tagline: 'Where Fashion, AI & Data Meet',
    taglineKo: '패션, AI, 데이터가 만나는 곳',
    defaultAuthor: { _type: 'reference', _ref: authorId },
    translationDisclaimer:
      'All articles on this site were originally written in Korean. English versions are AI translations and may contain errors.',
    translationDisclaimerKo: '이 사이트의 모든 기사는 원래 한국어로 작성되었습니다. 영어 버전은 AI 번역본이며 오류가 있을 수 있습니다.',
    aboutLead: 'Fashion has been the passion of my life.',
    aboutLeadKo: '패션은 제 삶의 열정이었습니다.',
    aboutBody,
    aboutBodyKo,
    footerCopyright: '© 2026 Fashion Tech Intelligence',
  })
  console.log(`  site settings\n`)

  // 4. Articles
  const articles = JSON.parse(readFileSync(join(__dirname, 'articles.seed.json'), 'utf-8'))
  for (const a of articles) {
    const featuredImage = await uploadImage(a.featuredImage)
    const bodyEn = await resolveBody(a.bodyEn)
    const bodyKo = await resolveBody(a.bodyKo)

    await client.createOrReplace({
      _id: `article-${a.slug}`,
      _type: 'article',
      titleEn: a.titleEn,
      titleKo: a.titleKo,
      slug: { _type: 'slug', current: a.slug },
      category: { _type: 'reference', _ref: catIds[a.category] },
      publishedAt: new Date(a.publishedAt).toISOString(),
      ...(featuredImage
        ? { featuredImage: { ...featuredImage, alt: a.titleEn, caption: a.heroCaptionEn, captionKo: a.heroCaptionKo } }
        : {}),
      excerptEn: a.excerptEn,
      excerptKo: a.excerptKo,
      bodyEn,
      bodyKo,
      ...(a.referencesEn ? { referencesEn: a.referencesEn } : {}),
      ...(a.referencesKo ? { referencesKo: a.referencesKo } : {}),
      featured: a.slug === 'in-the-ai-era-is-your-brand-part-of-the-answer',
    })
    console.log(`  article: ${a.titleEn}`)
  }

  console.log(`\nDone — ${articles.length} articles, ${CATS.length} categories seeded.`)
  if (missingImages.size) {
    console.log(
      `\n⚠ ${missingImages.size} image file(s) were referenced but not found in seed/images/, so those\n` +
        `  fields were left empty. Upload them yourself in the Studio, or drop the files into\n` +
        `  seed/images/ (matching these exact names) and re-run:\n` +
        [...missingImages].map((f) => `    - ${f}`).join('\n') +
        '\n'
    )
  }
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
