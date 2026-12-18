import {
  AssetInventoryItem,
  CourseItem,
  EvaluatorTemplate,
  FaqItem,
  FounderExhibitItem,
  FutureSpecialisationTrack,
  InternationalPartnerSlot,
  MediaAssetItem,
  PageId,
  PolicyItem,
  ResourceItem,
  SafetyPrinciple,
  SiteSettings,
  StudyDayKey,
  TuitionTier,
} from '../types/programme';

import heroVisualUrl from '../assets/images/hero_systems_architecture_1796784544748.jpg';
import workspaceVisualUrl from '../assets/images/bento_safe_lab_workspace_1796784545408.jpg';
import evaluatorVisualUrl from '../assets/images/bento_evaluator_blueprint_1796784545828.jpg';

export const HERO_VISUAL_PATH = heroVisualUrl;
export const WORKSPACE_VISUAL_PATH = workspaceVisualUrl;
export const EVALUATOR_VISUAL_PATH = evaluatorVisualUrl;

export const BACKGROUND_PRESETS = [
  {
    id: 'preset-obsidian',
    label: 'Obsidian Aurora Glow (Default)',
    url: '',
  },
  {
    id: 'preset-architecture',
    label: 'Glass Architecture Schematic',
    url: HERO_VISUAL_PATH,
  },
  {
    id: 'preset-workspace',
    label: 'Focused Study Desk',
    url: WORKSPACE_VISUAL_PATH,
  },
  {
    id: 'preset-blueprint',
    label: 'Isometric Verification Blueprint',
    url: EVALUATOR_VISUAL_PATH,
  },
];

export const PROMOTION_FLIER_URL =
  '/assets/aistudio/IMG-20261212-WA0023_f3b1ac3f.jpg';

export const FOUNDER_MESSAGE_QUOTE =
  "I have always believed that the financial circumstances into which a person is born should never determine the magnitude of what that person can become. Somewhere in this world, there is a young man or woman possessing extraordinary intellectual ability, ambition, and determination, yet lacking the financial resources to pursue a university education. It is for such individuals that I have envisioned the Douglas Institute for Advanced Studies (DIAS).";

export const FOUNDER_FULL_MESSAGE = `A Dream Greater Than Myself

A Personal Message from the Founder of Douglas Institute for Advanced Studies (DIAS)

Theodore “Teddy” Douglas, Jr.

I have always believed that the financial circumstances into which a person is born should never determine the magnitude of what that person can become. Somewhere in this world, there is a young man or woman possessing extraordinary intellectual ability, ambition, and determination, yet lacking the financial resources to pursue a university education. It is for such individuals that I have envisioned the Douglas Institute for Advanced Studies (DIAS).

My dream is to make quality academic instruction accessible to individuals who desire to change the course of their lives but cannot afford the traditional cost of higher education. I do not believe that academic excellence should be a privilege reserved exclusively for those who possess financial wealth. The inability to afford a university education should never be mistaken for the inability to master university-level subject matter.

As a man of faith, a father, an entrepreneur, and a lifelong student of leadership, I understand the importance of perseverance, sacrifice, discipline, and personal responsibility. My own journey through life has strengthened my conviction that our greatest accomplishments are not necessarily measured by what we acquire for ourselves, but by what we make possible for others.

I am committed to building an institution whose character reflects the principles by which I endeavor to live: integrity, compassion, intellectual excellence, accountability, and service to humanity. Although DIAS is an independent, non-accredited educational institution, my commitment is to develop academically rigorous, affordable, and meaningful programs that equip students with practical knowledge and professional competencies.

I want every student who chooses DIAS to understand that they are not alone. We are committed to standing with you throughout your educational journey, encouraging your development, challenging your intellectual abilities, and helping you discover the possibilities that education can bring to your life.

At this stage of my life, I am increasingly concerned with the legacy I will leave behind. I want that legacy to be reflected in the lives of individuals who were given an opportunity they might otherwise never have received. If our work enables someone to establish a business, advance professionally, provide for their family, or positively transform their community, then our efforts will have served a meaningful purpose.

My vision for DIAS extends beyond geographical boundaries, economic circumstances, and social barriers. I want to reach those who have been overlooked, those who have been discouraged, and those who still possess the courage to dream.

The Holy Scriptures remind us:

“As we have therefore opportunity, let us do good unto all men, especially unto them who are of the household of faith.”

— Galatians 6:10 (KJV)

This is more than an educational endeavor for me. It is a personal commitment to humanity and an expression of my faith in God.

Your financial circumstances may have influenced your past, but they need not determine your future. At DIAS, we want to help you write the next chapter of your life.

With faith, purpose, and commitment,

Theodore “Teddy” Douglas, Jr.
Founder
Douglas Institute for Advanced Studies (DIAS)`;

export const FLIER_PILLARS = [
  {
    title: 'University-Level Curriculum',
    detail: 'Rivals top university programs with structured systems-first depth.',
  },
  {
    title: '100% Online',
    detail: 'Study asynchronously on your schedule across phone or desktop.',
  },
  {
    title: 'Affordable For Everyone',
    detail: 'Quality education without the high cost, supported by international sponsors.',
  },
  {
    title: 'Real-World Skills',
    detail: 'Hands-on Linux, networking, Python, and defence drills to build a better future.',
  },
  {
    title: "It's Never Too Late",
    detail: 'Your next chapter starts today—knowledge has no age limit.',
  },
] as const;

