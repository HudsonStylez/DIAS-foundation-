import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { Request, Response } from 'express';
import {
  PHONE_ROOTLESS_BOUNDARIES,
  STUDENT_KNOWLEDGE_ENTRIES,
  STUDENT_NEWS_BULLETINS,
} from './server/studentLibraryData.ts';
import type { RssSourceInfo, SanitizedRssItem } from './src/types/programme.ts';

interface FirebaseAppletConfig {
  projectId: string;
  firestoreDatabaseId: string;
}

function loadFirebaseConfig(): FirebaseAppletConfig {
  const cfgPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
  const raw = fs.readFileSync(cfgPath, 'utf-8');
  const parsed = JSON.parse(raw) as Partial<FirebaseAppletConfig>;
  if (!parsed.projectId || !parsed.firestoreDatabaseId) {
    throw new Error('Missing projectId or firestoreDatabaseId in firebase-applet-config.json');
  }
  return {
    projectId: parsed.projectId,
    firestoreDatabaseId: parsed.firestoreDatabaseId,
  };
}

const FIREBASE_CONFIG = loadFirebaseConfig();

const AUTHORIZED_ADMIN_EMAILS = new Set([
  'theodouglasjr@gmail.com',
  'jadaistudios.offcll@gmail.com',
]);

// Hardcoded HTTPS RSS Allowlist — never accepts arbitrary URLs from client input
const ALLOWLISTED_RSS_FEEDS: Array<RssSourceInfo & { url: string }> = [
  {
    id: 'cisa',
    name: 'CISA Advisories',
    topic: 'Advisories & Vulnerabilities',
    url: 'https://www.cisa.gov/cybersecurity-advisories/all.xml',
  },
  {
    id: 'cisa-alerts',
    name: 'CISA Alerts',
    topic: 'Advisories & Vulnerabilities',
    url: 'https://www.cisa.gov/cybersecurity-advisories/alerts.xml',
  },
  {
    id: 'ncsc',
    name: 'NCSC UK Guidance',
    topic: 'Defensive Guidance',
    url: 'https://www.ncsc.gov.uk/api/1/services/v1/all-rss-feed.xml',
  },
  {
    id: 'sans-isc',
    name: 'SANS ISC Diary',
    topic: 'Threat Analysis',
    url: 'https://isc.sans.edu/rssfeed_full.xml',
  },
  {
    id: 'bleeping',
    name: 'BleepingComputer Security',
    topic: 'Incident & Threat News',
    url: 'https://www.bleepingcomputer.com/feed/',
  },
  {
    id: 'thn',
    name: 'The Hacker News',
    topic: 'Security News',
    url: 'https://feeds.feedburner.com/TheHackersNews',
  },
  {
    id: 'cisco',
    name: 'Cisco Security Advisories',
    topic: 'Network Security',
    url: 'https://sec.cloudapps.cisco.com/security/center/psirtrss20/CiscoSecurityAdvisory.xml',
  },
  {
    id: 'ubuntu',
    name: 'Ubuntu Security Notices',
    topic: 'OS Security',
    url: 'https://ubuntu.com/security/notices/rss.xml',
  },
  {
    id: 'msft',
    name: 'Microsoft Security Updates',
    topic: 'OS Security',
    url: 'https://api.msrc.microsoft.com/update-guide/rss',
  },
];

