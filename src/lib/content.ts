// ── CX Network content model (spec §6: all copy lives here) ──────
import {
  Radar,
  ShieldCheck,
  Cloud,
  ClipboardCheck,
  Siren,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  id: string;
  index: string;
  title: string;
  blurb: string;
  description: string[];
  included: string[];
  metric: { value: string; label: string };
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    id: "mdr",
    index: "01",
    title: "Managed Detection & Response",
    blurb: "24/7 monitoring, triage, and containment by analysts who never blink.",
    description: [
      "Continuous coverage across endpoint, network, identity, and cloud telemetry — correlated in one operating picture and watched by analysts who verify every alert before it reaches you.",
      "Top incident types ship with automated containment playbooks, so the first response often happens before your on-call has finished reading the page.",
    ],
    included: [
      "24/7/365 human-verified SOC coverage",
      "Detection-as-code tuned to your environment",
      "Automated containment playbooks for top 20 incident types",
      "Monthly threat review with your engineering team",
    ],
    metric: { value: "15 MIN", label: "Average response SLA" },
    icon: Radar,
  },
  {
    id: "zero-trust",
    index: "02",
    title: "Zero-Trust Architecture",
    blurb: "Identity-first access, micro-segmentation, and continuous verification — designed and deployed.",
    description: [
      "We discover every user, device, and workload in your estate, then design least-privilege policy that holds up under real traffic — not a diagram that dies on contact with production.",
      "Rollout is phased business-unit by business-unit, with zero-downtime cutover and continuous evidence for your auditors.",
    ],
    included: [
      "Full identity, device, and workload discovery",
      "Least-privilege policy design and conditional access",
      "Micro-segmentation with zero business disruption",
      "Continuous control evidence for examiners",
    ],
    metric: { value: "91%", label: "Lateral movement paths eliminated" },
    icon: ShieldCheck,
  },
  {
    id: "cloud-posture",
    index: "03",
    title: "Cloud Security Posture",
    blurb: "Continuous posture management across AWS, Azure, and GCP with drift detection built in.",
    description: [
      "Agentless assessment finds what's exposed across all three major clouds, then guardrails keep it that way — drift detected in minutes, auto-remediated where safe.",
      "Infrastructure-as-code is scanned in CI before anything ships, so misconfigurations never reach a running workload.",
    ],
    included: [
      "Agentless multi-cloud assessment",
      "Drift detection with auto-remediation guardrails",
      "IaC scanning in CI/CD pipelines",
      "Prioritized remediation backlog, ranked by exploitability",
    ],
    metric: { value: "74%", label: "Misconfigurations closed in week one" },
    icon: Cloud,
  },
  {
    id: "compliance",
    index: "04",
    title: "Compliance & Assurance",
    blurb: "SOC 2, ISO 27001, HIPAA, and NIST programs mapped from gap analysis to audit-ready.",
    description: [
      "Control mapping across the frameworks you actually need, with evidence automation that removes the spreadsheet stage entirely.",
      "We run a mock audit and remediation war-room before the real one, so nothing in your first audit packet is a surprise.",
    ],
    included: [
      "Gap analysis and control mapping (SOC 2 / ISO 27001 / HIPAA / NIST CSF)",
      "Evidence automation wired to your real systems",
      "Mock audit plus remediation war-room",
      "Auditor-facing documentation packages",
    ],
    metric: { value: "100%", label: "First-pass audit rate" },
    icon: ClipboardCheck,
  },
  {
    id: "ir-retainer",
    index: "05",
    title: "Incident Response Retainers",
    blurb: "Pre-negotiated response with a 15-minute SLA when the clock is already running.",
    description: [
      "A signed SOW and a named response lead before you ever need them — activation is a phone call, not a procurement cycle.",
      "Forensics, eradication, and executive communications templates included, closed out with a hardening report that prevents the repeat.",
    ],
    included: [
      "15-minute activation SLA, pre-signed scope",
      "Forensics, eradication, and recovery",
      "Executive and regulator communication templates",
      "Post-incident hardening report",
    ],
    metric: { value: "4 HR", label: "Median containment time" },
    icon: Siren,
  },
];

