import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const alt = 'JAIN College, Hubli — Bachelor of Business Administration (BBA)';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

async function loadLocalBuffer(relativePath: string): Promise<Buffer | null> {
  try {
    return await readFile(path.join(process.cwd(), relativePath));
  } catch {
    return null;
  }
}

export default async function OpenGraphImage() {
  const [logoBuffer, barlowBold, barlowSemiBold] = await Promise.all([
    loadLocalBuffer('public/images/brand/favicon.png'),
    loadLocalBuffer(
      'node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-800-normal.woff',
    ),
    loadLocalBuffer(
      'node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-600-normal.woff',
    ),
  ]);

  const logoSrc = logoBuffer
    ? `data:image/png;base64,${logoBuffer.toString('base64')}`
    : null;

  const fonts: Array<{
    name: string;
    data: Buffer;
    style: 'normal';
    weight: 600 | 800;
  }> = [];

  if (barlowSemiBold) {
    fonts.push({
      name: 'Barlow Condensed',
      data: barlowSemiBold,
      style: 'normal',
      weight: 600,
    });
  }
  if (barlowBold) {
    fonts.push({
      name: 'Barlow Condensed',
      data: barlowBold,
      style: 'normal',
      weight: 800,
    });
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #07162B 0%, #0B1933 62%, #132D50 100%)',
          color: '#F8F7F3',
          padding: '54px 64px 52px',
          position: 'relative',
          borderTop: '8px solid #F7C347',
        }}
      >
        {/* Top Brand Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {logoSrc && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '68px',
                  height: '68px',
                  borderRadius: '999px',
                  background: '#0B1933',
                  border: '2px solid rgba(144, 180, 232, 0.35)',
                  padding: '6px',
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logoSrc}
                  alt="JGI"
                  width={54}
                  height={54}
                  style={{ objectFit: 'contain' }}
                />
              </div>
            )}
            <div
              style={{
                width: '2px',
                height: '52px',
                background: 'rgba(144, 180, 232, 0.35)',
              }}
            />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontFamily: 'Barlow Condensed, sans-serif',
                  fontSize: '34px',
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                  color: '#FFFFFF',
                  lineHeight: 1.05,
                }}
              >
                JAIN COLLEGE, HUBLI
              </span>
              <span
                style={{
                  fontSize: '19px',
                  color: '#90B4E8',
                  marginTop: '4px',
                  fontWeight: 500,
                }}
              >
                Centre for Management Studies
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid rgba(144, 180, 232, 0.35)',
              background: 'rgba(19, 45, 80, 0.72)',
              padding: '10px 18px',
              fontSize: '16px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#90B4E8',
              fontWeight: 700,
            }}
          >
            Vidyanagar Campus · Hubli
          </div>
        </div>

        {/* Main Editorial Headline */}
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: '14px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              marginBottom: '14px',
            }}
          >
            <div style={{ width: '44px', height: '3px', background: '#F7C347' }} />
            <span
              style={{
                fontSize: '20px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#90B4E8',
                fontWeight: 700,
              }}
            >
              Bachelor of Business Administration (BBA)
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontFamily: 'Barlow Condensed, sans-serif',
              fontSize: '108px',
              fontWeight: 800,
              lineHeight: 0.92,
              letterSpacing: '-0.01em',
              color: '#FFFFFF',
              textTransform: 'uppercase',
            }}
          >
            <span>THE BUSINESS</span>
            <div style={{ display: 'flex', alignItems: 'baseline' }}>
              <span>OF TOMORROW</span>
              <span style={{ color: '#2448C7' }}>.</span>
            </div>
          </div>

          <p
            style={{
              margin: '20px 0 0',
              fontSize: '23px',
              color: 'rgba(248, 247, 243, 0.86)',
              maxWidth: '920px',
              lineHeight: 1.4,
            }}
          >
            3-Year Full-Time BBA · Affiliated to Karnatak University, Dharwad · Integrated Value Enhancement Programmes
          </p>
        </div>

        {/* Footer Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(144, 180, 232, 0.22)',
            paddingTop: '22px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span
                style={{
                  fontFamily: 'Barlow Condensed, sans-serif',
                  fontSize: '32px',
                  fontWeight: 800,
                  color: '#F7C347',
                }}
              >
                03
              </span>
              <span style={{ fontSize: '17px', color: '#90B4E8', fontWeight: 600 }}>
                YEARS · 6 SEMESTERS
              </span>
            </div>
            <div
              style={{
                width: '1px',
                height: '22px',
                background: 'rgba(144, 180, 232, 0.3)',
              }}
            />
            <span style={{ fontSize: '17px', color: '#F8F7F3', fontWeight: 600 }}>
              Business Analytics · AI · Advanced Excel
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              background: '#F7C347',
              color: '#07162B',
              padding: '12px 24px',
              fontSize: '18px',
              fontWeight: 800,
              letterSpacing: '0.03em',
            }}
          >
            Explore BBA →
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      ...(fonts.length > 0 ? { fonts } : {}),
    },
  );
}