export const DEFAULT_INTERNATIONAL_PARTNERS: InternationalPartnerSlot[] = [
  {
    id: 'partner-intl-education-alliance',
    name: 'International Technical & Higher Learning Founding Council',
    category: 'Founding Body',
    region: 'Cross-Border Curriculum Charter',
    summary:
      'Establishes university-calibre systems pedagogy, academic rigour benchmarks, and accessible multi-region study pathways for CS101–CS106.',
  },
  {
    id: 'partner-intl-cyber-governance',
    name: 'Global Authorised Cybersecurity Standards Body',
    category: 'Founding Body',
    region: 'International Scope Governance',
    summary:
      'Shapes strict authorised-only lab scope policies, evidence-driven incident verification practices, and ethical learner accountability.',
  },
  {
    id: 'partner-intl-cloud-sponsors',
    name: 'International Technology & Infrastructure Sponsors',
    category: 'Corporate Sponsor',
    region: 'Global Industry Backing',
    summary:
      'Subsidizes portal infrastructure, mobile-friendly Termux lab delivery, and low-barrier tuition access so cost never blocks serious achievers.',
  },
  {
    id: 'partner-intl-workforce-allies',
    name: 'Multinational Digital Workforce & Scholarship Benefactors',
    category: 'Corporate Sponsor',
    region: 'Multi-Country Access Grants',
    summary:
      'Supports affordable enrolment tiers and ongoing foundational curriculum updates for learners worldwide entering technical defence roles.',
  },
];

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  cohortBanner:
    'CS101–CS106 Independent Cybersecurity Pathway · Asynchronous Monday, Wednesday & Friday Study.',
  weeklyAnnouncement:
    'Weekly Rhythm: Monday guided reading · Wednesday practical lab · Friday five-part synthesis submission.',
  lab05Integrated: true,
  relationshipStatement:
    'DIAS Foundation (Douglas Institute of Advanced Studies) is founded in collaboration with international educational and cybersecurity bodies and sponsored by international corporate partners to keep university-level instruction rigorous and affordable. Community discussion operates separately through Elite Terminal HQ (ETHQ).',
  enrolmentFormUrl: 'https://forms.gle/kCoHPyhCatjgqtMz5',
  discordInviteUrl: 'https://discord.gg/qUY4puw8C',
  discordInvitePendingVerify: false,
  discordServerId: '',
  discordMemberCount: 0,
  discordCountNote:
    'Discord server member totals reflect community participants separately from verified DIAS Foundation Student Portal accounts.',
  discordDescription:
    'Elite Terminal HQ (ETHQ) Discord server supporting DIAS Foundation learners with peer discussion, study routing, and Friday submission reminders.',
  whatsappInviteUrl: 'https://chat.whatsapp.com/KrU9Rui0rREK2HKqEGapHm',
  whatsappTypeLabel: 'ETHQ WhatsApp updates group',
  whatsappEscalationNumber: '2348127636057',
  internationalFoundingNote:
    'Founded in partnership with international educational and technical bodies to deliver rigorous, boundary-respecting cybersecurity systems mastery across borders.',
  internationalSponsorNote:
    'Sponsored and backed by international corporate partners committed to keeping university-calibre technical education affordable for every determined learner.',
  internationalPartners: DEFAULT_INTERNATIONAL_PARTNERS,
  backgroundMode: 'preset',
  backgroundUrl: '',
  backgroundMediaId: '',
  backgroundOverlayOpacity: 0.78,
  founderName: 'Theodore “Teddy” Douglas, Jr.',
  founderTitle: 'Founder · Douglas Institute for Advanced Studies (DIAS Foundation)',
  founderBio:
    "I have always believed that the financial circumstances into which a person is born should never determine the magnitude of what that person can become. My dream is to make quality academic instruction accessible to individuals who desire to change the course of their lives but cannot afford the traditional cost of higher education. The inability to afford a university education should never be mistaken for the inability to master university-level subject matter. As a man of faith, a father, an entrepreneur, and a lifelong student of leadership, I understand the importance of perseverance, sacrifice, discipline, and personal responsibility. My own journey has strengthened my conviction that our greatest accomplishments are measured not by what we acquire for ourselves, but by what we make possible for others. I am committed to building an institution reflecting integrity, compassion, intellectual excellence, accountability, and service to humanity. DIAS develops academically rigorous, affordable, and meaningful programs that equip students with practical knowledge and professional competencies. We want every student to understand they are not alone—we stand with you throughout your educational journey, encouraging your development and helping you discover the possibilities education can bring. At this stage of my life, I am concerned with the legacy I will leave behind: lives of individuals given an opportunity they might otherwise never have received. My vision for DIAS extends beyond geographical boundaries, economic circumstances, and social barriers—to reach those overlooked, discouraged, and those who still possess the courage to dream. As Galatians 6:10 (KJV) reminds us: 'As we have therefore opportunity, let us do good unto all men, especially unto them who are of the household of faith.' This is more than an educational endeavor; it is a personal commitment to humanity and an expression of my faith in God. Your financial circumstances may have influenced your past, but they need not determine your future. At DIAS, we want to help you write the next chapter of your life.",
  founderGalleryMode: 'cascade',
  tuitionTiers: [
    {
      id: 'tier-single-unit',
      title: 'Single Course Unit',
      badge: 'Modular Entry',
      priceUsd: '$25',
      priceLocal: '₦25,000',
      cadence: 'Per foundational unit (e.g. CS101 or CS102)',
      summary:
        'Start one targeted syllabus unit with full in-app guides, checklists, and ETHQ study routing.',
      features: [
        'One full CS10x syllabus & lab walkthroughs in-app',
        'MWF study planner & milestone tracking',
        'ETHQ Discord #welcome & classroom discussions',
      ],
      ctaLabel: 'Request Unit Verification',
      actionType: 'portal',
    },
    {
      id: 'tier-foundation-full',
      title: 'Full Foundation Track (CS101–CS106)',
      badge: 'Sponsor-Subsidised',
      priceUsd: '$95',
      priceLocal: '₦95,000',
      cadence: 'Complete 6-course cybersecurity pathway',
      summary:
        'Full access to all six foundational syllabi, Knowledge Pack, Phone Command Centre, Security RSS feeds, and cloud terminal notes.',
      features: [
        'All 6 courses (CS101–CS106) unlocked in-app',
        'Protected Knowledge Pack, Termux cheats & live RSS',
        'Cross-device auto-continue + cloud terminal notes',
      ],
      ctaLabel: 'Unlock Full Track in Portal',
      actionType: 'portal',
    },
    {
      id: 'tier-sponsor-grant',
      title: 'International Sponsor Scholarship',
      badge: 'Up to 70–100% Waiver',
      priceUsd: '$0 – $29',
      priceLocal: 'Subsidised Grant',
      cadence: 'Backed by international partner grants',
      summary:
        'Supported by international corporate sponsors so motivated students facing financial barriers are never turned away.',
      features: [
        'Explain your study goal & need via Portal or WhatsApp',
        'Same university-calibre CS101–CS106 curriculum',
        'Reviewed directly with zero automated rejection',
      ],
      ctaLabel: 'Apply via WhatsApp',
      actionType: 'whatsapp',
    },
    {
      id: 'tier-cohort-team',
      title: 'Institutional / Community Cohort',
      badge: 'Sponsored Alliance',
      priceUsd: 'Custom',
      priceLocal: '5+ Seats Sponsored',
      cadence: 'Schools, NGOs & community bootcamps',
      summary:
        'Multi-seat onboarding, coordinated Jadai Studios verification batching, and structured progress tracking.',
      features: [
        'Dedicated verification review for cohort leaders',
        'Progress checkpoints across Android Termux & laptops',
        'Direct Jadai Studios + DIAS Support coordination',
      ],
      ctaLabel: 'Enquire for Cohort Access',
      actionType: 'enquiries',
    },
  ],
  pricingNote:
    'International corporate sponsors underwrite core infrastructure so DIAS tuition remains accessible worldwide. Verify via Gmail inside the Student Portal or request fee guidance directly on WhatsApp.',
  updatedAt: '',
  updatedBy: '',
};

export const DEFAULT_TUITION_TIERS: TuitionTier[] =
  DEFAULT_SITE_SETTINGS.tuitionTiers ?? [];

export const STUDY_HINT_TIPS: {
  id: string;
  category: 'course' | 'terminal' | 'portal';
  title: string;
  text: string;
  command?: string;
  targetPage?: PageId;
}[] = [
  {
    id: 'tip-mwf-rhythm',
    category: 'course',
    title: 'MWF Mastery Cadence',
    text: 'Read syllabus objectives on Monday, practice in Termux or a local sandbox on Wednesday, and submit your 5-part evidence log on Friday.',
    command: 'ls',
    targetPage: 'experience',
  },
  {
    id: 'tip-course-checkpoints',
    category: 'course',
    title: 'Track Every Module In-App',
    text: 'Open any CS101–CS106 syllabus to check off modules and milestones—your exact study pointer syncs across devices once signed in.',
    targetPage: 'foundation',
  },
  {
    id: 'tip-terminal-dispatch',
    category: 'terminal',
    title: 'Direct WhatsApp & Email Dispatch',
    text: 'Run "wa DIAS-2026 <reason>" or "mail <email> CS101 <message>" in the terminal to validate your activation code and launch a verified dispatch.',
    command: 'dispatch',
  },
  {
    id: 'tip-terminal-save',
    category: 'terminal',
    title: 'Verified Cloud Notes',
    text: 'Once your Gmail account is approved, type "save <note>" inside the terminal to keep personal command notes synced between phone and desktop.',
    command: 'notes',
  },
  {
    id: 'tip-termux-cheats',
    category: 'terminal',
    title: 'Hacker Cheat Decks',
    text: 'Need fast syntax? Run "cheats linux", "cheats network", or "setup termux" for safe rootless drills and setup checklists.',
    command: 'cheats linux',
  },
  {
    id: 'tip-portal-gmail',
    category: 'portal',
    title: 'Gmail Verification & Escalation',
    text: 'Sign in with Gmail inside Student Portal Gate 1, send your verification email, or message Support directly on WhatsApp if waiting on review.',
    targetPage: 'portal',
  },
  {
    id: 'tip-display-comfort',
    category: 'portal',
    title: 'Comfortable Reading Display',
    text: 'Use the top menu icon to switch anytime between crisp Light, Obsidian Dark, or the warm Sunrise Vignette theme.',
    command: 'theme vignette',
  },
];

