import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

/**
 * Apple touch icon. iOS requires PNG, so we render the same V mark
 * via ImageResponse instead of using the SVG directly.
 */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0A0A0A',
          color: '#00FF88',
          fontFamily: 'monospace',
          fontWeight: 800,
          fontSize: 140,
          letterSpacing: -8,
        }}
      >
        V
      </div>
    ),
    { ...size },
  )
}
