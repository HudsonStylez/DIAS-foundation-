import {
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Expand,
  FileSearch,
  Lock,
  Minimize2,
  Network,
  Route,
  ShieldAlert,
  Terminal,
  TerminalSquare,
  X,
} from 'lucide-react';
import React, { useRef, useState } from 'react';
import { useStudy } from '../context/StudyContext';
import {
  CAROUSEL_CLOUD_IMAGE,
  CAROUSEL_FORENSICS_IMAGE,
  CAROUSEL_NETWORK_IMAGE,
  CAROUSEL_SOC_IMAGE,
} from '../data/knowledgePack';
import { TermuxMatrixCanvas } from './TermuxMatrixCanvas';

interface SceneMeta {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  purpose: string;
  icon: React.ReactNode;
}

const SCENES: SceneMeta[] = [
  {
    id: 'terminal-rain',
    code: 'SCENE A',
    title: 'Terminal Rain',
    subtitle: 'Command-Line Atmosphere & Shell Streams',
    purpose:
      'Illustrates the monospaced terminal environment where learners inspect standard output, pipe text streams, and read system diagnostics without GUI overhead.',
    icon: <Terminal className="h-3.5 w-3.5" />,
  },
  {
    id: 'network-intel',
    code: 'SCENE B',
    title: 'Network Intelligence',
    subtitle: 'Nodes, Routers & Trust Boundaries',
    purpose:
      'Visualises how devices, NAT routers, firewalls, and local lab subnets separate untrusted public traffic from self-owned environments.',
    icon: <Network className="h-3.5 w-3.5" />,
  },
  {
    id: 'soc-ops',
    code: 'SCENE C',
    title: 'Security Operations',
    subtitle: 'Simulated Analyst Triage Console',
    purpose:
      'Demonstrates how defenders prioritise telemetry alerts by severity and verification evidence. All entries below are synthetic training demonstrations.',
    icon: <ShieldAlert className="h-3.5 w-3.5" />,
  },
  {
    id: 'packet-journey',
    code: 'SCENE D',
    title: 'Packet Journey',
    subtitle: 'DNS Resolution, IP Routing & TCP Handshake',
    purpose:
      'Breaks down the step-by-step protocol sequence required before an encrypted TLS/HTTPS page ever renders in your browser.',
    icon: <Route className="h-3.5 w-3.5" />,
  },
  {
    id: 'linux-env',
    code: 'SCENE E',
    title: 'Linux Environment',
    subtitle: 'Safe Command Syntax & Argument Breakdown',
    purpose:
      'Teaches why understanding flags, target paths, and permissions prevents dangerous blind copy-pasting in Linux or Termux.',
    icon: <TerminalSquare className="h-3.5 w-3.5" />,
  },
  {
    id: 'python-auto',
    code: 'SCENE F',
    title: 'Python Automation',
    subtitle: 'Structured Input, Parsing & Summary Output',
    purpose:
      'Shows how small readable Python scripts transform messy plain-text logs into auditable reports for CS103 & CS104.',
    icon: <Code2 className="h-3.5 w-3.5" />,
  },
  {
    id: 'digital-forensics',
    code: 'SCENE G',
    title: 'Digital Forensics',
    subtitle: 'Evidence Hashing & Chain-of-Custody Workflow',
    purpose:
      'Demonstrates the strict five-stage discipline used to preserve volatile evidence and prove cryptographic integrity before inspection.',
    icon: <FileSearch className="h-3.5 w-3.5" />,
  },
  {
    id: 'cloud-security',
    code: 'SCENE H',
    title: 'Cloud Security',
    subtitle: 'Identity, Storage & Network Boundary Controls',
    purpose:
      'Compares a properly isolated least-privilege cloud deployment against common configuration mistakes such as public object storage.',
    icon: <Cloud className="h-3.5 w-3.5" />,
  },
];

