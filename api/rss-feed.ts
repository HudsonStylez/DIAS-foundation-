import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  getAllowlistedRssItems,
  ALLOWLISTED_RSS_FEEDS,
  type SanitizedRssItem,
  type RssSourceInfo,
  verifyApprovedStudentOrAdmin,
} from './shared.ts';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  const authHeader = req.headers.authorization || '';
  const gate = await verifyApprovedStudentOrAdmin(authHeader);
  if (!gate.ok) {
    res.status(gate.status).json({ error: gate.message });
    return;
  }

  const sourceParam =
    typeof req.query.source === 'string' ? req.query.source.trim().toLowerCase() : 'all';
  const topicParam =
    typeof req.query.topic === 'string' ? req.query.topic.trim() : 'ALL';

  try {
    const data = await getAllowlistedRssItems();
    const filtered = data.items.filter((item: SanitizedRssItem) => {
      const sourceMatch = sourceParam === 'all' || item.sourceId === sourceParam;
      const topicMatch =
        topicParam === 'ALL' || item.topic.toLowerCase() === topicParam.toLowerCase();
      return sourceMatch && topicMatch;
    });

    const sources: RssSourceInfo[] = ALLOWLISTED_RSS_FEEDS.map(
      ({ id, name, topic }) => ({ id, name, topic })
    );

    res.status(200).json({
      items: filtered,
      sources,
      fromFallback: data.fromFallback,
      fetchedAt: data.fetchedAt,
    });
  } catch (err) {
    res.status(500).json({
      error: 'Unable to fetch RSS feed',
      message: err instanceof Error ? err.message : String(err),
    });
  }
}