export const FOUNDATIONAL_COURSES: CourseItem[] = [
  {
    code: 'CS101',
    order: 1,
    title: 'Computing, Operating Systems and Linux',
    cohortStatus: 'completed',
    cohortStatusLabel: 'Stage 01 · Entry Course',
    packageStatus: 'hosting_granted_file_list_pending',
    packageStatusNote:
      'Foundational Entry Course · Accessible inside the verified Student Portal',
    summary:
      'Builds foundational literacy in computer architecture, operating system boundaries, Linux command-line navigation, file permissions, and Termux/portable environments.',
    systemsFocus:
      'Understanding processes, filesystems, user permissions, and shell execution on both Android (Termux) and desktop Linux.',
    objectives: [
      'Navigate Linux directories, inspect file permissions, and manage user ownership safely',
      'Set up Termux or a local Linux shell for repeatable terminal workflows',
      'Record observed system outputs accurately without guessing',
    ],
    modules: [
      'Module 1: Hardware, Kernel & Operating System Layers',
      'Module 2: Linux Filesystem Hierarchy & Permission Bits',
      'Module 3: Shell Essentials, Redirection & Process Inspection',
      'Module 4: OverTheWire Bandit & Termux Mobile Lab Setup',
    ],
    exercises: [
      'Local filesystem permission audit in a sandboxed directory',
      'Linux commands reference drill & Bandit initial levels',
    ],
    assessments: [
      'CS101 Checkpoint Quiz (Student Portal)',
      '5-Part MWF Practical Summary Submission',
    ],
    tools: ['Linux Shell / Bash', 'Termux (Android)', 'SSH Client (Bandit Sandbox)'],
    version: 'v1.0',
    completionInfo: 'Entry course of the CS101–CS106 sequence; completed milestones are tracked personally inside the Student Portal.',
    safePracticeScope:
      'All exercises run on personal local devices, Termux user space, or authorised Bandit training hosts with zero external scanning.',
    discordRoutingNote:
      'Approved students access CS101 study materials in the Student Portal and discuss concepts in ETHQ Discord.',
    packageAssets: [
      {
        id: 'cs101-study-guide',
        label: 'CS101 Study Guide & Linux Commands Reference',
        filenameSlot: 'Student Portal & ETHQ Discord #resources',
        formatNote: 'Protected student study material',
        status: 'ready',
      },
    ],
    milestones: [
      { id: 'overview', label: 'Read CS101 study guide and operating system layers' },
      { id: 'lab-setup', label: 'Configure Termux or local Linux terminal environment' },
      { id: 'bandit-drill', label: 'Complete Linux command drill & Bandit setup exercise' },
    ],
  },
  {
    code: 'CS102',
    order: 2,
    title: 'Networking and Network Security',
    cohortStatus: 'current_focus',
    cohortStatusLabel: 'Stage 02 · Networking',
    packageStatus: 'hosting_granted_file_list_pending',
    packageStatusNote:
      'Foundational Sequence · Accessible inside the verified Student Portal',
    summary:
      'Examines layered networking, IP addressing, routing, DNS resolution, port states, and foundational network defence controls.',
    systemsFocus:
      'Tracing how packets cross interfaces, resolvers, and firewalls so network anomalies are verified from factual evidence.',
    objectives: [
      'Follow packet paths across OSI/TCP-IP layers, subnets, and gateways',
      'Interpret local interface state, routing tables, and DNS lookups',
      'Identify defensive network segmentation and filtering boundaries',
    ],
    modules: [
      'Week 1: Addressing, Subnets, ARP & Interface Inspection',
      'Week 2: Transport Protocols (TCP/UDP), DNS & Service Exposure',
      'Module 3: Local Traffic Diagnostics & Defensive Firewall Concepts',
    ],
    exercises: [
      'CS102 Week 1 & Week 2 guided local loopback and DNS lookup labs',
      'Practical network challenge using approved local/sandbox diagnostics',
    ],
    assessments: [
      'Friday 5-part MWF assignment submission',
      'CS102 checkpoint quiz (Student Portal)',
    ],
    tools: ['ip / ifconfig', 'dig / nslookup', 'ping / traceroute', 'Termux Network Utilities'],
    version: 'v1.0',
    completionInfo: 'Builds directly on CS101; practical exercises span Monday, Wednesday, and Friday study blocks.',
    safePracticeScope:
      'Restrict diagnostics and packet inspection strictly to local loopback interfaces or explicitly authorised training targets.',
    discordRoutingNote:
      'Approved students access CS102 weekly guides in the Student Portal and coordinate peer discussion in Discord.',
    packageAssets: [
      {
        id: 'cs102-lecture-notes',
        label: 'CS102 Lecture Notes & Week 1–2 Study Guides',
        filenameSlot: 'Student Portal & ETHQ Discord #resources',
        formatNote: 'Protected student study material',
        status: 'ready',
      },
    ],
    milestones: [
      { id: 'week1-guide', label: 'Read CS102 Lecture Notes & Week 1 Guide (Monday)' },
      { id: 'week2-lab', label: 'Run Week 2 local loopback & DNS exercise (Wednesday)' },
      { id: 'friday-submit', label: 'Submit 5-part assignment summary in #assignments (Friday)' },
    ],
  },
  {
    code: 'CS103',
    order: 3,
    title: 'Programming, Python and Automation',
    cohortStatus: 'upcoming',
    cohortStatusLabel: 'Stage 03 · Python',
    packageStatus: 'hosting_granted_file_list_pending',
    packageStatusNote:
      'Foundational Sequence · Accessible inside the verified Student Portal',
    summary:
      'Introduces foundational Python programming, structured data handling, scripting repeatable defensive checks, and safe automation habits.',
    systemsFocus:
      'Writing readable, deterministic Python scripts that automate log parsing and configuration checks safely on Android or desktop.',
    objectives: [
      'Read and write clean Python functions, loops, conditionals, and file-handling logic',
      'Use portable Python environments cleanly across desktop and Android Termux',
      'Automate local log parsing and configuration checks deterministically',
    ],
    modules: [
      'Module 1: Python Syntax, Variables & Control Flow',
      'Module 2: Functions, Structured Data & File Parsing',
      'Module 3: Defensive Automation & Input Validation',
      'Lab Track: Portable Python Automation Exercises',
    ],
    exercises: [
      'Portable Python CLI script for structured text/log filtering',
      'Local configuration inspection automation lab',
    ],
    assessments: [
      'Script evidence walkthrough & 5-part Friday submission',
      'CS103 checkpoint quiz (Student Portal)',
    ],
    tools: ['Python 3 (Desktop or Termux)', 'Portable Python Lab Package'],
    version: 'v1.0',
    completionInfo: 'Follows CS102; teaches reproducible scripting habits for defensive analysis.',
    safePracticeScope:
      'Run automation scripts strictly against local sample text, offline files, or personal sandbox targets.',
    discordRoutingNote:
      'Approved students access CS103 study materials and scripting guides inside the Student Portal.',
    packageAssets: [
      {
        id: 'cs103-main',
        label: 'CS103 Portable Python Student Package',
        filenameSlot: 'Student Portal & ETHQ Discord #resources',
        formatNote: 'Protected student study material',
        status: 'ready',
      },
    ],
    milestones: [
      { id: 'python-env', label: 'Verify Python 3 portable environment on device' },
      { id: 'parse-lab', label: 'Complete structured text and log parsing exercise' },
      { id: 'auto-script', label: 'Complete local automation script & 5-part evidence summary' },
    ],
  },
  {
    code: 'CS104',
    order: 4,
    title: 'Security Operations, Detection and Incident Response',
    cohortStatus: 'upcoming',
    cohortStatusLabel: 'Stage 04 · SecOps',
    packageStatus: 'hosting_granted_file_list_pending',
    packageStatusNote:
      'Foundational Sequence · Accessible inside the verified Student Portal',
    summary:
      'Covers security monitoring fundamentals, log interpretation, alert triage, indicator verification, and structured incident response workflows.',
    systemsFocus:
      'Correlating host and network logs into accurate, timestamped incident timelines grounded in verified evidence.',
    objectives: [
      'Interpret authentication, process, and network log entries accurately',
      'Separate confirmed indicators of compromise from false positives',
      'Document containment and recovery steps calmly and reproducibly',
    ],
    modules: [
      'Module 1: Security Operations Roles, Telemetry & Alert Lifecycle',
      'Module 2: Log Correlation & Timeline Reconstruction',
      'Module 3: Triage, Containment & Post-Incident Learning',
    ],
    exercises: [
      'Sample log triage and chronological timeline reconstruction drill',
    ],
    assessments: [
      'Incident timeline brief using the 5-part MWF format',
    ],
    tools: ['Local Log Samples', 'Command-Line Search (grep/awk/Python)'],
    version: 'v1.0',
    completionInfo: 'Follows CS103; focuses on analytical triage and timeline verification.',
    safePracticeScope:
      'Analyse provided static log samples and self-owned local lab telemetry only.',
    discordRoutingNote:
      'Approved students unlock CS104 materials inside the Student Portal as they progress.',
    packageAssets: [
      {
        id: 'cs104-main',
        label: 'CS104 Student Course Package',
        filenameSlot: 'Student Portal & ETHQ Discord #resources',
        formatNote: 'Protected student study material',
        status: 'ready',
      },
    ],
    milestones: [
      { id: 'telemetry', label: 'Review telemetry sources and log structure' },
      { id: 'triage', label: 'Complete sample log triage exercise' },
      { id: 'timeline', label: 'Draft verified incident timeline summary' },
    ],
  },
  {
    code: 'CS105',
    order: 5,
    title: 'Quantitative and Discrete Foundations',
    cohortStatus: 'upcoming',
    cohortStatusLabel: 'Stage 05 · Discrete Logic',
    packageStatus: 'hosting_granted_file_list_pending',
    packageStatusNote:
      'Foundational Sequence · Accessible inside the verified Student Portal',
    summary:
      'Builds the mathematical reasoning behind computing and security: binary/hex representation, boolean logic, sets, probability, and modular arithmetic.',
    systemsFocus:
      'Applying discrete logic, base conversions, and probability reasoning directly to permissions, subnets, hashes, and risk analysis.',
    objectives: [
      'Convert cleanly between binary, decimal, and hexadecimal representations',
      'Apply boolean logic, truth tables, and set relations to access and network rules',
      'Reason accurately about probability, entropy, and basic modular arithmetic',
    ],
    modules: [
      'Module 1: Number Systems, Bitwise Logic & Masks',
      'Module 2: Propositional Logic, Sets & Relations',
      'Module 3: Probability, Risk Intuition & Modular Arithmetic',
    ],
    exercises: [
      'Bitwise permission & subnet mask calculation problem set',
    ],
    assessments: [
      'Worked discrete logic exercises & checkpoint quiz',
    ],
    tools: ['Scientific Calculator / Python REPL', 'Study Worksheets'],
    version: 'v1.0',
    completionInfo: 'Follows CS104; strengthens mathematical precision for defensive security.',
    safePracticeScope:
      'Pencil-and-paper and local Python verification problems only.',
    discordRoutingNote:
      'Discussion and peer walkthroughs take place inside the Student Portal and ETHQ Discord.',
    packageAssets: [
      {
        id: 'cs105-main',
        label: 'CS105 Student Course Package',
        filenameSlot: 'Student Portal & ETHQ Discord #resources',
        formatNote: 'Protected student study material',
        status: 'ready',
      },
    ],
    milestones: [
      { id: 'bases', label: 'Master binary/hex conversions and bitmasks' },
      { id: 'logic', label: 'Solve discrete logic and set boundary problems' },
      { id: 'prob', label: 'Complete entropy and modular reasoning drill' },
    ],
  },
  {
    code: 'CS106',
    order: 6,
    title: 'Applied Integration and Defensive Practice',
    cohortStatus: 'upcoming',
    cohortStatusLabel: 'Stage 06 · Integration',
    packageStatus: 'hosting_granted_file_list_pending',
    packageStatusNote:
      'Capstone Foundational Module · Synthesises CS101–CS105',
    summary:
      'Unifies operating systems, networking, automation, security operations, and quantitative reasoning into structured defensive analysis and practice.',
    systemsFocus:
      'Connecting all five prior foundational layers to inspect realistic system architectures, model failure modes, and propose proportionate defences.',
    objectives: [
      'Trace trust boundaries across host, network, script, and monitoring layers',
      'Combine automated checks with manual verification evidence',
      'Produce a clear, non-exaggerated defensive posture report',
    ],
    modules: [
      'Module 1: Multi-Layer Trust Boundary Mapping',
      'Module 2: Integrated Defensive Review & Evidence Synthesis',
      'Module 3: Foundational Portfolio & Participation Summary',
    ],
    exercises: [
      'End-to-end local sandbox defensive audit & write-up',
    ],
    assessments: [
      'Capstone synthesis submission & DIAS Foundation participation record review',
    ],
    tools: ['Linux / Termux', 'Network Diagnostics', 'Python 3', 'Evidence Notes'],
    version: 'v1.0',
    completionInfo: 'Culminating foundational course synthesising CS101–CS105.',
    safePracticeScope:
      'Model hypothetical architectures or self-built local sandboxes without touching live external infrastructure.',
    discordRoutingNote:
      'Final foundational synthesis submissions are reviewed inside the Student Portal and Discord.',
    packageAssets: [
      {
        id: 'cs106-main',
        label: 'CS106 Student Course Package',
        filenameSlot: 'Student Portal & ETHQ Discord #resources',
        formatNote: 'Protected student study material',
        status: 'ready',
      },
    ],
    milestones: [
      { id: 'trust-map', label: 'Diagram trust boundaries across OS, network, and scripts' },
      { id: 'defensive-audit', label: 'Execute isolated defensive review checklist' },
      { id: 'synthesis', label: 'Submit capstone 5-part participation record dossier' },
    ],
  },
];

