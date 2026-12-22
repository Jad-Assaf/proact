import { ImageResponse } from 'next/og';

/**
 * Social share image for ProGate pages: /progate/og?title=...
 * 1200x630, charcoal + orange brand, official logo from /public/progate.
 */
export const runtime = 'edge';

export async function GET(req) {
  const { searchParams, origin } = new URL(req.url);
  const title = (searchParams.get('title') || 'Integrated F&B Advisory, Development & Management').slice(0, 90);
  const logo = `${origin}/progate/progate-logo-light.svg`;
  const icon = `${origin}/progate/progate-icon.svg`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          padding: '64px 80px', background: 'linear-gradient(135deg, #231F20 0%, #2E292A 65%, #3B3435 100%)', color: '#ffffff',
          fontFamily: 'sans-serif', position: 'relative',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={icon} width={300} height={398} alt="" style={{ position: 'absolute', right: 70, top: 116, opacity: 0.16 }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={331} height={95} alt="ProGate" />
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 800 }}>
          <div style={{ fontSize: 22, color: '#F15A29', letterSpacing: 4, textTransform: 'uppercase', marginBottom: 18, fontWeight: 700 }}>F&amp;B Business Advisory, Development &amp; Management</div>
          <div style={{ fontSize: 62, fontWeight: 800, lineHeight: 1.08 }}>{title}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 24, color: 'rgba(255,255,255,0.7)' }}>
          <div style={{ width: 48, height: 6, background: '#F15A29', marginRight: 18, display: 'flex' }} />
          proact.om/progate · Muscat, Oman
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=604800, immutable' } }
  );
}
