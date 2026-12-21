import { ImageResponse } from 'next/og';

export const alt = 'Adewale Peter Tomiwa — Full-Stack Product Engineer';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#060608',
          color: '#F5F5F2',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        {/* Top Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', fontSize: 34, fontWeight: 900, letterSpacing: '-0.05em' }}>
            <span>AP</span>
            <span style={{ color: '#FF4D1C' }}>.</span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              border: '1px solid rgba(255,255,255,0.18)',
              borderRadius: 999,
              padding: '10px 22px',
              fontSize: 18,
              color: 'rgba(245,245,242,0.85)',
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                background: '#FF4D1C',
              }}
            />
            <span>Ibadan · Remote Worldwide</span>
          </div>
        </div>

        {/* Center Monumental Identity */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#FF4D1C',
            }}
          >
            Full-Stack Product Engineer
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 92,
              fontWeight: 900,
              lineHeight: 0.94,
              letterSpacing: '-0.04em',
            }}
          >
            <span>ADEWALE&nbsp;</span>
            <span style={{ color: 'rgba(245,245,242,0.45)' }}>PETER</span>
            <span style={{ color: '#FF4D1C' }}>.</span>
          </div>
          <div
            style={{
              fontSize: 28,
              color: 'rgba(245,245,242,0.72)',
              maxWidth: 880,
              lineHeight: 1.35,
            }}
          >
            Designing and engineering digital products, SaaS platforms, commerce systems, and interactive web experiences.
          </div>
        </div>

        {/* Bottom Accent Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255,255,255,0.14)',
            paddingTop: 24,
            fontSize: 18,
            color: 'rgba(245,245,242,0.55)',
          }}
        >
          <span>Next.js · TypeScript · PostgreSQL · React · Systems Architecture</span>
          <span style={{ color: '#FF4D1C', fontWeight: 700 }}>peteradewale.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
