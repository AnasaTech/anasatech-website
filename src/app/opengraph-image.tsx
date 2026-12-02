import { ImageResponse } from 'next/og';
export const alt = 'Luxe AI — Every business you build, in one place';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 70,
        background: '#f3f4f6',
        color: '#111827',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', fontSize: 30, color: '#2563eb', fontWeight: 700 }}>
        ANASATECH · LUXE AI
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.15 }}>
          Every business you build.
        </div>
        <div style={{ fontSize: 68, color: '#2563eb', fontWeight: 700 }}>In one place.</div>
        <div style={{ fontSize: 28, marginTop: 28, color: '#4b5563' }}>
          Sales, stock and your team. Across companies and branches.
        </div>
      </div>
      <div style={{ fontSize: 24 }}>www.anasatech.com</div>
    </div>,
    size,
  );
}
