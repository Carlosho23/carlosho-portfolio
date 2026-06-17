import { ImageResponse } from 'next/og'
import { readFileSync } from 'fs'
import { join } from 'path'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  const avatarData = readFileSync(join(process.cwd(), 'public/avatar.png'))
  const avatar = `data:image/png;base64,${avatarData.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          background: '#0d0d0d',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Top accent bar */}
        <div
          style={{
            height: 8,
            width: '100%',
            background: 'linear-gradient(135deg, #f97316, #fbbf24)',
            display: 'flex',
          }}
        />

        {/* Main content */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            padding: '0 80px',
            gap: 64,
          }}
        >
          {/* Avatar */}
          <img
            src={avatar}
            width={200}
            height={200}
            style={{
              borderRadius: '50%',
              border: '4px solid #f97316',
            }}
          />

          {/* Text content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                letterSpacing: 4,
                color: '#f97316',
                textTransform: 'uppercase',
                display: 'flex',
              }}
            >
              Portfólio
            </div>
            <div
              style={{
                fontSize: 68,
                fontWeight: 700,
                color: '#f1f0ee',
                lineHeight: 1.05,
                display: 'flex',
              }}
            >
              Carlos Henrique
            </div>
            <div
              style={{
                fontSize: 30,
                fontWeight: 600,
                background: 'linear-gradient(135deg, #f97316, #fbbf24)',
                backgroundClip: 'text',
                color: 'transparent',
                display: 'flex',
              }}
            >
              Full Stack Developer
            </div>
            <div
              style={{
                fontSize: 20,
                color: '#a8a29e',
                marginTop: 8,
                display: 'flex',
              }}
            >
              Java · Spring Boot · React · Next.js · Android
            </div>
          </div>
        </div>

        {/* Bottom accent bar */}
        <div
          style={{
            height: 4,
            width: '100%',
            background: 'linear-gradient(135deg, #f97316, #fbbf24)',
            display: 'flex',
          }}
        />
      </div>
    ),
    { ...size }
  )
}