const CURATED_FALLBACK_RSS_ITEMS: SanitizedRssItem[] = [
  {
    id: 'fb-cisa-kev',
    title: 'CISA Known Exploited Vulnerabilities Catalogue Reference',
    summary:
      'Review actively exploited CVEs and defensive remediation priorities published by CISA for network and host administrators.',
    link: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog',
    sourceId: 'cisa',
    sourceName: 'CISA Advisories',
    topic: 'Advisories & Vulnerabilities',
    publishedAt: 'Reference Advisory',
  },
  {
    id: 'fb-ncsc-logging',
    title: 'NCSC Guidance: Logging & Defensive Security Monitoring',
    summary:
      'Practical principles for collecting DNS, authentication, and boundary telemetry aligned with foundational CS104 SOC triage.',
    link: 'https://www.ncsc.gov.uk/collection/logging-made-simple',
    sourceId: 'ncsc',
    sourceName: 'NCSC UK Guidance',
    topic: 'Defensive Guidance',
    publishedAt: 'Reference Guidance',
  },
  {
    id: 'fb-sans-isc',
    title: 'SANS Internet Storm Center Daily Handler Observations',
    summary:
      'Community incident notes analysing observed port activity, malformed HTTP probes, and defensive packet signatures.',
    link: 'https://isc.sans.edu/',
    sourceId: 'sans-isc',
    sourceName: 'SANS ISC Diary',
    topic: 'Threat Analysis',
    publishedAt: 'Reference Briefing',
  },
  {
    id: 'fb-cisa-advisories',
    title: 'CISA Cybersecurity Alerts & Best-Practice Bulletins',
    summary:
      'Public security bulletins covering ransomware mitigation, software supply-chain hygiene, and boundary hardening.',
    link: 'https://www.cisa.gov/news-events/cybersecurity-advisories',
    sourceId: 'cisa',
    sourceName: 'CISA Advisories',
    topic: 'Advisories & Vulnerabilities',
    publishedAt: 'Reference Advisory',
  },
  {
    id: 'fb-ncsc-cyber-aware',
    title: 'NCSC Foundational Security Controls & Least Privilege Review',
    summary:
      'Essential defensive hygiene checks for separating administrative accounts, verifying MFA, and isolating test hosts.',
    link: 'https://www.ncsc.gov.uk/guidance/securing-your-devices',
    sourceId: 'ncsc',
    sourceName: 'NCSC UK Guidance',
    topic: 'Defensive Guidance',
    publishedAt: 'Reference Guidance',
  },
];

// Google SecureToken x509 certificate cache
interface CertCache {
  certs: Record<string, string>;
  expiresAt: number;
}

let certCache: CertCache = { certs: {}, expiresAt: 0 };

async function fetchGooglePublicCerts(forceRefresh = false): Promise<Record<string, string>> {
  const now = Date.now();
  if (!forceRefresh && certCache.expiresAt > now && Object.keys(certCache.certs).length > 0) {
    return certCache.certs;
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const resp = await fetch(
      'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com',
      { signal: controller.signal }
    );
    if (!resp.ok) {
      throw new Error(`Failed to fetch Google x509 certs: HTTP ${resp.status}`);
    }
    const cacheHeader = resp.headers.get('cache-control') || '';
    const maxAgeMatch = cacheHeader.match(/max-age=(\d+)/i);
    const maxAgeSec = maxAgeMatch ? Number(maxAgeMatch[1]) : 3600;
    const certs = (await resp.json()) as Record<string, string>;
    certCache = {
      certs,
      expiresAt: now + Math.max(60, maxAgeSec) * 1000,
    };
    return certs;
  } finally {
    clearTimeout(timeout);
  }
}

function decodeBase64UrlJson<T>(segment: string): T {
  const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
  const jsonStr = Buffer.from(padded, 'base64').toString('utf-8');
  return JSON.parse(jsonStr) as T;
}

interface VerifiedFirebaseUser {
  uid: string;
  email: string;
  token: string;
}

