import { ImageResponse } from 'next/og';

export const alt = 'Link2WhatsApp: free WhatsApp link generator and tools';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 90px',
          background: 'linear-gradient(135deg, #054C44 0%, #075E54 55%, #128C7E 100%)',
          color: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', fontSize: 40, fontWeight: 600 }}>
          Link<span style={{ color: '#25D366' }}>2</span>WhatsApp
        </div>
        <div style={{ display: 'flex', marginTop: 36, fontSize: 84, fontWeight: 700, lineHeight: 1.1 }}>
          Free WhatsApp link generator
        </div>
        <div style={{ display: 'flex', marginTop: 36, fontSize: 36, color: '#DCF8C6' }}>
          Links, QR codes, chat widgets and click tracking
        </div>
      </div>
    ),
    size
  );
}
