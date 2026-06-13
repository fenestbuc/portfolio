import { ImageResponse } from '@vercel/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const title = searchParams.get('title') || 'Vaibhav Sharma | Founder & CEO';
    const subtitle = searchParams.get('subtitle') || 'Building NavDhan @ Kubar Labs';

    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#030303',
            backgroundImage: 'radial-gradient(circle at 50% 50%, #111 0%, #030303 100%)',
            color: 'white',
            fontFamily: 'sans-serif',
            padding: '40px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              letterSpacing: '-0.05em',
              marginBottom: 24,
              background: 'linear-gradient(to bottom right, #ffffff 0%, #a3a3a3 100%)',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 32, color: '#888888', letterSpacing: '-0.02em' }}>
            {subtitle}
          </div>
          
          <div style={{ position: 'absolute', bottom: 40, fontSize: 24, color: '#444', fontFamily: 'monospace' }}>
            yash@hermes:~$ ./execute_vision.sh
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    );
  } catch (e: any) {
    return new Response('Failed to generate image', { status: 500 });
  }
}