async function verifyFirebaseBearerToken(token: string): Promise<VerifiedFirebaseUser> {
  const parts = token.split('.');
  if (parts.length !== 3) {
    throw new Error('Malformed bearer token');
  }
  const [headerB64, payloadB64, signatureB64] = parts;
  const header = decodeBase64UrlJson<{ alg?: string; kid?: string }>(headerB64);
  if (header.alg !== 'RS256' || !header.kid) {
    throw new Error('Invalid token algorithm or key ID');
  }

  let certs = await fetchGooglePublicCerts(false);
  let certPem = certs[header.kid];
  if (!certPem) {
    certs = await fetchGooglePublicCerts(true);
    certPem = certs[header.kid];
  }
  if (!certPem) {
    throw new Error('Unknown signing certificate');
  }

  const signatureBytes = Buffer.from(
    signatureB64.replace(/-/g, '+').replace(/_/g, '/') +
      '='.repeat((4 - (signatureB64.length % 4)) % 4),
    'base64'
  );
  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();
  if (!verifier.verify(certPem, signatureBytes)) {
    throw new Error('Invalid token signature');
  }

  const payload = decodeBase64UrlJson<{
    aud?: string;
    iss?: string;
    sub?: string;
    exp?: number;
    iat?: number;
    email?: string;
    email_verified?: boolean;
  }>(payloadB64);

  const nowSec = Math.floor(Date.now() / 1000);
  const expectedIss = `https://securetoken.google.com/${FIREBASE_CONFIG.projectId}`;
  if (payload.aud !== FIREBASE_CONFIG.projectId || payload.iss !== expectedIss) {
    throw new Error('Token audience or issuer mismatch');
  }
  if (typeof payload.exp !== 'number' || payload.exp <= nowSec) {
    throw new Error('Token expired');
  }
  if (typeof payload.iat !== 'number' || payload.iat > nowSec + 300) {
    throw new Error('Token issued in the future');
  }
  if (!payload.sub || typeof payload.sub !== 'string' || payload.sub.length > 128) {
    throw new Error('Invalid subject');
  }
  if (!payload.email || payload.email_verified !== true) {
    throw new Error('Verified Google email required');
  }

  return {
    uid: payload.sub,
    email: payload.email.trim().toLowerCase(),
    token,
  };
}

type StudentGateResult =
  | { ok: true; uid: string; email: string; isAdmin: boolean }
  | { ok: false; status: number; message: string };

