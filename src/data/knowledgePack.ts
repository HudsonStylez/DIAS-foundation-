export const CAROUSEL_NETWORK_IMAGE =
  '/src/assets/images/carousel_network_topology_1796813758228.jpg';
export const CAROUSEL_SOC_IMAGE =
  '/src/assets/images/carousel_soc_operations_1796813757815.jpg';
export const CAROUSEL_FORENSICS_IMAGE =
  '/src/assets/images/carousel_digital_forensics_1796813758137.jpg';
export const CAROUSEL_CLOUD_IMAGE =
  '/src/assets/images/carousel_cloud_security_1796813758261.jpg';
export const PHONE_COMMAND_IMAGE =
  '/src/assets/images/phone_command_centre_1796813759170.jpg';

export const GLOSSARY_CATEGORIES = [
  'Networking',
  'Operating Systems',
  'Linux',
  'Programming',
  'Security Operations',
  'Threat Intelligence',
  'Digital Forensics',
  'Cloud Security',
  'Cryptography',
  'Risk & Governance',
] as const;

export const COMMAND_CATEGORIES = [
  'Android Termux',
  'Linux',
  'Windows PowerShell',
  'Python',
  'Networking Diagnostics',
  'Packet Inspection',
  'File & Storage Management',
  'System Inspection',
  'Security Operations',
  'Encoding & Analysis',
  'Virtualisation & Sandboxing',
] as const;

export const EMPTY_PHONE_BOUNDARIES: {
  canDo: { title: string; detail: string }[];
  cannotDo: { title: string; detail: string }[];
} = {
  canDo: [],
  cannotDo: [],
};

export interface SystemsChallengePrompt {
  id: string;
  title: string;
  course: string;
  focus: string;
  scenario: string;
  question: string;
  keyTakeaway: string;
}

export const SYSTEMS_CHALLENGES: SystemsChallengePrompt[] = [
  {
    id: 'sys-dns-latency',
    title: 'Silent DNS Timeout Audit',
    course: 'CS102',
    focus: 'Protocol Boundaries',
    scenario:
      'A workstation pings 93.184.216.34 cleanly by IP address, yet opening example.com in a browser fails immediately.',
    question:
      'Which OSI/TCP-IP layer and local configuration artifact should you inspect first before modifying firewall rules?',
    keyTakeaway:
      'IP routing works; name resolution (UDP/TCP 53, /etc/resolv.conf, or upstream DNS forwarder) is the broken dependency.',
  },
  {
    id: 'sys-perm-drift',
    title: 'Shared Directory Permission Drift',
    course: 'CS101',
    focus: 'Access Control',
    scenario:
      'A team configuration script in Linux runs unexpectedly after a learner applies chmod 777 to troubleshoot a save error.',
    question:
      'Why does chmod 777 break least-privilege isolation, and which safer numeric mode restores owner/group discipline?',
    keyTakeaway:
      '777 allows any local account to tamper with scripts; inspect ownership (chown) and apply 750/640 instead.',
  },
  {
    id: 'sys-evidence-order',
    title: 'Volatile Evidence Triage',
    course: 'CS104',
    focus: 'Incident & Integrity Foundations',
    scenario:
      'An authorised training lab VM shows suspicious temporary files inside /tmp and unusual outbound test connections.',
    question:
      'If you reboot the machine before hashing or saving network state, which evidence category disappears permanently?',
    keyTakeaway:
      'Order of Volatility dictates capturing memory/network socket state before disk artifacts, always preserving SHA-256 hashes.',
  },
];