export const logos = [
  "NORTHBANK",
  "VECTRA HEALTH",
  "ORBIT LOGISTICS",
  "MERIDIAN CLOUD",
  "KAIROS MEDIA",
  "ATLAS MANUFACTURING",
];

export const metrics = [
  { value: 15, suffix: " MIN", label: "Average response SLA" },
  { value: 99.99, suffix: "%", label: "Platform uptime", decimals: 2 },
  { value: 2.4, suffix: "B", label: "Events analyzed monthly", decimals: 1 },
  { value: 0, suffix: "", label: "Customer breaches since 2019" },
];

export const testimonialFeatured = {
  quote:
    "CX Network cut our detection window from days to minutes. The first time they paged us at 3 a.m., they already had the containment plan written.",
  author: "Dana Reyes",
  role: "CISO, Northbank Financial",
};

export const testimonials = [
  testimonialFeatured,
  {
    quote:
      "They deleted more alerts than we ever generated — and the ones that remain, we act on.",
    author: "Priya Nandakumar",
    role: "VP Engineering, Meridian Cloud",
  },
  {
    quote:
      "The line never stopped. That's the only metric my CO cared about, and they knew it.",
    author: "Marcus Vela",
    role: "Plant CIO, Atlas Manufacturing",
  },
];

export const certifications = [
  "SOC 2 TYPE II",
  "ISO 27001 CERTIFIED",
  "CREST ACCREDITED",
  "PCI DSS QSA PARTNER",
  "HIPAA READY",
  "NIST CSF ALIGNED",
];

export const principles = [
  {
    index: "01",
    title: "Detect first, assume breach",
    body: "We design for the day something gets through, not the fantasy that nothing will.",
  },
  {
    index: "02",
    title: "Signal over noise",
    body: "Alert fatigue is a failure mode. We tune until only what matters reaches a human.",
  },
  {
    index: "03",
    title: "Plain language",
    body: "Executives get decisions, not dashboards. Engineers get detail, not theater.",
  },
];