const TOPOLOGY_NODES = [
  {
    id: 'termux',
    label: 'Android / Termux Host',
    zone: 'Self-Owned Device Zone',
    detail: 'Runs local shell, Python scripts, and nslookup/curl checks strictly within userland sandbox.',
    x: 56,
    y: 95,
  },
  {
    id: 'router',
    label: 'Home / Lab Router NAT',
    zone: 'Internal Perimeter',
    detail: 'Assigns RFC 1918 private addressing (e.g., 192.168.1.x) and isolates LAN devices from unsolicited inbound traffic.',
    x: 175,
    y: 52,
  },
  {
    id: 'firewall',
    label: 'Stateful Packet Filter',
    zone: 'Trust Boundary Control',
    detail: 'Permits established outbound HTTPS/DNS responses while blocking unexpected listening ports.',
    x: 295,
    y: 95,
  },
  {
    id: 'sandbox',
    label: 'Isolated Lab VM',
    zone: 'Host-Only Practice Network',
    detail: 'Practise packet captures and service hardening offline without touching any third-party host.',
    x: 175,
    y: 142,
  },
];

const SOC_DEMO_ALERTS = [
  {
    id: 'DEMO-01',
    severity: 'Medium',
    title: 'Synthetic Demo: Repeated Local SSH Auth Failures (127.0.0.1)',
    source: 'Simulated auth.log replay',
    action: 'Inspect source IP, confirm loopback test harness, verify key-only SSH config.',
  },
  {
    id: 'DEMO-02',
    severity: 'Low',
    title: 'Synthetic Demo: Unresolved NXDOMAIN Burst on Test Resolver',
    source: 'Simulated DNS lab trace',
    action: 'Check resolver typo in student Python script before escalating as malicious.',
  },
  {
    id: 'DEMO-03',
    severity: 'High',
    title: 'Synthetic Demo: Public Read ACL Detected on Staging Bucket Config',
    source: 'Simulated cloud audit JSON',
    action: 'Revoke public read ACL immediately and enforce least-privilege IAM role.',
  },
];

const PACKET_STEPS = [
  {
    step: '1. DNS Lookup',
    protocol: 'UDP / TCP Port 53',
    summary:
      'Client queries local recursive resolver to map human-readable hostname (example.com) to an IPv4/IPv6 address.',
    artifact: 'Query: A example.com -> Answer: 93.184.216.34 (TTL 300s)',
  },
  {
    step: '2. IP Routing',
    protocol: 'Layer 3 IP Packet',
    summary:
      'Operating system consults routing table and forwards packet to default gateway toward the destination Autonomous System.',
    artifact: 'Header: Src 192.168.1.14 -> Dst 93.184.216.34 · TTL 64',
  },
  {
    step: '3. TCP 3-Way Handshake',
    protocol: 'SYN -> SYN-ACK -> ACK',
    summary:
      'Client and server synchronise initial sequence numbers on destination port 443 to establish a reliable byte stream.',
    artifact: 'Seq=1001 Flags=[SYN] -> Seq=4200 Ack=1002 [SYN,ACK] -> [ACK]',
  },
  {
    step: '4. TLS & HTTP Payload',
    protocol: 'TLS 1.3 + HTTPS',
    summary:
      'Server presents X.509 certificate chain, session keys are negotiated via ECDHE, and encrypted HTTP GET request proceeds.',
    artifact: 'GET / HTTP/1.1 inside authenticated AEAD cipher tunnel',
  },
];

const LINUX_EXAMPLES = [
  {
    cmd: 'ls -la ~/dias-labs',
    purpose: 'Lists all visible and hidden files with permissions, owner, byte size, and modification timestamps.',
    breakdown: '-l (long format metadata) · -a (show dotfiles starting with .)',
  },
  {
    cmd: 'chmod 640 report.txt',
    purpose: 'Sets owner read/write (6), group read-only (4), and blocks all access for other accounts (0).',
    breakdown: 'Avoids chmod 777; upholds least-privilege file boundaries.',
  },
  {
    cmd: 'grep -in "error" sample.log',
    purpose: 'Searches sample.log case-insensitively and prints matching line numbers for rapid triage.',
    breakdown: '-i (ignore case) · -n (print 1-based line numbers)',
  },
  {
    cmd: 'sha256sum artifact.tar.gz',
    purpose: 'Generates a 64-hex-character cryptographic digest to prove an archive has not been altered.',
    breakdown: 'Compare pre-copy and post-copy digests before lab grading.',
  },
];

