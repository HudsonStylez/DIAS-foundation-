import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  verifyApprovedStudentOrAdmin,
  PHONE_ROOTLESS_BOUNDARIES,
  STUDENT_KNOWLEDGE_ENTRIES,
  STUDENT_NEWS_BULLETINS,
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

  res.status(200).json({
    knowledgeEntries: STUDENT_KNOWLEDGE_ENTRIES,
    newsBulletins: STUDENT_NEWS_BULLETINS,
    phoneBoundaries: PHONE_ROOTLESS_BOUNDARIES,
  });
}