export const team = [
  {
    name: "Elena Marchetti",
    role: "CO-FOUNDER · HEAD OF SOC",
    bio: "Twelve years in financial-sector IR. Wrote the containment playbooks we still run.",
    initials: "EM",
  },
  {
    name: "Jonah Okafor",
    role: "CO-FOUNDER · DETECTION ENGINEERING",
    bio: "Ex-platform engineer. Believes an alert nobody acts on is an outage.",
    initials: "JO",
  },
  {
    name: "Sara Lindqvist",
    role: "CO-FOUNDER · SECURITY ARCHITECTURE",
    bio: "Designed zero-trust rollouts for two national banks before founding CX.",
    initials: "SL",
  },
  {
    name: "Devon Reyes",
    role: "DIRECTOR OF COMPLIANCE",
    bio: "Led 40+ first-pass audits. Has never lost an evidence packet.",
    initials: "DR",
  },
];

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  headline: string;
  summary: string;
  metrics: { value: string; label: string }[];
  problem: string[];
  stakes: string;
  approach: { step: string; title: string; body: string }[];
  solution: { title: string; body: string[]; labels: string[] }[];
  result: string[];
  quote: { text: string; author: string; role: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "meridian-cloud",
    client: "MERIDIAN CLOUD",
    industry: "SAAS · 400 EMPLOYEES",
    headline: "From 6-day detection to 12 minutes.",
    summary:
      "A cloud-native SaaS team of three engineers doing security part-time — rationalized telemetry, detection-as-code, and a co-managed SOC.",
    metrics: [
      { value: "12 MIN", label: "Mean time to detect" },
      { value: "−68%", label: "Alert volume" },
      { value: "1ST PASS", label: "SOC 2 Type II" },
    ],
    problem: [
      "Meridian Cloud shipped daily and secured occasionally. Eleven overlapping tools produced constant noise, three engineers split security duties between feature work, and the mean time to detect a real incident had stretched to six days.",
      "Two near-miss credential-stuffing incidents in the same quarter made the risk concrete: the next one would land, and they would find out from a customer.",
    ],
    stakes:
      "A breach would have triggered SOC 2 recertification delay and churn in an enterprise pipeline that had security questionnaires in every deal.",
    approach: [
      {
        step: "WEEK 1",
        title: "Discovery",
        body: "Telemetry audit across 11 tools. Mapped every data source to a detection purpose — and cut the four that answered none.",
      },
      {
        step: "WEEK 2–4",
        title: "Build",
        body: "Detection-as-code pipeline in their CI, custom detections for Meridian's identity model, runbooks for the top 20 incident types.",
      },
      {
        step: "WEEK 5+",
        title: "Operate",
        body: "Co-managed SOC: CX analysts on primary watch, Meridian engineers embedded in every tuning session.",
      },
    ],
    solution: [
      {
        title: "One operating picture",
        body: [
          "Eleven tools became four, each with an owner and an alert budget. Detections ship through the same CI as application code — reviewed, versioned, tested.",
          "Containment playbooks execute automatically for known incident types, with a human in the loop for anything novel.",
        ],
        labels: ["DETECTION-AS-CODE", "4/11 TOOLS RETAINED", "AUTO-CONTAINMENT"],
      },
    ],
    result: [
      "Mean time to detect: 6 days → 12 minutes",
      "Alert volume down 68% — every remaining alert has a named responder",
      "SOC 2 Type II passed on the first attempt",
      "0.5 FTE of security overhead returned to engineering",
    ],
    quote: {
      text: "They deleted more alerts than we ever generated — and the ones that remain, we act on.",
      author: "Priya Nandakumar",
      role: "VP Engineering, Meridian Cloud",
    },
  },
  {
    slug: "northbank-financial",
    client: "NORTHBANK FINANCIAL",
    industry: "REGIONAL BANK · REGULATED",
    headline: "A zero-trust rollout that regulators applauded.",
    summary:
      "Flat branch network, VPN-everything access, and an M&A doubling the attack surface in nine months — rebuilt around identity.",
    metrics: [
      { value: "91%", label: "Lateral paths eliminated" },
      { value: "0", label: "Incidents during M&A" },
      { value: "4 MO", label: "Early examiner closure" },
    ],
    problem: [
      "Northbank ran a flat network across twelve branches with VPN-everything access — any authenticated user could reach any system. Examiners flagged lateral movement risk in consecutive reviews.",
      "A planned acquisition would double the attack surface within nine months, and the acquirer's network had no shared controls with Northbank's.",
    ],
    stakes:
      "Unresolved examiner findings carry consent-order risk; a messy integration would have delayed the acquisition itself.",
    approach: [
      {
        step: "WEEK 1–3",
        title: "Discovery",
        body: "Identity-centric asset inventory across branches, data centers, and the acquisition target. Every access path documented and risk-ranked.",
      },
      {
        step: "WEEK 4–16",
        title: "Segment",
        body: "Micro-segmentation rolled out business unit by business unit with conditional access — cutover windows measured in minutes, never hours.",
      },
      {
        step: "QUARTER 2",
        title: "Prove",
        body: "Continuous control evidence generated automatically and fed directly into examiner packets.",
      },
    ],
    solution: [
      {
        title: "Segment by default",
        body: [
          "Device posture and continuous authentication gate every session. The network itself assumes nothing: workloads reach only what policy names explicitly.",
          "The acquisition target was onboarded onto the same policy plane during integration — no parallel access model, no legacy bridge.",
        ],
        labels: ["CONDITIONAL ACCESS", "POSTURE-BOUND", "EVIDENCE AUTOMATION"],
      },
    ],
    result: [
      "91% of lateral movement paths eliminated",
      "M&A integration completed with zero security incidents",
      "Examiner findings closed four months ahead of deadline",
      "One-page access model replaced a 60-page VPN inventory",
    ],
    quote: {
      text: "The examiners asked for our access model and we handed them a one-page diagram.",
      author: "Dana Reyes",
      role: "CISO, Northbank Financial",
    },
  },
  {
    slug: "atlas-manufacturing",
    client: "ATLAS MANUFACTURING",
    industry: "INDUSTRIAL · OT + IT",
    headline: "Containing a ransomware attempt in 41 minutes — during off-shift.",
    summary:
      "IT/OT convergence with no plant-floor monitoring. A Saturday-night intrusion contained without stopping the production line.",
    metrics: [
      { value: "41 MIN", label: "Time to containment" },
      { value: "$0", label: "Production downtime" },
      { value: "60 DAYS", label: "OT monitoring live" },
    ],
    problem: [
      "Atlas ran twelve production lines across two plants with no monitoring on the OT side and a vendor VPN that bypassed most IT controls. Convergence had connected the plant floor to the corporate network — in one direction, unwatched.",
      "At 11:47 p.m. on a Saturday, ransomware entered through that vendor VPN during a shift change with minimal staff on site.",
    ],
    stakes:
      "Each hour of line downtime costs six figures. Regulators require OT incident reporting within 72 hours.",
    approach: [
      {
        step: "T+15 MIN",
        title: "Activate",
        body: "IR retainer paged. CX response lead engaged in 11 minutes with scope already signed — no procurement, no negotiation.",
      },
      {
        step: "T+41 MIN",
        title: "Contain",
        body: "OT-safe segmentation isolated the affected segment without touching the production line. Vendor access brokered and revoked.",
      },
      {
        step: "DAY 2–60",
        title: "Harden",
        body: "Plant-floor observability, vendor-access broker, and ransomware containment playbooks rehearsed quarterly with the plant teams.",
      },
    ],
    solution: [
      {
        title: "Observability that respects the plant",
        body: [
          "Passive OT monitoring reads process traffic without injecting a single packet into control networks. Alerts route to the same SOC that watches corporate IT — one picture, two domains.",
          "Vendor access now flows through a broker with session recording and time-boxed credentials. The bypass path that started this no longer exists.",
        ],
        labels: ["PASSIVE OT SENSOR", "VENDOR BROKER", "QUARTERLY REHEARSAL"],
      },
    ],
    result: [
      "Containment in 41 minutes, at 12:28 a.m. on a Saturday",
      "$0 production downtime — the line never stopped",
      "No data exfiltration confirmed by forensics",
      "Plant-floor monitoring live within 60 days",
    ],
    quote: {
      text: "The line never stopped. That's the only metric my CO cared about, and they knew it.",
      author: "Marcus Vela",
      role: "Plant CIO, Atlas Manufacturing",
    },
  },
];

export const engagementModels = [
  {
    name: "ASSESS",
    price: "FROM $12K",
    body: "One-off posture assessment, zero-trust design, or gap analysis. Fixed scope, fixed price.",
    items: ["Discovery workshop", "Prioritized findings", "90-day roadmap"],
  },
  {
    name: "MANAGE",
    price: "ANNUAL",
    body: "Continuous security operations — detection, posture, and compliance under one retainer.",
    items: ["24/7 SOC coverage", "Monthly threat review", "Named security lead"],
  },
  {
    name: "RESPOND",
    price: "RETAINER",
    body: "Pre-negotiated incident response with a 15-minute activation SLA.",
    items: ["15-min SLA", "Pre-signed scope", "Quarterly rehearsal"],
  },
];

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