export const FUTURE_SPECIALISATION_TRACKS: FutureSpecialisationTrack[] = [
  {
    id: 'track-core-rubrics',
    codeRange: 'CORE-CS201 – CS208',
    title: 'Core Evaluation & Assessment Rubrics (Internal Templates)',
    statusNote: 'Internal Evaluation Documents · Not Active Student Downloads',
    summary:
      'Eight structured assessment rubrics defining how practical evidence is reviewed. Held as internal evaluation architecture rather than completed public advanced courses.',
  },
  {
    id: 'track-defensive',
    codeRange: 'Future Track 01',
    title: 'Defensive Operations & Blue-Team Pathway',
    statusNote: 'Future Pathway · Not Yet Active',
    summary:
      'Planned post-foundation specialisation focusing on SOC detection engineering, log correlation, and incident response.',
  },
  {
    id: 'track-appsec',
    codeRange: 'Future Track 02',
    title: 'Systems, Network & Application Hardening Pathway',
    statusNote: 'Future Pathway · Not Yet Active',
    summary:
      'Planned post-foundation specialisation covering secure architecture, Linux hardening, and authorised verification.',
  },
  {
    id: 'track-automation',
    codeRange: 'Future Track 03',
    title: 'Security Automation & Tooling Pathway',
    statusNote: 'Future Pathway · Not Yet Active',
    summary:
      'Planned post-foundation specialisation building reliable Python defensive utilities and reproducible telemetry pipelines.',
  },
];

export const EVALUATOR_TEMPLATES: EvaluatorTemplate[] = [
  {
    code: 'CORE-CS201',
    title: 'Computing & Linux Foundations Verification Rubric',
    documentType: 'Evaluation Template',
    classification: 'confirmed',
    focusArea: 'OS boundaries, Linux permissions, and Termux reproducibility',
    summary:
      'Internal evaluation template checking how foundational OS/Linux observations are documented with factual terminal output.',
    criteria: [
      'Accurate separation of user-space and privileged system operations',
      'Clear trace of local file permissions and process ownership',
      'Zero unsupported assumptions presented as observed output',
    ],
  },
  {
    code: 'CORE-CS202',
    title: 'Networking & Traffic Security Rubric',
    documentType: 'Evaluation Template',
    classification: 'confirmed',
    focusArea: 'Addressing, DNS lookup, and scoped diagnostic evidence',
    summary:
      'Internal rubric verifying that learners substantiate networking claims with reproducible local or sandbox evidence.',
    criteria: [
      'Correct attribution of IP addressing, transport state, and DNS lookup',
      'Explicit scope confirmation showing local or sandbox-only testing',
      'Readable step-by-step diagnostic reasoning',
    ],
  },
  {
    code: 'CORE-CS203',
    title: 'Python & Automation Safety Evaluation Template',
    documentType: 'Evaluation Template',
    classification: 'confirmed',
    focusArea: 'Deterministic scripting, portable labs, and sandbox verification',
    summary:
      'Evaluation guide checking script readability, safe input handling, and local test verification.',
    criteria: [
      'Clean script execution inside local or Termux Python environments',
      'Deterministic handling of malformed lines or unexpected test inputs',
      'Zero unsafe remote network targeting inside automation scripts',
    ],
  },
  {
    code: 'CORE-CS204',
    title: 'Security Operations & Triage Evidence Rubric',
    documentType: 'Evaluation Template',
    classification: 'confirmed',
    focusArea: 'Log analysis, triage accuracy, and calm incident timelines',
    summary:
      'Internal assessment template evaluating chronological log correlation and accurate distinction between confirmed events and hypotheses.',
    criteria: [
      'Chronological log timeline citing exact timestamps and sources',
      'Clear separation of verified facts from open investigation questions',
      'Proportionate containment recommendations',
    ],
  },
  {
    code: 'CORE-CS205',
    title: 'Quantitative & Discrete Logic Verification Sheet',
    documentType: 'Evaluation Template',
    classification: 'confirmed',
    focusArea: 'Bitmasks, binary/hex math, logic truth tables, and probability',
    summary:
      'Internal evaluation guide reviewing step-by-step discrete and quantitative reasoning behind networking and security controls.',
    criteria: [
      'Shown intermediate calculation steps rather than unexplained answers',
      'Accurate bitwise and subnet boundary arithmetic',
      'Clear linkage between discrete logic and practical system rules',
    ],
  },
  {
    code: 'CORE-CS206',
    title: 'Threat Decomposition & Defensive Architecture Rubric',
    documentType: 'Evaluation Template',
    classification: 'confirmed',
    focusArea: 'Trust-boundary modelling and structured assumption audits',
    summary:
      'Internal evaluation rubric ensuring architectural models state explicit trust boundaries and realistic defensive controls.',
    criteria: [
      'Explicit enumeration of trust boundaries and external inputs',
      'Separation of confirmed architectural facts from assumptions',
      'Proportionate mitigation mapping tied to specific layers',
    ],
  },
  {
    code: 'CORE-CS207',
    title: 'Safe Lab Isolation & Reproducibility Audit',
    documentType: 'Evaluation Template',
    classification: 'confirmed',
    focusArea: 'Authorised practice compliance and environment repeatability',
    summary:
      'Compliance-focused evaluation document verifying every practical submission stays strictly inside isolated, authorised lab boundaries.',
    criteria: [
      'Documented environment isolation (local Termux, VM, or offline lab)',
      'Zero interaction with third-party production networks or domains',
      'Reproducible setup notes accessible to beginner peers',
    ],
  },
  {
    code: 'CORE-CS208',
    title: 'Foundational Participation Evidence Synthesis Framework',
    documentType: 'Evaluation Template',
    classification: 'confirmed',
    focusArea: 'End-to-end 5-part MWF synthesis across CS101–CS106',
    summary:
      'Internal synthesis rubric used to verify cumulative five-part learner submissions—never an accredited certification exam.',
    criteria: [
      'Complete 5-part format: Task title, What I did, Evidence, What I learned, One question',
      'Plain-language technical communication suited for cohort review',
      'Complete adherence to authorised practice and attribution boundaries',
    ],
  },
];

