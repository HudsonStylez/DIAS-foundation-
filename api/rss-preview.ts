import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  getAllowlistedRssItems,
  type SanitizedRssItem,
} from './shared.ts';

export default async function handler(
  _req: VercelRequest,
  res: VercelResponse
) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  try {
    const data = await getAllowlistedRssItems();
    const items = data.items.slice(0, 3) as SanitizedRssItem[];
    res.status(200).json({
      items,
      fromFallback: data.fromFallback,
      fetchedAt: data.fetchedAt,
    });
  } catch (err) {
    res.status(500).json({
      error: 'Unable to fetch RSS preview',
      message: err instanceof Error ? err.message : String(err),
    });
  }
}