async function verifyApprovedStudentOrAdmin(req: Request): Promise<StudentGateResult> {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return { ok: false, status: 401, message: 'Verified Google Sign-In required.' };
  }
  const token = authHeader.slice(7).trim();
  if (!token) {
    return { ok: false, status: 401, message: 'Missing bearer token.' };
  }

  let verified: VerifiedFirebaseUser;
  try {
    verified = await verifyFirebaseBearerToken(token);
  } catch {
    return { ok: false, status: 401, message: 'Invalid or expired session token.' };
  }

  if (AUTHORIZED_ADMIN_EMAILS.has(verified.email)) {
    return { ok: true, uid: verified.uid, email: verified.email, isAdmin: true };
  }

  // Check if caller exists in admins/{uid} collection
  const adminDocUrl =
    `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(FIREBASE_CONFIG.projectId)}` +
    `/databases/${encodeURIComponent(FIREBASE_CONFIG.firestoreDatabaseId)}` +
    `/documents/admins/${encodeURIComponent(verified.uid)}`;

  try {
    const adminCheckCtrl = new AbortController();
    const adminTimeout = setTimeout(() => adminCheckCtrl.abort(), 3500);
    try {
      const adminResp = await fetch(adminDocUrl, {
        headers: { Authorization: `Bearer ${verified.token}` },
        signal: adminCheckCtrl.signal,
      });
      if (adminResp.ok) {
        return { ok: true, uid: verified.uid, email: verified.email, isAdmin: true };
      }
    } finally {
      clearTimeout(adminTimeout);
    }
  } catch {
    // Fall through to learner_profiles verification
  }

  // Query caller's own learner_profile document in Firestore using their Bearer token
  const docUrl =
    `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(FIREBASE_CONFIG.projectId)}` +
    `/databases/${encodeURIComponent(FIREBASE_CONFIG.firestoreDatabaseId)}` +
    `/documents/learner_profiles/${encodeURIComponent(verified.uid)}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const resp = await fetch(docUrl, {
      headers: { Authorization: `Bearer ${verified.token}` },
      signal: controller.signal,
    });
    if (!resp.ok) {
      return {
        ok: false,
        status: 403,
        message: 'Student enrolment profile not found or still pending approval.',
      };
    }
    const docJson = (await resp.json()) as {
      fields?: {
        approved?: { booleanValue?: boolean };
        paymentConfirmed?: { booleanValue?: boolean };
      };
    };
    const isApproved = docJson.fields?.approved?.booleanValue === true;
    const isPaid = docJson.fields?.paymentConfirmed?.booleanValue === true;
    if (!isApproved || !isPaid) {
      return {
        ok: false,
        status: 403,
        message:
          'Student resources remain locked until enrolment review and payment confirmation are complete.',
      };
    }
    return { ok: true, uid: verified.uid, email: verified.email, isAdmin: false };
  } catch {
    return {
      ok: false,
      status: 403,
      message: 'Unable to confirm enrolment approval status right now.',
    };
  } finally {
    clearTimeout(timeout);
  }
}

// Sanitized XML/RSS Parser (never passes raw HTML back to clients)
function decodeBasicEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_m, dec: string) => {
      const code = Number(dec);
      return Number.isFinite(code) && code >= 32 && code <= 126
        ? String.fromCharCode(code)
        : ' ';
    });
}

function stripTagsAndClean(input: string, maxLen: number): string {
  const decoded = decodeBasicEntities(input);
  const noTags = decoded.replace(/<[^>]*>/g, ' ');
  return noTags.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function extractTagValue(block: string, tagName: string): string {
  const regex = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const match = block.match(regex);
  return match ? match[1] : '';
}

function extractAtomLink(block: string): string {
  const hrefMatch = block.match(/<link[^>]+href=["'](https:\/\/[^"']+)["'][^>]*>/i);
  if (hrefMatch) return hrefMatch[1];
  return stripTagsAndClean(extractTagValue(block, 'link'), 400);
}

function parseXmlFeed(
  xml: string,
  source: RssSourceInfo & { url: string }
): SanitizedRssItem[] {
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  const entryMatches = xml.match(/<entry\b[\s\S]*?<\/entry>/gi) || [];
  const blocks = itemMatches.length > 0 ? itemMatches : entryMatches;

  const parsed: SanitizedRssItem[] = [];
  for (let i = 0; i < Math.min(blocks.length, 8); i++) {
    const block = blocks[i];
    const title = stripTagsAndClean(extractTagValue(block, 'title'), 180);
    const rawDesc =
      extractTagValue(block, 'description') || extractTagValue(block, 'summary');
    const summary = stripTagsAndClean(rawDesc, 280);
    const rawLink =
      itemMatches.length > 0
        ? stripTagsAndClean(extractTagValue(block, 'link'), 400)
        : extractAtomLink(block);
    const rawDate =
      extractTagValue(block, 'pubDate') ||
      extractTagValue(block, 'updated') ||
      extractTagValue(block, 'published');
    const publishedAt = stripTagsAndClean(rawDate, 64) || 'Recent';

    if (!title || !rawLink.startsWith('https://')) {
      continue;
    }

    parsed.push({
      id: `${source.id}-${i}-${Buffer.from(title).toString('base64url').slice(0, 10)}`,
      title,
      summary: summary || `Verified headline from ${source.name}.`,
      link: rawLink,
      sourceId: source.id,
      sourceName: source.name,
      topic: source.topic,
      publishedAt,
    });
  }
  return parsed;
}

interface RssFeedCache {
  items: SanitizedRssItem[];
  fromFallback: boolean;
  fetchedAt: string;
  expiresAt: number;
}

let rssCache: RssFeedCache | null = null;
const RSS_CACHE_TTL_MS = 10 * 60 * 1000;

async function getAllowlistedRssItems(): Promise<RssFeedCache> {
  const now = Date.now();
  if (rssCache && rssCache.expiresAt > now) {
    return rssCache;
  }

  const results = await Promise.allSettled(
    ALLOWLISTED_RSS_FEEDS.map(async (source) => {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4500);
      try {
        const resp = await fetch(source.url, {
          headers: {
            Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml',
            'User-Agent': 'DIAS-Foundation-RSS-Reader/1.0',
          },
          signal: controller.signal,
        });
        if (!resp.ok) {
          throw new Error(`HTTP ${resp.status}`);
        }
        const xml = await resp.text();
        return parseXmlFeed(xml, source);
      } finally {
        clearTimeout(timeout);
      }
    })
  );

  const liveItems: SanitizedRssItem[] = [];
  for (const res of results) {
    if (res.status === 'fulfilled' && res.value.length > 0) {
      liveItems.push(...res.value);
    }
  }

  const fetchedAt = new Date().toISOString();
  if (liveItems.length === 0) {
    rssCache = {
      items: CURATED_FALLBACK_RSS_ITEMS,
      fromFallback: true,
      fetchedAt,
      expiresAt: now + 2 * 60 * 1000,
    };
    return rssCache;
  }

  rssCache = {
    items: liveItems.slice(0, 30),
    fromFallback: false,
    fetchedAt,
    expiresAt: now + RSS_CACHE_TTL_MS,
  };
  return rssCache;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Health endpoint
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      service: 'dias-foundation-portal',
      timestamp: new Date().toISOString(),
    });
  });

  // Public curated RSS preview (strictly max 3 items, never raw feeds)
  app.get('/api/rss-preview', async (_req: Request, res: Response) => {
    const data = await getAllowlistedRssItems();
    res.json({
      items: data.items.slice(0, 3),
      fromFallback: data.fromFallback,
      fetchedAt: data.fetchedAt,
    });
  });

  // Protected full RSS Reader (Admin OR Approved + Payment Confirmed learners only)
  app.get('/api/rss-feed', async (req: Request, res: Response) => {
    const gate = await verifyApprovedStudentOrAdmin(req);
    if (!gate.ok) {
      res.status(gate.status).json({ error: gate.message });
      return;
    }

    const sourceParam =
      typeof req.query.source === 'string' ? req.query.source.trim().toLowerCase() : 'all';
    const topicParam =
      typeof req.query.topic === 'string' ? req.query.topic.trim() : 'ALL';

    const data = await getAllowlistedRssItems();
    const filtered = data.items.filter((item) => {
      const sourceMatch = sourceParam === 'all' || item.sourceId === sourceParam;
      const topicMatch =
        topicParam === 'ALL' || item.topic.toLowerCase() === topicParam.toLowerCase();
      return sourceMatch && topicMatch;
    });

    res.json({
      items: filtered,
      sources: ALLOWLISTED_RSS_FEEDS.map(({ id, name, topic }) => ({ id, name, topic })),
      fromFallback: data.fromFallback,
      fetchedAt: data.fetchedAt,
    });
  });

  // Protected Student Library (Knowledge Pack, Phone Command Centre, News Bulletins)
  app.get('/api/student-library', async (req: Request, res: Response) => {
    const gate = await verifyApprovedStudentOrAdmin(req);
    if (!gate.ok) {
      res.status(gate.status).json({ error: gate.message });
      return;
    }

    res.json({
      knowledgeEntries: STUDENT_KNOWLEDGE_ENTRIES,
      newsBulletins: STUDENT_NEWS_BULLETINS,
      phoneBoundaries: PHONE_ROOTLESS_BOUNDARIES,
    });
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API route not found' });
        return;
      }
      try {
        const indexPath = path.resolve(process.cwd(), 'index.html');
        const template = fs.readFileSync(indexPath, 'utf-8');
        const html = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).setHeader('Content-Type', 'text/html').end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        res.status(500).end('Internal server error');
      }
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API route not found' });
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`DIAS Foundation Portal server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start DIAS Foundation Portal server:', err);
  process.exit(1);
});
