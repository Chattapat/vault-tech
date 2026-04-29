import { ImageResponse } from 'next/og'
import { getAllPostSlugs, getPostBySlug } from '@/lib/data/posts'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Vault-tech article cover'

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs()
  return slugs.map((slug) => ({ slug }))
}

const ACCENT = {
  bull: '#00FF88',
  bear: '#FF4444',
  amber: '#FFB000',
  cyan: '#00E5FF',
  magenta: '#FF3DCD',
} as const

export default async function OG({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return new ImageResponse(
      <div style={{ display: 'flex', background: '#0A0A0A' }}>not found</div>,
      { ...size },
    )
  }

  const accent = ACCENT[post.categories[0]?.accentToken ?? 'bull']
  const categoryName = post.categories[0]?.name ?? 'Vault-tech'

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#0A0A0A',
          color: '#EDEDED',
          fontFamily: 'monospace',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            fontSize: 22,
            color: '#A3A3A3',
          }}
        >
          <span style={{ color: accent, fontWeight: 700 }}>vault-tech</span>
          <span>/</span>
          <span style={{ textTransform: 'lowercase' }}>{categoryName}</span>
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.1,
            maxWidth: 1050,
          }}
        >
          {post.title}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            fontSize: 22,
            color: '#6B6B6B',
          }}
        >
          <div style={{ display: 'flex', gap: 16 }}>
            <span style={{ color: '#A3A3A3' }}>{post.author.name}</span>
            <span>·</span>
            <span>{new Date(post.publishedAt).toISOString().slice(0, 10)}</span>
            {post.readingTime && (
              <>
                <span>·</span>
                <span>{post.readingTime} min</span>
              </>
            )}
          </div>
          {post.tickers && post.tickers.length > 0 && (
            <div style={{ display: 'flex', gap: 12 }}>
              {post.tickers.slice(0, 3).map((t) => (
                <span key={t.symbol} style={{ color: accent }}>
                  ${t.symbol}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    ),
    { ...size },
  )
}
