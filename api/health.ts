import type { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(_req: VercelRequest, res: VercelResponse) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.status(200).json({
    ok: true,
    service: 'dias-foundation-portal',
    timestamp: new Date().toISOString(),
  });
}