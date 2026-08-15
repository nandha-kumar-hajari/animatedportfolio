export const profile = {
  first: "NANDHA",
  last: "HAJARI",
  fullName: "Nandha Kumar Hajari",
  role: "Engineering Team Lead",
  company: "D3V Technologies",
  location: "Hyderabad, India",
  timezone: "Asia/Kolkata",
  email: "nandhunaren808@gmail.com",
  github: "https://github.com/nandha-kumar-hajari",
  linkedin: "https://linkedin.com/in/nandha-kumar-hajari",
  resume: "/Nandha-Hajari-Resume.docx",
  thesis: [
    "I build the layer between AI coding",
    "agents and the people using them.",
  ],
  intro:
    "Engineering team lead at D3V Technologies, where I took AI-assisted development from ad-hoc experimentation to 95% of all code written company-wide. I design the agent tooling — MCP servers, agent skills, multi-agent workflows — and own delivery for three US clients end to end.",
  railBlurb:
    "Building the tooling and standards that let a whole team write production code with agents.",
  signoff: "The agent engineering lead. That's Nandha.",
};

/** Claims that hold up on their own, layered into the hero. */
export const heroChips = [
  "Agent engineering",
  "MCP servers",
  "Team leadership",
  "Product delivery",
  "Cross-platform",
];

/** The fan-out: one command, every agent. dxai's actual target list. */
export const agents = [
  "Claude Code",
  "Cursor",
  "Codex CLI",
  "Gemini CLI",
  "Copilot",
  "Windsurf",
  "Antigravity",
];

export const marquee = [
  "Claude Certified Architect",
  "95% AI-assisted code in production",
  "20+ engineer team",
  "3 concurrent US clients",
  "100% on-time delivery",
  "Creator of dxai",
  "MCP servers & agent skills",
];

export const impact = [
  {
    value: 95,
    suffix: "%",
    label: "of code written company-wide with AI assistance",
    railLabel: "AI-assisted code",
    note: "Up from ad-hoc experimentation, with no quality regressions.",
  },
  {
    value: 20,
    suffix: "+",
    label: "engineers working inside the workflows I designed",
    railLabel: "Engineers led",
    note: "Review standards, usage guidelines, shared agent config.",
  },
  {
    value: 60,
    suffix: "%",
    label: "faster feature delivery across the team",
    railLabel: "Faster delivery",
    note: "Measured against pre-transformation delivery cycles.",
  },
  {
    value: 100,
    suffix: "%",
    label: "on-time delivery across 3 concurrent US clients",
    railLabel: "On time",
    note: "Requirements and SOW through QA and release.",
  },
];

export type TrajectoryEntry = {
  year: string;
  role: string;
  org: string;
  headline: string;
  body: string;
  tags: string[];
};

export const trajectory: TrajectoryEntry[] = [
  {
    year: "2021",
    role: "Associate Full Stack Developer",
    org: "Miraki Technologies",
    headline: "Shipping to both stores",
    body: "Straight out of a B.Tech in Computer Science into React Native. I planned, built and deployed Fabpik and Oaarogya to the App Store and Play Store — payment gateways, in-app audio and video consultations, a dynamic e-commerce feed, OTA updates through CodePush. The lesson that stuck: shipping to real users is a different discipline from building features.",
    tags: ["React Native", "Payments", "WebRTC", "CodePush"],
  },
  {
    year: "2023",
    role: "Senior Cloud Native Engineer",
    org: "D3V Technologies",
    headline: "Cloud native, and the first AI work",
    body: "Cross-platform apps with on-device AI/ML and multi-model integrations, alongside geolocation, push, analytics and deep linking. The work I care most about from these two years is the accessibility-first builds: apps for blind and low-vision users, fully operable with gestures, screen reader and TalkBack. Designing for non-visual use changes how you think about every interface after it.",
    tags: ["On-device ML", "Accessibility", "GCP", "Multi-model"],
  },
  {
    year: "2025",
    role: "Engineering Team Lead & Product Operations Lead",
    org: "D3V Technologies",
    headline: "Making AI the default, not the experiment",
    body: "I designed the workflows, review standards and usage guidelines that moved a 20+ engineer company from occasional AI use to 95% of code written with agents — roughly 60% faster delivery, no quality regressions. Then I built the tooling underneath it: custom MCP servers, agent skills and multi-agent workflows wired into the daily cycle across Claude Code, Codex, Cursor and Copilot.",
    tags: ["MCP servers", "Agent skills", "Governance", "Delivery"],
  },
  {
    year: "2026",
    role: "Creator & Maintainer",
    org: "dxai — open source",
    headline: "One command, every agent",
    body: "dxai configures MCP servers, agent skills, rules and instruction files across seven AI coding tools in one reproducible command. Demoed at the Codex Hyderabad Meetup; contribution interest followed from engineers at OpenAI, Oracle and Qualcomm. Certified as an Anthropic Claude Architect the same year.",
    tags: ["CLI", "Open source", "Node", "Developer tooling"],
  },
];

export type Project = {
  id: string;
  name: string;
  year: string;
  role: string;
  blurb: string;
  detail: string;
  tags: string[];
  href?: string;
  hrefLabel?: string;
};

