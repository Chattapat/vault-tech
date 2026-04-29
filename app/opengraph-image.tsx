import { ImageResponse } from 'next/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Vault-tech — AI equities, terminal-style.'

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#0A0A0A',
          color: '#EDEDED',
          fontFamily: 'monospace',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', fontSize: 24, color: '#6B6B6B' }}>
            $ vault-tech --boot
          </div>
          <div style={{ display: 'flex', fontSize: 96, fontWeight: 800 }}>
            <span style={{ color: '#00FF88' }}>vault-tech</span>
            <span style={{ color: '#6B6B6B' }}>_</span>
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 36,
              color: '#A3A3A3',
              maxWidth: 900,
            }}
          >
            AI equities, earnings, sectors — for people who think in tokens,
            GPUs, and EPS.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            fontSize: 24,
            color: '#6B6B6B',
          }}
        >
          <div style={{ display: 'flex' }}>
            vault-tech.com
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <span style={{ color: '#00FF88' }}>$NVDA</span>
            <span style={{ color: '#00E5FF' }}>$MSFT</span>
            <span style={{ color: '#FFB000' }}>$GOOGL</span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  )
}