export const DEFAULT_RESOURCES: ResourceItem[] = [
  {
    id: 'res-cs101-guide',
    code: 'CS101',
    title: 'CS101 Study Guide — Computing, OS & Linux',
    category: 'guides',
    categoryLabel: 'Study Guide',
    week: 'Week 1',
    resourceType: 'Study Guide',
    source: 'DIAS Foundation (via ETHQ Discord)',
    version: 'v1.0',
    publishedDate: 'Cohort Active',
    accessLevel: 'Public',
    verifiedStatus: 'Verified · Public overview & study roadmap available in ETHQ Discord',
    pendingNotice:
      'Approved student reading guide. Restricted DIAS Google Drive links remain excluded from public download.',
    downloadUrl: '',
    isReady: true,
    order: 1,
    updatedAt: '',
  },
  {
    id: 'res-cs101-linux-cmd',
    code: 'CS101',
    title: 'Linux Commands Reference Sheet',
    category: 'guides',
    categoryLabel: 'Lab Reference',
    week: 'Week 1–2',
    resourceType: 'Lab Reference',
    source: 'DIAS Foundation',
    version: 'v1.0',
    publishedDate: 'Cohort Active',
    accessLevel: 'Public',
    verifiedStatus: 'Verified · Core shell navigation, permissions, and file inspection',
    pendingNotice: 'Usable on Android Termux and desktop Linux terminals.',
    downloadUrl: '',
    isReady: true,
    order: 2,
    updatedAt: '',
  },
  {
    id: 'res-cs101-bandit-setup',
    code: 'CS101',
    title: 'Bandit Setup & Terminal Practice Resources',
    category: 'guides',
    categoryLabel: 'Lab Setup',
    week: 'Week 2',
    resourceType: 'Setup Guide',
    source: 'DIAS Study Pack',
    version: 'v1.0',
    publishedDate: 'Cohort Active',
    accessLevel: 'Public',
    verifiedStatus: 'Verified · SSH & safe terminal challenge setup guide',
    pendingNotice: 'Review Safe Lab guidelines before connecting to authorised training hosts.',
    downloadUrl: '',
    isReady: true,
    order: 3,
    updatedAt: '',
  },
  {
    id: 'res-termux-setup',
    code: 'SETUP',
    title: 'Termux Mobile Study Setup Material',
    category: 'guides',
    categoryLabel: 'Device Setup',
    week: 'Onboarding',
    resourceType: 'Setup Guide',
    source: 'DIAS Study Pack',
    version: 'v1.1',
    publishedDate: 'Foundation Setup',
    accessLevel: 'Public',
    verifiedStatus: 'Verified · Enables Android smartphones for Linux, networking, and Python labs',
    pendingNotice: 'Recommended first setup step for Android learners after enrolment review.',
    downloadUrl: '',
    isReady: true,
    order: 4,
    updatedAt: '',
  },
  {
    id: 'res-cs102-lecture',
    code: 'CS102',
    title: 'CS102 Lecture Notes — Networking & Network Security',
    category: 'packages',
    categoryLabel: 'Lecture Notes',
    week: 'Week 1–2',
    resourceType: 'Lecture Notes',
    source: 'DIAS Foundation',
    version: 'v1.0',
    publishedDate: 'Student Portal',
    accessLevel: 'Student',
    verifiedStatus: 'Verified · Student study pack inside the Student Portal & ETHQ Discord',
    pendingNotice: 'Accessible to approved learners in the Student Portal and ETHQ Discord #resources.',
    downloadUrl: '',
    isReady: true,
    order: 5,
    updatedAt: '',
  },
  {
    id: 'res-cs102-week1',
    code: 'CS102',
    title: 'CS102 Week 1 Guide — Addressing & Interface Tracing',
    category: 'guides',
    categoryLabel: 'Weekly Guide',
    week: 'Week 1',
    resourceType: 'Weekly Guide',
    source: 'DIAS Study Pack',
    version: 'v1.0',
    publishedDate: 'Foundation Sequence',
    accessLevel: 'Public',
    verifiedStatus: 'Verified · Week 1 objectives and Monday reading overview',
    pendingNotice: 'Paired with Wednesday practical exercises and Friday submission brief.',
    downloadUrl: '',
    isReady: true,
    order: 6,
    updatedAt: '',
  },
  {
    id: 'res-cs102-week2',
    code: 'CS102',
    title: 'CS102 Week 2 Guide — DNS, Transport & Defensive Controls',
    category: 'guides',
    categoryLabel: 'Weekly Guide',
    week: 'Week 2',
    resourceType: 'Weekly Guide',
    source: 'DIAS Study Pack',
    version: 'v1.0',
    publishedDate: 'Student Portal',
    accessLevel: 'Student',
    verifiedStatus: 'Verified · Week 2 lab walkthrough and review guide',
    pendingNotice: 'Available inside the Student Portal and ETHQ Discord student channels.',
    downloadUrl: '',
    isReady: true,
    order: 7,
    updatedAt: '',
  },
  {
    id: 'res-cs103-python-lab',
    code: 'CS103',
    title: 'Portable Python Automation Lab Pack',
    category: 'packages',
    categoryLabel: 'Course Package',
    week: 'Stage 03',
    resourceType: 'Practical Lab',
    source: 'DIAS Foundation',
    version: 'v1.0',
    publishedDate: 'Student Portal',
    accessLevel: 'Student',
    verifiedStatus: 'Verified · Portable Python lab guide for Termux and desktop',
    pendingNotice:
      'Accessible to approved learners enrolled in CS103 via the Student Portal.',
    downloadUrl: '',
    isReady: true,
    order: 8,
    updatedAt: '',
  },
  {
    id: 'res-challenges',
    code: 'CS101–102',
    title: 'Foundation Challenges & Logic Prompts',
    category: 'guides',
    categoryLabel: 'Challenges',
    week: 'Weekly',
    resourceType: 'Challenge',
    source: 'DIAS Study Pack',
    version: 'v1.0',
    publishedDate: 'Student Portal',
    accessLevel: 'Student',
    verifiedStatus: 'Verified · Asynchronous problem-solving prompts in ETHQ Discord',
    pendingNotice: 'Available inside ETHQ Discord #iq-challenge and #hands-on-lab.',
    downloadUrl: '',
    isReady: true,
    order: 9,
    updatedAt: '',
  },
  {
    id: 'res-assignments-5part',
    code: 'MWF',
    title: 'Friday 5-Part Assignment & Review Format',
    category: 'guides',
    categoryLabel: 'Assignment Brief',
    week: 'Weekly (Fri)',
    resourceType: 'Assignment',
    source: 'DIAS Study Pack',
    version: 'v1.0',
    publishedDate: 'Active Standard',
    accessLevel: 'Public',
    verifiedStatus: 'Verified · Standardised submission template for Discord #assignments',
    pendingNotice:
      'Required sections: 1. Task title · 2. What I did · 3. Evidence · 4. What I learned · 5. One question.',
    downloadUrl: '',
    isReady: true,
    order: 10,
    updatedAt: '',
  },
  {
    id: 'res-approved-quizzes',
    code: 'CS101–106',
    title: 'Approved Weekly Checkpoints & Student Quizzes',
    category: 'packages',
    categoryLabel: 'Quiz Pack',
    week: 'Weekly (Fri)',
    resourceType: 'Quiz',
    source: 'DIAS Foundation',
    version: 'v1.0',
    publishedDate: 'Student Portal',
    accessLevel: 'Student',
    verifiedStatus: 'Verified · Student-safe checkpoint quizzes (instructor keys excluded)',
    pendingNotice: 'Accessible inside the verified Student Portal.',
    downloadUrl: '',
    isReady: true,
    order: 11,
    updatedAt: '',
  },
  {
    id: 'res-evaluators',
    code: 'CORE-CS201–208',
    title: 'Internal Evaluation Rubric Reference',
    category: 'evaluators',
    categoryLabel: 'Internal Evaluation',
    week: 'Internal',
    resourceType: 'Evaluation Rubric',
    source: 'DIAS Evaluation Docs',
    version: 'v1.0',
    publishedDate: 'Internal Reference',
    accessLevel: 'Admin Only',
    verifiedStatus: 'Internal Evaluation Metadata',
    pendingNotice:
      'Held internally for evaluation review—never distributed publicly.',
    downloadUrl: '',
    isReady: true,
    order: 12,
    updatedAt: '',
  },
];

