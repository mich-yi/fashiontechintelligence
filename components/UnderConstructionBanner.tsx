import { pick, type Lang } from '@/lib/i18n'

/**
 * Temporary "under construction" notice, shown on every page while the site
 * is being finished. Remove the single <UnderConstructionBanner /> usage in
 * app/[lang]/layout.tsx once ready to launch — nothing else depends on this.
 */
export default function UnderConstructionBanner({ lang }: { lang: Lang }) {
  return (
    <div
      style={{
        background: 'oklch(20% 0.01 90)',
        borderBottom: '1px solid oklch(30% 0.01 90)',
        color: 'oklch(80% 0.01 90)',
        fontSize: 12,
        letterSpacing: '0.04em',
        textAlign: 'center',
        padding: '10px 16px',
      }}
    >
      {pick(
        lang,
        'This site is currently under construction.',
        '이 사이트는 현재 준비 중입니다.'
      )}
    </div>
  )
}
