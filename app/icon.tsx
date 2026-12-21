import { ImageResponse } from 'next/og';

export const size = {
  width: 64,
  height: 64,
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#060608',
          borderRadius: 16,
          color: '#F5F5F2',
          fontSize: 30,
          fontWeight: 900,
          letterSpacing: '-0.06em',
          fontFamily: 'sans-serif',
        }}
      >
        <span>AP</span>
        <span style={{ color: '#FF4D1C' }}>.</span>
      </div>
    ),
    { ...size }
  );
}