export const DEFAULT_FAQS: FaqItem[] = [
  {
    id: 'faq-schedule',
    question: 'Are there live classes or fixed lecture times?',
    answer:
      'No. Delivery is strictly independent asynchronous study with no active live-class schedule. The weekly rhythm runs Monday (materials, objectives, reading), Wednesday (practical lab, worked example, independent exercise), and Friday (review, checkpoint, quiz, or 5-part assignment submission).',
    category: 'Study Rhythm',
    order: 1,
    updatedAt: '',
  },
  {
    id: 'faq-dias-ethq',
    question: 'How do DIAS Foundation and the ETHQ community channels relate?',
    answer:
      'This official portal, foundational curriculum (CS101–CS106), and study policies belong to DIAS Foundation (Douglas Institute of Advanced Studies). Community discussion, peer coordination, and MWF reminders operate separately through the Elite Terminal HQ (ETHQ) Discord server and WhatsApp updates group.',
    category: 'Organisation',
    order: 2,
    updatedAt: '',
  },
  {
    id: 'faq-courses',
    question: 'How is the CS101–CS106 pathway structured?',
    answer:
      'The foundation pathway spans six sequential courses: CS101 (Computing, Operating Systems & Linux), CS102 (Networking & Network Security), CS103 (Programming, Python & Automation), CS104 (Security Operations & Incident Response), CS105 (Quantitative & Discrete Foundations), and CS106 (Applied Integration & Defensive Practice).',
    category: 'Curriculum',
    order: 3,
    updatedAt: '',
  },
  {
    id: 'faq-portal-access',
    question: 'How do approved students access materials and support?',
    answer:
      'After contacting Jadai Studios for course availability and payment confirmation, sign in to the Student Portal with your Google account and confirm your readiness consent. Once confirmed, your Knowledge Pack, Termux Phone Command Centre, RSS reader, personal milestone tracker, and DIAS Support Team inbox unlock automatically.',
    category: 'Enrolment',
    order: 4,
    updatedAt: '',
  },
  {
    id: 'faq-enrolment',
    question: 'Is enrolment automatic when I submit the form or join Discord?',
    answer:
      'No. Enrolment follows a guided manual review process: review readiness, contact Jadai Studios via email or WhatsApp, sign in with Google inside the Student Portal to submit your consent confirmation, and await payment and access verification.',
    category: 'Enrolment',
    order: 5,
    updatedAt: '',
  },
  {
    id: 'faq-credentials',
    question: 'Do I receive an accredited degree or professional certification?',
    answer:
      'No. DIAS Foundation provides independent foundational study and issues an informal participation record upon verified milestone and 5-part submission participation. It is not an accredited university degree, statutory licence, or industry certification.',
    category: 'Credentials',
    order: 6,
    updatedAt: '',
  },
];

  {
    id: 'faq-study-log',
    question: 'Where do I find the independent study log and course checklists?',
    answer:
      'The Independent Study Log (exported from your DIAS Foundation study profile) records the weekly MWF rhythm: Monday guided reading, Wednesday practical lab, Friday five-part synthesis submission. It also lists per-course checklists for CS101–CS106 (study guides, Termux/Linux environment setup, command drills & Bandit, weekly looping & DNS exercises, 5-part assignment submissions, telemetry review, incident timeline drafts, binary/hex drills, trust-boundary diagrams, capstone 5-part participation record).',
    category: 'Study Rhythm',
    order: 7,
    updatedAt: '',
  },
];

export const DEFAULT_POLICIES: PolicyItem[] = [
  {
    id: 'policy-authorised-practice',
    title: 'Authorised Practice Policy',
    summary:
      'All practical cybersecurity exercises must occur strictly inside isolated local labs, Termux sandboxes, or explicitly authorised training targets.',
    body: 'Learners and contributors must obtain explicit written authorisation before scanning, probing, or testing any network, host, or application they do not solely own. Practical exercises across CS101–CS106 are scoped for local loopbacks, Termux mobile shells, personal virtual machines, or approved training environments such as OverTheWire Bandit.',
    lastReviewed: 'Policy 01 · Active Standard',
    order: 1,
    updatedAt: '',
  },
  {
    id: 'policy-privacy',
    title: 'Privacy Policy',
    summary:
      'Transparent disclosure of Firebase Firestore storage, Google Sign-In authentication, Google Form intake, and browser localStorage usage.',
    body: 'Public syllabus browsing and the local MWF tracker store study checklist states inside your browser localStorage so no mandatory account is required. If you choose optional cross-device sync or administrator access, authentication uses Google Sign-In and verified data is stored in Google Firebase Firestore. Prospective students who submit the external Google Form or optional private onboarding form have their submitted handle, study device, and goal processed solely by verified DIAS Foundation coordinators for manual review—never sold or displayed publicly.',
    lastReviewed: 'Policy 02 · Active Standard',
    order: 2,
    updatedAt: '',
  },
  {
    id: 'policy-material-hosting',
    title: 'Material Hosting and Attribution Policy',
    summary:
      'Defines DIAS Foundation ownership of CS101–CS106 curriculum materials, protects restricted instructor files, and clarifies ETHQ community channel usage.',
    body: 'All foundational cybersecurity curriculum materials (CS101–CS106), portal guides, and governance belong to DIAS Foundation (Douglas Institute of Advanced Studies). Community discussion and weekly study notifications take place inside the associated Elite Terminal HQ (ETHQ) Discord server and WhatsApp updates group. Protected instructor keys, restricted DIAS Google Drive URLs, and private student submissions are never hosted publicly.',
    lastReviewed: 'Policy 03 · Active Standard',
    order: 3,
    updatedAt: '',
  },
  {
    id: 'policy-terms-of-use',
    title: 'Terms of Use',
    summary:
      'Rules governing respectful participation across DIAS Foundation portal resources, the ETHQ Discord server, and the WhatsApp updates group.',
    body: 'Access to student channels (#resources, #assignments) and study packs is granted on a manual-review basis and may be revoked if learners violate safety scope rules, redistribute restricted files, harass peers, or spam channels. Learners agree to follow moderator instructions in Discord and use community channels strictly for constructive foundational study.',
    lastReviewed: 'Policy 04 · Active Standard',
    order: 4,
    updatedAt: '',
  },
  {
    id: 'policy-educational-disclaimer',
    title: 'Educational and Accreditation Disclaimer',
    summary:
      'Independent non-degree foundational study leading to a participation record—not an accredited degree, licence, or industry certification.',
    body: 'The DIAS Foundation cybersecurity study track is an independent foundational educational initiative. Completion of CS101–CS106 checklists and Friday five-part submissions may earn an informal participation record from DIAS Foundation, which does not represent academic credit, government licensing, employment guarantee, or accredited certification from any examining body.',
    lastReviewed: 'Policy 05 · Active Standard',
    order: 5,
    updatedAt: '',
  },
];