const PYTHON_PIPELINES = [
  {
    label: 'Auth Log Summary',
    input: 'Jul 10 Failed password for testuser\nJul 10 Failed password for testuser\nJul 10 Accepted publickey for student',
    logic: 'for line in lines:\n    if "Failed password" in line:\n        failures += 1',
    output: 'Total lines read: 3\nFailed auth events: 2\nAccepted logins: 1',
  },
  {
    label: 'DNS Domain Counter',
    input: 'A dias.example.org\nAAAA dias.example.org\nA docs.example.org',
    logic: 'counts = Counter(line.split()[1] for line in lines)',
    output: "dias.example.org: 2 queries\ndocs.example.org: 1 query",
  },
];

const FORENSICS_STAGES = [
  {
    stage: '01. Identify & Isolate',
    detail: 'Scope the affected lab VM or file directory without altering running timestamps unnecessarily.',
  },
  {
    stage: '02. Volatile Capture',
    detail: 'Capture open sockets and memory state before powering down or rebooting the system.',
  },
  {
    stage: '03. Cryptographic Hash',
    detail: 'Compute SHA-256 checksums immediately and record them in the immutable evidence log.',
  },
  {
    stage: '04. Read-Only Analysis',
    detail: 'Inspect working copies only—never run destructive commands against original evidence files.',
  },
  {
    stage: '05. Chain-of-Custody Report',
    detail: 'Document timestamps, tools used, hash matches, and reproducible findings.',
  },
];

interface InteractiveVisualGalleryProps {
  teaserMode?: boolean;
}