export const projects: Project[] = [
  {
    id: "dxai",
    name: "dxai",
    year: "2026",
    role: "Creator & Maintainer",
    blurb: "One command to make any repo ready for every AI coding agent.",
    detail:
      "Interactive CLI that writes MCP servers, agent skills, editor rules and instruction files in the right format for each tool — JSON for Cursor and Gemini, TOML for Codex, claude mcp add for Claude Code. Team profiles, drift detection, reversible writes, CI-ready.",
    tags: ["Node", "MCP", "CLI", "MIT"],
    href: "https://github.com/nandha-kumar-hajari/dxai",
    hrefLabel: "github.com/dxai",
  },
  {
    id: "zenta",
    name: "Zenta Pulse",
    year: "2025",
    role: "Project Lead",
    blurb: "GCP cloud management for small and mid-size businesses.",
    detail:
      "Eight modules covering billing, security monitoring, alerting and automated remediation — anchored by Killswitch, a hard billing-disconnect safeguard, as the core differentiator. Led the revamp that was showcased in person to Google's team in the USA.",
    tags: ["GCP", "Product lead", "Billing", "Security"],
  },
  {
    id: "gv",
    name: "GV Discover",
    year: "2024",
    role: "Lead & Senior Contributor",
    blurb: "A Gemini-powered multimodal app for blind and low-vision users.",
    detail:
      "Proposed and shaped the core concept: experiences tailored to different levels of vision loss, built for completely non-visual use — gesture UI, screen reader and TalkBack throughout, with multimodal understanding doing the work a sighted glance would.",
    tags: ["Gemini", "Accessibility", "React Native", "Multimodal"],
  },
  {
    id: "roll",
    name: "Roll",
    year: "2024",
    role: "Project Lead",
    blurb: "Cycling events platform serving 1,000+ active riders.",
    detail:
      "End-to-end event discovery and registration on Next.js, FastAPI and GCP, with the organic-growth infrastructure and scalability work that took it past a thousand active users.",
    tags: ["Next.js", "FastAPI", "GCP"],
  },
  {
    id: "fabpik",
    name: "Fabpik",
    year: "2022",
    role: "Full Stack Developer",
    blurb: "E-commerce marketplace, live on both app stores.",
    detail:
      "Architected a dynamic product feed and a custom payment gateway, then kept it shipping with CodePush OTA updates rather than store-release cycles.",
    tags: ["React Native", "Commerce", "Payments"],
  },
  {
    id: "oaarogya",
    name: "Oaarogya",
    year: "2022",
    role: "Full Stack Developer",
    blurb: "Doctor–patient appointments with in-app consultations.",
    detail:
      "Built the audio and video calling used for live doctor consultations, plus scheduling and payments — telehealth infrastructure that had to work on unreliable mobile networks.",
    tags: ["React Native", "Telehealth", "WebRTC"],
  },
];

export const capabilities = [
  {
    k: "Agent engineering",
    v: "MCP servers, agent skills, and multi-agent workflows built for daily production use — not demos. Multi-model LLM integration and on-device AI where the work belongs on the phone.",
  },
  {
    k: "AI coding governance",
    v: "The unglamorous half of AI adoption: review standards, usage guidelines, and workflows that let a whole team write with agents without quality drifting.",
  },
  {
    k: "Product delivery",
    v: "Requirement gathering, SOW, effort estimation, sprint planning, task breakdown, QA ownership, release. Three concurrent US clients, 100% on time.",
  },
  {
    k: "Cross-platform engineering",
    v: "React Native, Next.js, Expo and Flutter apps shipped to the App Store and Play Store, including accessibility-first builds for blind and low-vision users.",
  },
  {
    k: "Team leadership",
    v: "Mentoring engineers into contributing on live projects quickly, and coordinating engineering, product and design through delivery.",
  },
];

export const stack = [
  { group: "Agents & AI", items: ["Claude Code", "Codex", "Cursor", "Copilot", "Gemini CLI", "Antigravity", "MCP", "Agent skills", "Prompt engineering"] },
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "Dart"] },
  { group: "Frameworks", items: ["React Native", "Next.js", "Expo", "Flutter", "FastAPI", "GraphQL"] },
  { group: "Cloud & tooling", items: ["Google Cloud", "CI/CD", "CodePush", "Xcode", "Android Studio", "Figma", "Git"] },
];

export const credentials = [
  {
    title: "Claude Certified Architect",
    issuer: "Anthropic — Foundations",
    year: "2026",
    note: "Certification in designing and building on Claude.",
  },
  {
    title: "Demoed at Codex Hyderabad Meetup",
    issuer: "dxai",
    year: "2026",
    note: "Contribution interest from OpenAI, Oracle and Qualcomm engineers.",
  },
  {
    title: "Showcased at Google Partner Embrace",
    issuer: "Google — USA",
    year: "2025",
    note: "In-house product I led, approved for showcase.",
  },
  {
    title: "B.Tech, Computer Science",
    issuer: "JB Institute of Engineering & Technology",
    year: "2021",
    note: "Runner-up, university startup pitching. 1st, state elocution.",
  },
];