export const FOUNDER_EXHIBITS: FounderExhibitItem[] = [
  {
    id: 'founder-exhibit-flier',
    imageUrl: '/assets/aistudio/IMG-20261212-WA0023_f3b1ac3f.jpg',
    title: 'A Brighter Future Is Still Yours — Official Founder Flier & Desk Portrait',
    roleLabel: 'Exhibit 01 · Official Message from the Founder',
    caption:
      'Theodore Douglas seated with the DIAS Knowledge Without Limits emblem, Discipline Creates Freedom cup, and stacked pillars of growth.',
    quoteText:
      "In my 60 plus years on this earth, I've learned that it's never too late to learn, to grow, to reinvent yourself, and to pursue excellence. Knowledge has no age limit, and opportunity is still knocking for those who are willing to answer.",
    writeupParagraphs: [
      'This flagship visual encapsulates the entire philosophy behind the Douglas Institute for Advanced Studies (DIAS Foundation). Framed alongside four foundational volumes—New Skills, Better Opportunities, Greater Purpose, and Brighter Tomorrow—Theodore Douglas addresses learners of every age and starting background directly: intellectual reinvention has no expiration date.',
      'Centered on his laptop lid sits the official DIAS globe crest bearing the motto "Knowledge Without Limits." Backed by international founding bodies and sponsored by international corporate partners, the institute translates this personal manifesto into five concrete commitments: University-Level Curriculum, 100% Online flexibility, Affordable For Everyone tuition access, Real-World Technical Skills, and the assurance that It Is Never Too Late to begin.',
    ],
    highlights: [
      'Official Foundation Motto: Knowledge Without Limits',
      'Five Core Commitments: Rigorous · Practical · Affordable · Online · Ageless',
      'Institutional Vision: Higher Learning · A Brighter Tomorrow',
    ],
  },
  {
    id: 'founder-exhibit-executive',
    imageUrl: '/assets/aistudio/IMG-20261212-WA0022_9fab8787.jpg',
    title: 'Executive Leadership & Global Stewardship',
    roleLabel: 'Exhibit 02 · Academic Governance & International Alignment',
    caption:
      'Official executive portrait of Founder Theodore Douglas representing DIAS Foundation governance and cross-border academic standards.',
    writeupParagraphs: [
      'As Founder and steward of the Douglas Institute for Advanced Studies, Theodore Douglas built DIAS to bridge an enduring gap in modern technical education: university-calibre systems instruction is routinely locked behind prohibitive tuition fees, rigid campus schedules, and intimidating prerequisites.',
      'Working alongside international founding bodies and corporate sponsors, his mandate ensures that DIAS maintains serious engineering rigour—anchored in Linux operating systems, TCP/IP networking, Python automation, and evidence-backed security operations—while remaining welcoming and financially attainable for achievers around the world.',
    ],
    highlights: [
      'Cross-border collaboration with international educational bodies',
      'Sponsor-backed affordability protecting academic depth without high cost',
      'Dedicated governance separating verified coursework from community chatter',
    ],
  },
  {
    id: 'founder-exhibit-mentor',
    imageUrl: '/assets/aistudio/IMG-20261212-WA0021_eee2bfa9.jpg',
    title: 'Discipline Creates Freedom — Systems Thinking First',
    roleLabel: 'Exhibit 03 · Pedagogical Focus & Practical Rigour',
    caption:
      'Studio portrait reflecting Theodore Douglas’s mentor-first insistence on methodical engineering discipline and honest practice.',
    writeupParagraphs: [
      'Across six decades of lived observation and leadership, Theodore Douglas distils technical mastery into a three-word creed displayed beside his workspace: Discipline Creates Freedom. In cybersecurity and advanced computing, true capability does not come from memorizing shortcut scripts—it emerges from understanding how kernels, file permissions, packets, and logs behave under verifiable conditions.',
      'This studio portrait accompanies the curriculum’s practical promise: every student—whether practicing inside a modest Android Termux shell or a full Linux workstation—is held to the same factual standard of repeatable observation, authorised lab boundaries, and structured five-part reflection.',
    ],
    highlights: [
      'Systems-thinking method across OS, networking, logic, and defence',
      'Android Termux and desktop parity so hardware limits never halt growth',
      'Zero vague hype—grounded in documented evidence and responsible practice',
    ],
  },
  {
    id: 'founder-exhibit-morning',
    imageUrl: '/assets/aistudio/IMG-20261212-WA0097_0c025e67.jpg',
    title: 'Every New Morning Is Another Opportunity',
    roleLabel: 'Exhibit 04 · Purpose, Resilience & Ageless Reinvention',
    caption:
      'Sunrise encouragement portrait authored for determined learners balancing work, family, and late-chapter reinvention.',
    quoteText:
      "As Long as God Keeps Waking You Up, You're Not Too Old, And It's Never Too Late. Every new morning is another opportunity to pursue your purpose, fulfill your dreams, and become all that God has called you to be. God Is Not Finished With You Yet!",
    writeupParagraphs: [
      'Technical reinvention requires as much moral courage as analytical focus. Many prospective students hesitate to open a command terminal or re-enter serious study because they fear having started too late in life or having missed earlier institutional doors.',
      'Displayed alongside his formal institute portraits, this sunrise message stands as a direct personal charge from Theodore Douglas to every adult learner, mid-career builder, and quiet self-starter: show up faithfully on Monday, Wednesday, and Friday, protect your focus, and build chapter by chapter into your calling.',
    ],
    highlights: [
      'Designed specifically to welcome returning adult learners and career builders',
      'Flexible Monday · Wednesday · Friday pace respecting real-life duties',
      'Direct message of resilience, dignity, and continuous reinvention',
    ],
  },
];

export const DEFAULT_FOUNDER_MEDIA: MediaAssetItem[] = [
  {
    id: 'founder-exhibit-flier',
    kind: 'founder',
    label: 'Official DIAS Founder Flier — A Brighter Future Is Still Yours',
    caption: FOUNDER_MESSAGE_QUOTE,
    sourceType: 'upload',
    mimeType: 'image/jpeg',
    dataOrUrl: '/assets/aistudio/IMG-20261212-WA0023_f3b1ac3f.jpg',
    width: 1200,
    height: 1500,
    order: 1,
    createdAt: '2026-12-12T00:00:00.000Z',
    createdBy: 'theodouglasjr@gmail.com',
  },
  {
    id: 'founder-exhibit-executive',
    kind: 'founder',
    label: 'Theodore Douglas Jr. — Executive Leadership Portrait',
    caption: 'Founder & Academic Steward · Douglas Institute for Advanced Studies',
    sourceType: 'upload',
    mimeType: 'image/jpeg',
    dataOrUrl: '/assets/aistudio/IMG-20261212-WA0022_9fab8787.jpg',
    width: 1200,
    height: 1500,
    order: 2,
    createdAt: '2026-12-12T00:00:00.000Z',
    createdBy: 'theodouglasjr@gmail.com',
  },
  {
    id: 'founder-exhibit-mentor',
    kind: 'founder',
    label: 'Theodore Douglas Jr. — Discipline Creates Freedom Portrait',
    caption: 'Rigorous systems thinking, evidence-driven practice, and ageless growth.',
    sourceType: 'upload',
    mimeType: 'image/jpeg',
    dataOrUrl: '/assets/aistudio/IMG-20261212-WA0021_eee2bfa9.jpg',
    width: 1200,
    height: 1500,
    order: 3,
    createdAt: '2026-12-12T00:00:00.000Z',
    createdBy: 'theodouglasjr@gmail.com',
  },
  {
    id: 'founder-exhibit-morning',
    kind: 'founder',
    label: 'Every New Morning Is Another Opportunity',
    caption: 'Knowledge has no age limit — your next chapter starts today.',
    sourceType: 'upload',
    mimeType: 'image/jpeg',
    dataOrUrl: '/assets/aistudio/IMG-20261212-WA0097_0c025e67.jpg',
    width: 1200,
    height: 1500,
    order: 4,
    createdAt: '2026-12-12T00:00:00.000Z',
    createdBy: 'theodouglasjr@gmail.com',
  },
];

export const SAFETY_PRINCIPLES: SafetyPrinciple[] = [
  {
    id: 'written-auth',
    title: 'Written Authorisation Before Any Testing',
    summary: 'Never probe, scan, or test external targets without explicit permission.',
    detail:
      'Every exercise across CS101–CS106 is scoped strictly for local environments, Termux user space, or authorised sandboxes. Testing live websites, employer networks, or unapproved servers is strictly prohibited.',
  },
  {
    id: 'isolated-labs',
    title: 'Isolated Safe Learning Environments',
    summary: 'Keep practical experiments contained inside local machines or snapshots.',
    detail:
      'Use dedicated lab directories, Termux containers, virtual machines, or Bandit sandboxes so mistakes remain reversible and never affect personal data or public networks.',
  },
  {
    id: 'evidence-first',
    title: 'Evidence-Based Systems Thinking',
    summary: 'Verify system behaviour with repeatable observations and logs.',
    detail:
      'Record exact inputs, system responses, and log entries before drawing conclusions. The five-part Friday submission reinforces factual precision.',
  },
  {
    id: 'package-boundaries',
    title: 'Respect Protected Materials & Attribution',
    summary: 'Do not redistribute instructor packages, restricted Drive links, or student data.',
    detail:
      'DIAS Foundation materials and ETHQ community channels follow strict hosting and privacy boundaries. Protected evaluation keys, staff moderation channels, and peer submissions stay private.',
  },
];