export function InteractiveVisualGallery({
  teaserMode = false,
}: InteractiveVisualGalleryProps) {
  const { liteMode, matrixPaused, isApprovedLearner, navigate } = useStudy();
  const [activeIdx, setActiveIdx] = useState(0);
  const [immersiveOpen, setImmersiveOpen] = useState(false);

  // Per-scene interactive states
  const [rainMode, setRainMode] = useState<'standard' | 'dense'>('standard');
  const [selectedNodeId, setSelectedNodeId] = useState('router');
  const [socSeverityFilter, setSocSeverityFilter] = useState<'All' | 'High' | 'Medium' | 'Low'>('All');
  const [packetStepIdx, setPacketStepIdx] = useState(0);
  const [linuxCmdIdx, setLinuxCmdIdx] = useState(0);
  const [pythonIdx, setPythonIdx] = useState(0);
  const [forensicsIdx, setForensicsIdx] = useState(0);
  const [cloudHardened, setCloudHardened] = useState(true);

  // Touch swipe state
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef(0);

  const goTo = (idx: number) => {
    const wrapped = (idx + SCENES.length) % SCENES.length;
    setActiveIdx(wrapped);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchDeltaX.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    touchDeltaX.current = (e.touches[0]?.clientX ?? 0) - touchStartX.current;
  };

  const handleTouchEnd = () => {
    if (Math.abs(touchDeltaX.current) >= 48) {
      if (touchDeltaX.current < 0) goTo(activeIdx + 1);
      else goTo(activeIdx - 1);
    }
    touchStartX.current = null;
    touchDeltaX.current = 0;
  };

  const activeScene = SCENES[activeIdx];
  const selectedNode =
    TOPOLOGY_NODES.find((n) => n.id === selectedNodeId) ?? TOPOLOGY_NODES[0];
  const filteredAlerts =
    socSeverityFilter === 'All'
      ? SOC_DEMO_ALERTS
      : SOC_DEMO_ALERTS.filter((a) => a.severity === socSeverityFilter);
  const activePacket = PACKET_STEPS[packetStepIdx];
  const activeLinux = LINUX_EXAMPLES[linuxCmdIdx];
  const activePython = PYTHON_PIPELINES[pythonIdx];
  const activeForensics = FORENSICS_STAGES[forensicsIdx];

  const isLockedTeaserScene =
    teaserMode &&
    !isApprovedLearner &&
    (activeScene.id === 'python-auto' ||
      activeScene.id === 'digital-forensics' ||
      activeScene.id === 'cloud-security');

  const renderSceneVisual = () => {
    if (isLockedTeaserScene) {
      return (
        <div className="h-[300px] sm:h-[340px] rounded-xl border border-amber-500/35 bg-[#060911] p-6 flex flex-col items-center justify-center text-center text-white space-y-4">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/35 bg-amber-400/10 text-amber-300">
            <Lock className="h-6 w-6" />
          </div>
          <div className="max-w-md space-y-1.5">
            <p className="font-mono text-xs font-semibold text-amber-300">
              {activeScene.code} · PROTECTED LEARNING LAB SCENE
            </p>
            <h4 className="font-display text-lg font-bold text-white">
              {activeScene.title} — {activeScene.subtitle}
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Scenes F–H contain applied Python automation, forensics workflow,
              and cloud IAM boundary labs unlocked for verified DIAS students.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setImmersiveOpen(false);
                navigate('portal');
              }}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#00FF66] hover:bg-[#10B981] px-4 text-xs font-semibold text-[#020503]"
            >
              <span>Unlock Full Lab Scenes in Student Portal</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setImmersiveOpen(false);
                navigate('enquiries');
              }}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/20 px-4 text-xs font-semibold text-slate-200 hover:bg-white/10"
            >
              <span>Course Enquiries</span>
            </button>
          </div>
        </div>
      );
    }

    switch (activeScene.id) {
      case 'terminal-rain':
        return (
          <div className="relative h-[300px] sm:h-[340px] rounded-xl overflow-hidden border border-[#00FF66]/30 bg-[#020503] flex flex-col justify-between">
            <div className="pointer-events-none absolute inset-0">
              <TermuxMatrixCanvas
                variant={rainMode === 'dense' ? 'terminal' : 'ambient'}
                paused={matrixPaused}
                liteMode={liteMode}
                theme="dark"
                className="h-full w-full"
              />
            </div>
            <div className="termux-scanlines pointer-events-none absolute inset-0" />
            <div className="relative z-10 flex items-center justify-between border-b border-[#00FF66]/20 bg-black/70 px-4 py-2.5">
              <span className="font-mono text-xs text-[#00FF66]">
                termux@dias:~/matrix-stream
              </span>
              <div className="inline-flex rounded-lg border border-white/15 bg-black/60 p-0.5 text-[11px] font-mono">
                <button
                  type="button"
                  onClick={() => setRainMode('standard')}
                  className={`rounded-md px-2.5 py-1 ${
                    rainMode === 'standard'
                      ? 'bg-[#00FF66]/20 text-[#00FF66] font-semibold'
                      : 'text-slate-300'
                  }`}
                >
                  Ambient
                </button>
                <button
                  type="button"
                  onClick={() => setRainMode('dense')}
                  className={`rounded-md px-2.5 py-1 ${
                    rainMode === 'dense'
                      ? 'bg-[#00FF66]/20 text-[#00FF66] font-semibold'
                      : 'text-slate-300'
                  }`}
                >
                  Dense Shell
                </button>
              </div>
            </div>
            <div className="relative z-10 p-4 bg-black/70 border-t border-[#00FF66]/20 font-mono text-xs text-[#E8ECF3] space-y-1">
              <p className="text-[#00FF66]">$ echo &quot;Input -&gt; Pipe -&gt; Verify&quot;</p>
              <p className="text-[#9AA6B8]">
                Every UNIX tool does one small job cleanly—chain standard output
                with pipes instead of guessing blindly.
              </p>
            </div>
          </div>
        );

      case 'network-intel':
        return (
          <div className="relative h-[300px] sm:h-[340px] rounded-xl overflow-hidden border border-cyan-500/30 bg-[#050A12] flex flex-col justify-between">
            <img
              src={CAROUSEL_NETWORK_IMAGE}
              alt="Network topology illustration showing devices and routers"
              className="absolute inset-0 h-full w-full object-cover opacity-30"
            />
            <div className="relative z-10 p-3 flex-1 flex flex-col justify-between">
              <p className="font-mono text-[11px] text-cyan-300">
                Click a network node to inspect its trust boundary:
              </p>
              <svg viewBox="0 0 360 185" className="w-full h-44">
                <line x1="56" y1="95" x2="175" y2="52" stroke="#06B6D4" strokeWidth="2" />
                <line x1="175" y1="52" x2="295" y2="95" stroke="#00FF66" strokeWidth="2" />
                <line x1="175" y1="52" x2="175" y2="142" stroke="#C9A84C" strokeWidth="1.8" strokeDasharray="4 4" />
                {TOPOLOGY_NODES.map((n) => {
                  const active = n.id === selectedNode.id;
                  return (
                    <g
                      key={n.id}
                      onClick={() => setSelectedNodeId(n.id)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r={active ? 22 : 18}
                        fill={active ? '#06B6D4' : '#0A0F13'}
                        stroke={active ? '#00FF66' : '#06B6D4'}
                        strokeWidth={active ? 2.5 : 1.5}
                      />
                      <text
                        x={n.x}
                        y={n.y + 34}
                        textAnchor="middle"
                        fill="#E8ECF3"
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        {n.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <div className="rounded-xl bg-black/75 border border-white/15 p-3 text-xs text-white">
                <span className="font-mono text-cyan-300 font-semibold">
                  {selectedNode.label} · {selectedNode.zone}
                </span>
                <p className="mt-1 text-slate-300">{selectedNode.detail}</p>
              </div>
            </div>
          </div>
        );

      case 'soc-ops':
        return (
          <div className="relative h-[300px] sm:h-[340px] rounded-xl overflow-hidden border border-amber-500/35 bg-[#05080F] flex flex-col justify-between">
            <img
              src={CAROUSEL_SOC_IMAGE}
              alt="Simulated Security Operations interface backdrop"
              className="absolute inset-0 h-full w-full object-cover opacity-25"
            />
            <div className="relative z-10 p-4 flex-1 flex flex-col justify-between gap-2 overflow-y-auto">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-amber-300">
                  SIMULATED DEMONSTRATION — SYNTHETIC TRAINING ALERTS
                </span>
                <div className="inline-flex gap-1 font-mono text-[11px]">
                  {(['All', 'High', 'Medium', 'Low'] as const).map((sev) => (
                    <button
                      key={sev}
                      type="button"
                      onClick={() => setSocSeverityFilter(sev)}
                      className={`rounded-md px-2 py-1 ${
                        socSeverityFilter === sev
                          ? 'bg-amber-400 text-slate-950 font-bold'
                          : 'bg-black/60 text-slate-300 border border-white/15'
                      }`}
                    >
                      {sev}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                {filteredAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="rounded-xl border border-white/15 bg-black/75 p-3 text-xs"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-amber-300 font-bold">
                        {alert.id} · {alert.severity}
                      </span>
                      <span className="text-slate-400">{alert.source}</span>
                    </div>
                    <p className="mt-1 font-semibold text-white">{alert.title}</p>
                    <p className="mt-0.5 text-slate-300">Triage: {alert.action}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'packet-journey':
        return (
          <div className="h-[300px] sm:h-[340px] rounded-xl border border-cyan-500/30 bg-[#060B12] p-4 flex flex-col justify-between text-white">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {PACKET_STEPS.map((st, idx) => (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => setPacketStepIdx(idx)}
                  className={`rounded-xl border p-2.5 text-left transition-colors ${
                    idx === packetStepIdx
                      ? 'border-cyan-400 bg-cyan-500/20'
                      : 'border-white/10 bg-white/5 hover:bg-white/10'
                  }`}
                >
                  <span className="block font-mono text-[11px] font-bold text-cyan-300">
                    {st.step}
                  </span>
                  <span className="mt-0.5 block text-[10px] text-slate-400 truncate">
                    {st.protocol}
                  </span>
                </button>
              ))}
            </div>

            <div className="rounded-xl border border-white/15 bg-black/50 p-4 space-y-2.5">
              <p className="font-mono text-xs font-bold text-[#00FF66]">
                {activePacket.step} ({activePacket.protocol})
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-200">
                {activePacket.summary}
              </p>
              <div className="rounded-lg bg-[#020503] border border-[#00FF66]/25 px-3 py-2 font-mono text-xs text-[#00FF66]">
                {activePacket.artifact}
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Stage {packetStepIdx + 1} of 4</span>
              <button
                type="button"
                onClick={() => setPacketStepIdx((prev) => (prev + 1) % 4)}
                className="text-cyan-300 hover:underline"
              >
                Advance Hop -&gt;
              </button>
            </div>
          </div>
        );

      case 'linux-env':
        return (
          <div className="h-[300px] sm:h-[340px] rounded-xl border border-[#00FF66]/30 bg-[#020503] p-4 flex flex-col justify-between text-white">
            <div className="flex flex-wrap gap-1.5">
              {LINUX_EXAMPLES.map((ex, idx) => (
                <button
                  key={ex.cmd}
                  type="button"
                  onClick={() => setLinuxCmdIdx(idx)}
                  className={`rounded-lg px-2.5 py-1.5 font-mono text-xs transition-colors ${
                    idx === linuxCmdIdx
                      ? 'bg-[#00FF66] text-[#020503] font-bold'
                      : 'bg-white/10 text-slate-200 hover:bg-white/15'
                  }`}
                >
                  {ex.cmd.split(' ')[0]}
                </button>
              ))}
            </div>

            <div className="rounded-xl border border-[#00FF66]/25 bg-black/70 p-4 space-y-2.5 font-mono">
              <p className="text-sm text-[#00FF66]">$ {activeLinux.cmd}</p>
              <p className="font-sans text-xs sm:text-sm text-slate-200 leading-relaxed">
                {activeLinux.purpose}
              </p>
              <p className="text-xs text-cyan-300">
                Flags &amp; Scope: {activeLinux.breakdown}
              </p>
            </div>

            <p className="text-[11px] font-mono text-slate-400">
              Safe practice display · Verified argument explanations before running commands
            </p>
          </div>
        );

      case 'python-auto':
        return (
          <div className="h-[300px] sm:h-[340px] rounded-xl border border-cyan-500/30 bg-[#070B14] p-4 flex flex-col justify-between text-white">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-cyan-300">
                INPUT -&gt; PYTHON LOGIC -&gt; AUDITABLE OUTPUT
              </span>
              <div className="inline-flex gap-1.5">
                {PYTHON_PIPELINES.map((p, idx) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setPythonIdx(idx)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                      idx === pythonIdx
                        ? 'bg-cyan-500 text-slate-950'
                        : 'bg-white/10 text-slate-300'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-[11px]">
              <div className="rounded-xl border border-white/15 bg-black/55 p-3 space-y-1">
                <span className="text-slate-400">1. Input File</span>
                <pre className="whitespace-pre-wrap text-slate-200 leading-relaxed">
                  {activePython.input}
                </pre>
              </div>
              <div className="rounded-xl border border-cyan-500/30 bg-black/55 p-3 space-y-1">
                <span className="text-cyan-300">2. Script Logic</span>
                <pre className="whitespace-pre-wrap text-cyan-100 leading-relaxed">
                  {activePython.logic}
                </pre>
              </div>
              <div className="rounded-xl border border-[#00FF66]/30 bg-black/55 p-3 space-y-1">
                <span className="text-[#00FF66]">3. Output Summary</span>
                <pre className="whitespace-pre-wrap text-[#00FF66] leading-relaxed">
                  {activePython.output}
                </pre>
              </div>
            </div>

            <p className="text-[11px] text-slate-400">
              CS103 &amp; CS104 focus on deterministic parsing scripts with readable outputs.
            </p>
          </div>
        );

      case 'digital-forensics':
        return (
          <div className="relative h-[300px] sm:h-[340px] rounded-xl overflow-hidden border border-[#C9A84C]/35 bg-[#06090F] flex flex-col justify-between text-white">
            <img
              src={CAROUSEL_FORENSICS_IMAGE}
              alt="Digital forensics workstation and evidence chain schematic"
              className="absolute inset-0 h-full w-full object-cover opacity-30"
            />
            <div className="relative z-10 p-4 flex-1 flex flex-col justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {FORENSICS_STAGES.map((st, idx) => (
                  <button
                    key={st.stage}
                    type="button"
                    onClick={() => setForensicsIdx(idx)}
                    className={`rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-semibold ${
                      idx === forensicsIdx
                        ? 'bg-[#C9A84C] text-slate-950'
                        : 'bg-black/70 text-slate-200 border border-white/15'
                    }`}
                  >
                    {st.stage}
                  </button>
                ))}
              </div>

              <div className="rounded-xl bg-black/80 border border-[#C9A84C]/35 p-4 space-y-2">
                <p className="font-mono text-xs font-bold text-[#C9A84C]">
                  {activeForensics.stage}
                </p>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {activeForensics.detail}
                </p>
              </div>

              <p className="font-mono text-[11px] text-slate-300">
                Chain-of-Custody Principle · Always work on verified copies, never originals
              </p>
            </div>
          </div>
        );

      case 'cloud-security':
      default:
        return (
          <div className="relative h-[300px] sm:h-[340px] rounded-xl overflow-hidden border border-cyan-500/30 bg-[#050912] flex flex-col justify-between text-white">
            <img
              src={CAROUSEL_CLOUD_IMAGE}
              alt="Cloud security IAM and storage boundary diagram"
              className="absolute inset-0 h-full w-full object-cover opacity-30"
            />
            <div className="relative z-10 p-4 flex-1 flex flex-col justify-between gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-cyan-300">
                  CLOUD BOUNDARY POSTURE INSPECTOR
                </span>
                <div className="inline-flex rounded-lg border border-white/15 bg-black/70 p-0.5 text-[11px] font-mono">
                  <button
                    type="button"
                    onClick={() => setCloudHardened(true)}
                    className={`rounded-md px-2.5 py-1 ${
                      cloudHardened
                        ? 'bg-[#00FF66]/20 text-[#00FF66] font-bold'
                        : 'text-slate-300'
                    }`}
                  >
                    Least-Privilege
                  </button>
                  <button
                    type="button"
                    onClick={() => setCloudHardened(false)}
                    className={`rounded-md px-2.5 py-1 ${
                      !cloudHardened
                        ? 'bg-rose-500/25 text-rose-300 font-bold'
                        : 'text-slate-300'
                    }`}
                  >
                    Misconfigured
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="rounded-xl bg-black/80 border border-white/15 p-3 space-y-1">
                  <span className="font-mono text-[11px] text-cyan-300">
                    Identity &amp; IAM
                  </span>
                  <p className="text-slate-200">
                    {cloudHardened
                      ? 'Verified MFA + scoped per-role permissions with audit logs.'
                      : 'Shared wildcard (*) admin token exposed across CI scripts.'}
                  </p>
                </div>
                <div className="rounded-xl bg-black/80 border border-white/15 p-3 space-y-1">
                  <span className="font-mono text-[11px] text-emerald-300">
                    Network Perimeter
                  </span>
                  <p className="text-slate-200">
                    {cloudHardened
                      ? 'Database sits in private subnet; only TLS 443 gateway exposed.'
                      : 'Database port open to 0.0.0.0/0 on public cloud interface.'}
                  </p>
                </div>
                <div className="rounded-xl bg-black/80 border border-white/15 p-3 space-y-1">
                  <span className="font-mono text-[11px] text-[#C9A84C]">
                    Storage &amp; Keys
                  </span>
                  <p className="text-slate-200">
                    {cloudHardened
                      ? 'Private buckets with KMS encryption at rest and no secrets in repo.'
                      : 'Public directory listing enabled and config committed to Git.'}
                  </p>
                </div>
              </div>

              <p className="font-mono text-[11px] text-slate-300">
                Inspecting IAM, network ingress, and storage controls prevents majority of cloud exposures.
              </p>
            </div>
          </div>
        );
    }
  };

  const renderCarouselBody = (inModal = false) => (
    <div
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') goTo(activeIdx + 1);
        if (e.key === 'ArrowLeft') goTo(activeIdx - 1);
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="space-y-4 outline-none"
    >
      {/* Header row of active slide */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-700 dark:text-[#00FF66]">
            {activeScene.icon}
            <span>
              {activeScene.code} ({activeIdx + 1} / {SCENES.length})
            </span>
          </p>
          <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
            {activeScene.title} — {activeScene.subtitle}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goTo(activeIdx - 1)}
            aria-label="Previous interactive scene"
            className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl border border-slate-200 dark:border-white/15 bg-white/70 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => goTo(activeIdx + 1)}
            aria-label="Next interactive scene"
            className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl border border-slate-200 dark:border-white/15 bg-white/70 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          {!inModal && (
            <button
              type="button"
              onClick={() => setImmersiveOpen(true)}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/10 hover:bg-cyan-500/20 px-3.5 text-xs font-semibold text-cyan-800 dark:text-cyan-300"
            >
              <Expand className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Immersive Mode</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Interactive Scene Canvas */}
      {renderSceneVisual()}

      {/* Purpose Explanation Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-white/5 px-4 py-3 text-xs sm:text-sm">
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
          <strong className="text-slate-950 dark:text-white">Purpose: </strong>
          {activeScene.purpose}
        </p>
        <button
          type="button"
          onClick={() => {
            setImmersiveOpen(false);
            navigate('portal', null, 'knowledge');
          }}
          className="inline-flex min-h-[36px] items-center gap-1 font-semibold text-cyan-700 dark:text-[#00FF66] hover:underline shrink-0"
        >
          <span>Explore Related Docs</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Slide Dot Indicators + Clickable Thumbnail Strip */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-center gap-2" role="tablist" aria-label="Scene slide dots">
          {SCENES.map((sc, idx) => (
            <button
              key={sc.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              aria-label={`Select ${sc.title}`}
              onClick={() => goTo(idx)}
              className={`h-1.5 rounded-sm transition-all ${
                idx === activeIdx
                  ? 'w-7 bg-cyan-600 dark:bg-[#00FF66]'
                  : 'w-2.5 bg-slate-300 dark:bg-white/20 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {SCENES.map((sc, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => goTo(idx)}
                className={`min-w-[138px] rounded-xl border px-3 py-2 text-left transition-colors shrink-0 ${
                  active
                    ? 'border-cyan-500 bg-cyan-500/12 text-slate-950 dark:text-white'
                    : 'border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-white/10'
                }`}
              >
                <span className="block font-mono text-[10px] font-bold text-cyan-700 dark:text-cyan-400">
                  {sc.code}
                </span>
                <span className="mt-0.5 block text-xs font-semibold truncate">
                  {sc.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="visual-gallery"
      aria-label="Interactive visual experience gallery"
      className="py-8 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold text-cyan-700 dark:text-[#00FF66]">
              02. Interactive Visual Experience (8 Scenes)
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#E8ECF3]">
              Technical Systems Gallery
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-slate-600 dark:text-[#9AA6B8]">
            Swipe horizontally or pick a thumbnail to inspect terminal streams,
            network trust boundaries, SOC triage demos, packet handshakes, Linux,
            Python, forensics, and cloud controls.
          </p>
        </div>

        <div className="glass-surface rounded-2xl p-5 sm:p-6">
          {renderCarouselBody(false)}
        </div>
      </div>

      {/* Fullscreen Immersive Gallery Mode Modal with persistent return header */}
      {immersiveOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Immersive Technical Visual Gallery"
          className="fixed inset-0 z-50 flex flex-col bg-[#05070D]/95 backdrop-blur-lg text-[#E8ECF3] overflow-y-auto"
        >
          <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-white/10 bg-[#05070D]/90 px-4 sm:px-8 py-3">
            <span className="font-serif-display text-base font-bold text-white">
              DIAS Foundation — Immersive Visual Lab
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setImmersiveOpen(false)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 hover:bg-white/20 px-4 text-xs font-semibold text-white"
              >
                <Minimize2 className="h-3.5 w-3.5" />
                <span>Return to Portal</span>
              </button>
              <button
                type="button"
                onClick={() => setImmersiveOpen(false)}
                aria-label="Close immersive gallery"
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-white/15 bg-white/5 hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mx-auto w-full max-w-5xl flex-1 p-4 sm:p-8 flex flex-col justify-center">
            {renderCarouselBody(true)}
          </div>
        </div>
      )}
    </section>
  );
}
