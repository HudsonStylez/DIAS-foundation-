import type { SanitizedRssItem, RssSourceInfo } from '../types/programme.ts';

export const ALLOWLISTED_RSS_FEEDS: Array<RssSourceInfo & { url: string }> = [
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

export const CURATED_FALLBACK_RSS_ITEMS: SanitizedRssItem[] = [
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

export const RSS_SOURCE_OPTIONS: RssSourceInfo[] = ALLOWLISTED_RSS_FEEDS.map(({ id, name, topic }) => ({ id, name, topic }));