export const MWF_RHYTHM_GUIDE: Record<
  StudyDayKey,
  {
    dayLabel: string;
    shortLabel: string;
    phaseTitle: string;
    suggestedMinutes: string;
    guidance: string;
  }
> = {
  monday: {
    dayLabel: 'Monday',
    shortLabel: 'Mon',
    phaseTitle: 'Weekly Learning Materials, Objectives & Reading',
    suggestedMinutes: '45–60 min',
    guidance:
      'Review the weekly course guide, objectives, and lecture notes; map system boundaries and ask clarifying questions in Discord #classroom-general.',
  },
  wednesday: {
    dayLabel: 'Wednesday',
    shortLabel: 'Wed',
    phaseTitle: 'Practical Lab, Worked Example & Independent Exercise',
    suggestedMinutes: '60 min',
    guidance:
      'Complete the hands-on lab or worked example safely on your own device (Termux or desktop), recording exact commands and observations in #hands-on-lab.',
  },
  friday: {
    dayLabel: 'Friday',
    shortLabel: 'Fri',
    phaseTitle: 'Review, Checkpoint, Quiz or Assignment Submission',
    suggestedMinutes: '45 min',
    guidance:
      'Complete the weekly checkpoint quiz and post your 5-part assignment summary (Task title, What I did, Evidence, What I learned, One question) in #assignments.',
  },
};

export const FIVE_PART_ASSIGNMENT_FORMAT = [
  {
    step: '01',
    label: 'Task title',
    detail: 'Exact course, week, and exercise or challenge identifier (e.g. CS102 Week 2 DNS Lab).',
  },
  {
    step: '02',
    label: 'What I did',
    detail: 'Brief factual sequence of the safe setup, commands, or checks you ran.',
  },
  {
    step: '03',
    label: 'Evidence',
    detail: 'Sanitised terminal output, verified observation, or local result screenshot (no personal secrets).',
  },
  {
    step: '04',
    label: 'What I learned',
    detail: 'Core systems principle confirmed or misconception corrected during the exercise.',
  },
  {
    step: '05',
    label: 'One question',
    detail: 'One specific follow-up question for peer or coordinator discussion.',
  },
];

export const DISCORD_PUBLIC_CHANNELS = [
  { name: '#welcome', purpose: 'Arrive, review DIAS Foundation orientation, and introduce yourself' },
  { name: '#rules', purpose: 'Authorised practice scope & community conduct standards' },
  { name: '#enroll', purpose: 'Guided enrolment checklist & official application link' },
  { name: '#announcement', purpose: 'MWF study releases and programme updates' },
  { name: '#hands-on-lab', purpose: 'Practical Wednesday lab discussion & troubleshooting' },
  { name: '#classroom-general', purpose: 'Conceptual questions across CS101–CS106' },
  { name: '#iq-challenge', purpose: 'Discrete reasoning & logic problem prompts' },
  { name: '#support', purpose: 'Device setup help (Termux, Python, SSH)' },
  { name: '#faq', purpose: 'Quick answers to recurring study & schedule questions' },
];

export const DISCORD_STUDENT_CHANNELS = [
  {
    name: '#resources',
    purpose: 'Approved weekly guides, lecture notes, and student package drops after enrolment verification',
  },
  {
    name: '#assignments',
    purpose: 'Friday 5-part assignment submissions and structured coordinator feedback',
  },
  {
    name: '#voice-live-class',
    purpose: 'Historical voice room retained on server; no active live classes are scheduled for now',
  },
];

export const ENROLMENT_STEPS = [
  {
    step: '1',
    title: 'Review readiness',
    detail: 'Confirm device access (Android/Termux or desktop), MWF independent pace, and authorised practice rules.',
  },
  {
    step: '2',
    title: 'Join ETHQ Discord',
    detail: 'Enter the public ETHQ Discord community server and review #welcome and #rules.',
  },
  {
    step: '3',
    title: 'Read rules & complete application',
    detail: 'Submit the official DIAS Foundation Enrolment Google Form accurately.',
  },
  {
    step: '4',
    title: 'Await manual review',
    detail: 'Coordinators verify applications manually; no automatic access or fixed review time is promised.',
  },
  {
    step: '5',
    title: 'Receive approved student access',
    detail: 'Once approved, student-only Discord channels (#resources, #assignments) become accessible.',
  },
  {
    step: '6',
    title: 'Complete device & lab setup',
    detail: 'Configure Termux, Python, or local sandbox tools before starting the current MWF block.',
  },
];

export const ONBOARDING_CHECKLIST_ITEMS = [
  {
    id: 'authorised-practice',
    label:
      'I agree to practice cybersecurity strictly in isolated, authorised environments and never test unapproved systems.',
  },
  {
    id: 'mwf-rhythm',
    label:
      'I understand DIAS Foundation delivers independent Monday, Wednesday, and Friday study with no live classes scheduled for now.',
  },
  {
    id: 'device-readiness',
    label:
      'I have an Android phone (Termux-capable) or desktop/laptop to follow materials and post 5-part submissions.',
  },
  {
    id: 'material-respect',
    label:
      'I respect DIAS Foundation material boundaries and will not redistribute protected instructor files or claim accredited degrees.',
  },
];

export const PROGRAMME_ASSET_INVENTORY: AssetInventoryItem[] = [
  {
    id: 'cs101-pkg',
    asset: 'CS101 — Computing, Operating Systems and Linux',
    purpose: 'Study guide, Linux commands reference, Bandit setup & Termux setup overview',
    accessLevel: 'Public',
    availability: 'Overview public · Protected study sheets inside Student Portal',
    location: 'CS101 Course & Library',
  },
  {
    id: 'cs102-pkg',
    asset: 'CS102 — Networking and Network Security',
    purpose: 'Lecture notes, Week 1 & Week 2 guides, and defensive network checks',
    accessLevel: 'Student / Invited',
    availability: 'Accessible to approved learners in Student Portal & ETHQ Discord',
    location: 'CS102 Course & Portal',
  },
  {
    id: 'cs103-pkg',
    asset: 'CS103 — Programming, Python and Automation',
    purpose: 'Portable Python scripting guides and defensive parsing exercises',
    accessLevel: 'Student / Invited',
    availability: 'Accessible to approved learners in Student Portal',
    location: 'CS103 Course Page',
  },
  {
    id: 'cs104-106-pkg',
    asset: 'CS104, CS105 & CS106 Foundational Track',
    purpose: 'SecOps/Detection, Quantitative/Discrete Foundations, Applied Integration',
    accessLevel: 'Student / Invited',
    availability: 'Sequential units accessed inside verified Student Portal',
    location: 'Courses (CS104–CS106)',
  },
  {
    id: 'core-pathways',
    asset: 'CS201–CS208 Future Pathway Overview',
    purpose: 'Planned post-foundation specialisation tracks for future study progression',
    accessLevel: 'Public',
    availability: 'Overview only · Enquiries open via Jadai Studios',
    location: 'Foundation Future Pathways',
  },
  {
    id: 'instructor-keys',
    asset: 'Protected Answer Keys & Restricted Materials',
    purpose: 'Instructor evaluation guides and private learner submissions',
    accessLevel: 'Restricted',
    availability: 'Strictly excluded from public pages',
    location: 'Restricted',
  },
  {
    id: 'discord-group',
    asset: 'ETHQ Discord Server (Student Community)',
    purpose: 'Community channels and peer discussion workspace separate from DIAS governance',
    accessLevel: 'Student / Invited',
    availability: 'Invite available after readiness confirmation on Enquiries',
    location: 'Enquiries & ETHQ Community',
  },
  {
    id: 'whatsapp-group',
    asset: 'ETHQ WhatsApp Updates Group',
    purpose: 'MWF study cadence notifications and community notices',
    accessLevel: 'Student / Invited',
    availability: 'Invite available after readiness confirmation on Enquiries',
    location: 'Enquiries & ETHQ Community',
  },
];
