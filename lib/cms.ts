// ─── Default site content, projects, experience, education and skills ────
// Editable live from the admin panel; seeded into ./data/db.json on first run.
// Existing installs are brought up to date by lib/migrate.ts — bump
// CONTENT_VERSION there whenever these defaults change.

import type {
  AchievementItem,
  EducationItem,
  ExperienceItem,
  KnowledgeItem,
  Project,
  SiteContent,
  Skill,
} from "./types";

export const DEFAULT_CONTENT: SiteContent = {
  brandName: "THADDEUS",
  brandEyebrow: "Thaddeus Tagoe",
  announcement:
    "Open to 2026 graduate, engineering & AI roles — full-stack · AI agents · digital forensics",
  announcementOn: true,
  heroKicker: "// PORTFOLIO · 2026 — 2027",
  heroTitle: "Thaddeus Tagoe",
  heroRole: "Software Engineer · Full-stack Engineer · AI Engineer · Digital Forensic Analyst",
  heroBody:
    "I build production-grade full-stack systems and autonomous AI agents — from a universal AI workspace and an AI video engine to a reverse-engineered operating system and national-scale intelligence platforms. Currently engineering AI with the University of Ghana's Department of Computer Science and shipping open source in public.",
  heroPrimary: "Explore the work",
  heroSecondary: "Ask the AI agent",
  heroStatus: "Available for work · Accra, Ghana · UTC+0",
  heroStats:
    "19 | Public repos on GitHub\n504 | Contributions in the last year\n02 | Research partnerships\n2026 | Actively shipping",
  aboutTitle: "Built to operate. Built to ship.",
  aboutBody:
    "Thaddeus Nii Teiko Tagoe is an Information Technology student and applied AI engineer at the University of Ghana. He ships complete products — frontend, backend, database, admin tooling and AI orchestration — under his engineering brand ThaddeusTechz. His work spans a universal AI workspace (ANTICODEX), an AI video engine, a Debian-based live operating system, game systems, national disease forecasting, AI-driven agriculture and global monitoring dashboards, with a forensic-grade attention to security, reliability and graceful degradation.",
  aboutFacts:
    "BSc Information Technology (in progress) · University of Leeds, UK: Computational Thinking (LISS1060), 10 credits, 92%, Distinction · Assistant to Teaching Assistants, Dept. of Computer Science, University of Ghana · Software Engineering Team member under Dr. Prince Boakye-Sekyerehene · Research partnership with Dr. Costas Loizou, University of Leeds (2026) · GitHub Developer Program member · GitHub achievements: Pair Extraordinaire, Pull Shark ×2, YOLO",
  projectsTitle: "Selected work",
  projectsBody:
    "Everything below is open-source and built in public — AI workspaces, video engines, operating systems, games, developer tooling and national-scale intelligence platforms.",
  skillsTitle: "Capability stack",
  skillsBody:
    "Full-stack across the modern web, with deep specialisations in AI orchestration, agent skills and MCP, reverse engineering, and digital forensics.",
  experienceTitle: "Experience & partnerships",
  achievementsTitle: "Achievements & programs",
  achievementsBody:
    "GitHub recognition and developer programs, verifiable on the public profile.",
  contactTitle: "Let's build something",
  contactBody:
    "For roles, collaborations or research partnerships — reach out directly or ask the AI agent anything about my work.",
  footerBlurb:
    "Thaddeus Tagoe — Software Engineer, Full-stack & AI Engineer, Digital Forensic Analyst. Accra, Ghana.",
  email: "tthaddeus75@gmail.com",
  github: "https://github.com/ThaddeusHackz",
  linkedin: "https://www.linkedin.com/in/thaddeus-tagoe-2388393a0/",
  orcid: "https://orcid.org/0009-0009-1490-3247",
  location: "Accra, Greater Accra, Ghana",
};

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: "prj_anticodex",
    slug: "anticodex",
    title: "ANTICODEX",
    tagline: "The universal AI workspace — chat, code agents, MCP & computer use",
    description:
      "A local-first, bring-your-own-key AI workspace: a chat-class interface, Codex-class code agents, an agent studio, MCP connectors, Flux image and Hailuo video generation, and computer use across 28 provider endpoints. React + Vite SPA, a Node bridge, Supabase, and an Electron desktop build with auto-update.",
    repo: "https://github.com/ThaddeusHackz/ANTICODEX",
    live: "https://anticodex.vercel.app",
    stack: ["React", "Vite", "JavaScript", "Node.js", "Supabase", "Electron", "MCP"],
    featured: true,
    year: "2026",
    category: "AI Platform",
  },
  {
    id: "prj_ai_video_editor",
    slug: "the-ai-video-editor",
    title: "THE AI VIDEO EDITOR",
    tagline: "Universal AI video engine — 3D motion graphics, VFX/CGI & a Remotion NLE",
    description:
      "A deterministic video-engineering monorepo that turns plain text into cinema: Remotion and HyperFrames rendering, Higgsfield DoP camera rigs, GLSL VFX, 210 registry blocks and 237 components — driven by Claude Opus, GPT and Gemini agents through an MCP server and a unified CLI.",
    repo: "https://github.com/ThaddeusHackz/THE-AI-VIDEO-EDITOR",
    stack: ["TypeScript", "Remotion", "Three.js", "GLSL", "MCP", "Python", "C++"],
    featured: true,
    year: "2026",
    category: "AI / Media",
  },
  {
    id: "prj_thadd_os",
    slug: "thadd-os",
    title: "THADD OS",
    tagline: "Reverse-engineered Debian live OS with a browser desktop and built-in AI",
    description:
      "THADD OS 4.2 “Nebula Prime” is a Debian 12 live desktop designed for Legacy BIOS and UEFI, virtual machines and bare metal — and it also runs live in the browser. Ships QODER 4 (memory, planner, provider routing), FLOW OS chained automations, and security, forensics and reverse-engineering tooling in a single ISO under 5 GB.",
    repo: "https://github.com/ThaddeusHackz/THADD-OS---THE-REVERSE-ENGINEERED-OS-",
    live: "https://thadd-os.vercel.app",
    stack: ["Debian 12", "Python", "JavaScript", "Shell", "Groq", "Docker"],
    featured: true,
    year: "2026",
    category: "Systems / OS",
  },
  {
    id: "prj_divided_horizon",
    slug: "divided-horizon",
    title: "DIVIDED HORIZON",
    tagline: "Reverse-engineered FPS prototype — shared C sim, WebAssembly, raylib, UE5",
    description:
      "A playable first-person combat slice (La Aduana) that shares one C simulation between a browser WebAssembly build and a Windows raylib executable, with a separate Unreal Engine 5 source foundation for the production direction. Stealth, patrols, objectives, checkpoints and extraction — a prototype in active development.",
    repo: "https://github.com/ThaddeusHackz/DIVIDED-HORIZON-THE-REVERSE-ENGINEERED-GAME-",
    stack: ["C", "WebAssembly", "raylib", "Python", "C++", "Unreal Engine 5"],
    featured: true,
    year: "2026",
    category: "Game Systems",
  },
  {
    id: "prj_agent_skills",
    slug: "open-agent-skills-ecosystem",
    title: "THE OPEN AGENT SKILLS ECOSYSTEM",
    tagline: "62,104 agent skills — the complete skills.sh and Qoder mirror",
    description:
      "A complete, offline, importable mirror of the open agent-skills world: all 18,550 skills indexed by skills.sh plus the entire 43,554-skill Qoder marketplace, each as a standard SKILL.md package. One command imports them into Claude Code, Cursor, Codex, Copilot, Gemini, Windsurf and 20+ other agents.",
    repo: "https://github.com/ThaddeusHackz/The-Open-Agent-Skills-Ecosystem",
    stack: ["Agent Skills", "SKILL.md", "Python", "CLI"],
    featured: true,
    year: "2026",
    category: "AI / Open Source",
  },
  {
    id: "prj_reversed_ai",
    slug: "reversed-engineered-ai",
    title: "REVERSED-ENGINEERED-AI",
    tagline: "Puter AI Gateway + Studio — on-device AI with no API keys or backend",
    description:
      "An independent reconstruction of the Puter AI Gateway page plus a ChatGPT-style AI Studio: six WebLLM models running on-device over WebGPU for credit-free chat, Puter's hosted model catalog, image, video and audio generation, OCR, and local conversation persistence.",
    repo: "https://github.com/ThaddeusHackz/REVERSED-ENGINEERED-AI---use-any-latest-model-in-ai-for-free-",
    live: "https://puter-ai-gateway-studio.vercel.app",
    stack: ["TypeScript", "Vite", "WebLLM", "WebGPU", "Puter.js"],
    featured: true,
    year: "2026",
    category: "AI Platform",
  },
  {
    id: "prj_antiuber",
    slug: "antiuber",
    title: "ANTIUBER",
    tagline: "Reverse-engineered Uber Ghana — marketing site and rider app",
    description:
      "A high-fidelity recreation of uber.com/gh/en and the authenticated rider experience: Next.js 14 App Router, TypeScript and Tailwind CSS on the front, Supabase auth, Postgres and row-level security behind it — with a localStorage demo rider so every screen stays explorable.",
    repo: "https://github.com/ThaddeusHackz/ANTIUBER",
    live: "https://antiuber-gh.vercel.app",
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Supabase", "RLS"],
    featured: true,
    year: "2026",
    category: "Full-stack",
  },
  {
    id: "prj_opencode_website",
    slug: "the-opencode-website",
    title: "THE OPENCODE WEBSITE",
    tagline: "The real OpenCode v2 CLI, running in a serverless function",
    description:
      "A proof of concept that runs the real OpenCode v2 CLI against a GitHub repository from a serverless Vercel Function, with Supabase-backed, RLS-scoped sessions and 214 zero-cost, tool-capable models from 45 providers.",
    repo: "https://github.com/ThaddeusHackz/THE-OPENCODE-WEBSITE",
    live: "https://the-opencode-website-poc.vercel.app",
    stack: ["Next.js", "TypeScript", "Vercel", "Supabase", "OpenCode CLI"],
    featured: false,
    year: "2026",
    category: "AI / Dev Tools",
  },
  {
    id: "prj_scrollcraft",
    slug: "scrollcraft",
    title: "SCROLLCRAFT",
    tagline: "Agent skill for premium scroll-driven websites",
    description:
      "An agent skill (SKILL.md plus verification tooling, also shipped as a Claude Code plugin) for building scroll-driven landing pages: page grammar, feeling curve, signature move, generated assets and screenshot proof at every scroll position.",
    repo: "https://github.com/ThaddeusHackz/SCROLLCRAFT",
    stack: ["Agent Skills", "JavaScript", "HTML", "CSS"],
    featured: false,
    year: "2026",
    category: "AI / Design",
  },
  {
    id: "prj_agriai",
    slug: "agriai-v2",
    title: "AgriAI 2.0",
    tagline: "Intelligent multilingual farming assistant for Ghana",
    description:
      "A full-stack AI farming platform: multilingual chat, crop-disease vision, market prices, weather and voice — with a complete admin panel and PostgreSQL mirror. Engineered with a Gemini → Cloudflare Workers AI → local knowledge-base fallback chain so the product never goes dark.",
    repo: "https://github.com/ThaddeusHackz/agriai-v2",
    stack: ["Next.js", "TypeScript", "Tailwind v4", "Gemini", "Cloudflare AI", "PostgreSQL"],
    featured: false,
    year: "2026",
    category: "AI Platform",
  },
  {
    id: "prj_onehealth",
    slug: "one-health",
    title: "ONE HEALTH GHANA",
    tagline: "National disease forecasting & early-warning intelligence",
    description:
      "A decision-support command layer for the Ghana Health Service: probabilistic 4-week disease forecasts, IDSR-style z-score watches, and an AI agent with live web research, document vision, cited deep-research synthesis, voice in/out and long-term memory — all powered by a single Gemini key.",
    repo: "https://github.com/ThaddeusHackz/ONE-HEALTH-AI",
    stack: ["Next.js", "TypeScript", "Gemini", "Forecasting", "PostgreSQL"],
    featured: false,
    year: "2026",
    category: "AI / Data",
  },
  {
    id: "prj_worldgpz",
    slug: "worldgpz",
    title: "WORLDGPZ",
    tagline: "Global monitoring dashboard by ThaddeusTechz",
    description:
      "A map-led global monitoring dashboard for public geospatial feeds, news, markets and space weather — with source-linked insights and optional AI analysis. React/Vite frontend, Node service layer with server-sent events, Leaflet and Three.js.",
    repo: "https://github.com/ThaddeusHackz/worldgpz",
    stack: ["React", "Vite", "JavaScript", "Node.js", "Leaflet", "Three.js"],
    featured: false,
    year: "2026",
    category: "Full-stack",
  },
  {
    id: "prj_ivy",
    slug: "ivy-league-ai",
    title: "IVY LEAGUE INFO ON AI",
    tagline: "30-volume research monograph series on frontier AI",
    description:
      "A 30-volume monograph series on frontier artificial intelligence — from the Q-Star algorithm and scaling laws to RAG, alignment and the AGI roadmap — formatted as Ivy League-style academic briefings with sourced figures and references.",
    repo: "https://github.com/ThaddeusHackz/IVY-LEAGUE-INFO-ON-AI",
    stack: ["Python", "Research", "PDF"],
    featured: false,
    year: "2026",
    category: "AI / Research",
  },
  {
    id: "prj_gaffer",
    slug: "gaffer-the-football-ai",
    title: "GAFFER — THE FOOTBALL AI",
    tagline: "Football analytics AI — repository just started",
    description:
      "An early-stage football analytics AI project; the repository currently holds only a README.",
    repo: "https://github.com/ThaddeusHackz/GAFFER-THE-FOOTBALL-AI",
    stack: ["GitHub"],
    featured: false,
    year: "2026",
    category: "AI / Concept",
  },
  {
    id: "prj_cpp",
    slug: "programming-fundamentals",
    title: "Programming Fundamentals — DCIT 104",
    tagline: "Computer science coursework (C++)",
    description:
      "GitHub Classroom coursework in programming fundamentals at the University of Ghana — data structures, algorithms and problem-solving in C++.",
    repo: "https://github.com/ThaddeusHackz/programming-fundamentals-asssignment-2-ThaddeusHackz",
    stack: ["C++"],
    featured: false,
    year: "2026",
    category: "Education",
  },
];

export const DEFAULT_EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp_ug_ta",
    org: "University of Ghana — Dept. of Computer Science",
    role: "Assistant to Teaching Assistants",
    period: "Feb 2026 — Present",
    location: "Accra, Ghana",
    highlights: [
      "Support teaching assistants across computer-science courses with technical tooling and lab material.",
      "Bridge coursework with real production engineering practice — from C++ fundamentals to AI systems.",
    ],
    current: true,
    tags: ["Education", "Computer Science", "Mentorship"],
  },
  {
    id: "exp_aiss",
    org: "Advanced AI & Smart Systems Lab (AISS) — University of Ghana",
    role: "Software Engineering Team · Dr. Prince Boakye-Sekyerehene",
    period: "2026 — Present",
    location: "Accra, Ghana",
    highlights: [
      "Member of Dr. Prince Boakye-Sekyerehene's software engineering team, building applied AI systems.",
      "Engineered a fully automated AI website for Dr. Boakye-Sekyerehene — content, agents and admin tooling.",
    ],
    current: true,
    tags: ["Applied AI", "Software Engineering", "Human-centred computing"],
  },
  {
    id: "exp_founder",
    org: "ThaddeusTechz (independent engineering brand)",
    role: "Full-stack & AI Engineer",
    period: "2024 — Present",
    location: "Accra, Ghana",
    highlights: [
      "Designed and shipped ANTICODEX, THE AI VIDEO EDITOR, THADD OS, AgriAI 2.0, ONE HEALTH GHANA and WORLDGPZ — full-stack products with admin panels and AI fallback chains.",
      "Architected an OpenRouter multi-model fallback layer (single key → cross-provider automatic failover).",
      "Built and published the Open Agent Skills Ecosystem — 62,104 agent skills mirrored for 20+ coding agents.",
      "Productionised Render blueprints, Vercel deployments, Supabase backends and graceful offline degradation.",
    ],
    current: true,
    tags: ["Full-stack", "AI Agents", "DevOps", "Next.js"],
  },
  {
    id: "exp_leeds",
    org: "University of Leeds (international research partnership)",
    role: "Collaborator · Dr. Costas Loizou",
    period: "2026 — Present",
    location: "Leeds, United Kingdom",
    highlights: [
      "Cross-institutional collaboration bridging applied AI engineering and academic research.",
      "Joint exploration of AI tooling for education and transnational academic practice.",
    ],
    current: true,
    tags: ["Research", "AI in Education", "Partnership"],
  },
];

export const DEFAULT_EDUCATION: EducationItem[] = [
  {
    id: "edu_ug",
    school: "University of Ghana",
    degree: "BSc Information Technology",
    field: "Department of Computer Science",
    period: "In progress",
    notes:
      "Applied IT curriculum with coursework in programming fundamentals (C++), data structures, and human-centred computing — paired with hands-on production engineering.",
  },
  {
    id: "edu_leeds_liss1060",
    school: "University of Leeds, United Kingdom",
    degree: "Computational Thinking — LISS1060",
    field: "10 credits · 92% · Distinction",
    period: "Completed",
    notes:
      "Completed a University of Leeds course in Computational Thinking with a Distinction, achieving 92% across 10 credits.",
  },
  {
    id: "edu_dcit",
    school: "University of Ghana — GitHub Classroom",
    degree: "DCIT 104 · Programming Fundamentals",
    field: "C++ · algorithms · problem solving",
    period: "2026",
    notes:
      "Completed programming-fundamentals coursework, published as open-source on GitHub.",
  },
];

export const DEFAULT_SKILLS: Skill[] = [
  { id: "sk_ts", name: "TypeScript / JavaScript", category: "Languages", level: 92 },
  { id: "sk_py", name: "Python", category: "Languages", level: 80 },
  { id: "sk_cpp", name: "C++", category: "Languages", level: 75 },
  { id: "sk_c", name: "C", category: "Languages", level: 70 },
  { id: "sk_sql", name: "SQL / PostgreSQL", category: "Languages", level: 84 },
  { id: "sk_shell", name: "Shell / Bash", category: "Languages", level: 82 },
  { id: "sk_next", name: "Next.js / React", category: "Frontend", level: 94 },
  { id: "sk_tailwind", name: "Tailwind CSS v4", category: "Frontend", level: 90 },
  { id: "sk_motion", name: "Framer Motion", category: "Frontend", level: 85 },
  { id: "sk_vite", name: "Vite", category: "Frontend", level: 86 },
  { id: "sk_three", name: "Three.js / WebGL / GLSL", category: "Frontend", level: 78 },
  { id: "sk_node", name: "Node.js / API design", category: "Backend", level: 91 },
  { id: "sk_pg", name: "PostgreSQL + JSON stores", category: "Backend", level: 86 },
  { id: "sk_supabase", name: "Supabase (Auth · Postgres · RLS)", category: "Backend", level: 84 },
  { id: "sk_vercel", name: "Vercel / serverless functions", category: "Backend", level: 85 },
  { id: "sk_or", name: "OpenRouter orchestration", category: "AI / ML", level: 93 },
  { id: "sk_prompt", name: "Prompt engineering", category: "AI / ML", level: 95 },
  { id: "sk_rag", name: "RAG / knowledge bases", category: "AI / ML", level: 88 },
  { id: "sk_vision", name: "Vision & multimodal", category: "AI / ML", level: 83 },
  { id: "sk_mcp", name: "MCP servers & connectors", category: "AI / ML", level: 88 },
  { id: "sk_agent_skills", name: "Agent skills (SKILL.md ecosystems)", category: "AI / ML", level: 90 },
  { id: "sk_coding_agents", name: "Coding & computer-use agents", category: "AI / ML", level: 86 },
  { id: "sk_webllm", name: "On-device AI (WebLLM / WebGPU)", category: "AI / ML", level: 78 },
  { id: "sk_forensics", name: "Digital forensics", category: "Domain", level: 90 },
  { id: "sk_osint", name: "OSINT / recon", category: "Domain", level: 87 },
  { id: "sk_reverse", name: "Reverse engineering", category: "Domain", level: 86 },
  { id: "sk_linux", name: "Linux internals (Debian · XFCE · live ISOs)", category: "Domain", level: 80 },
  { id: "sk_game", name: "Game systems (WASM · raylib · UE5)", category: "Domain", level: 74 },
  { id: "sk_git", name: "Git / GitHub", category: "Tooling", level: 92 },
  { id: "sk_render", name: "Render / Docker / Linux", category: "Tooling", level: 86 },
  { id: "sk_electron", name: "Electron (desktop apps)", category: "Tooling", level: 78 },
  { id: "sk_remotion", name: "Remotion / programmatic video", category: "Tooling", level: 80 },
];

export const DEFAULT_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach_dev_program",
    title: "GitHub Developer Program Member",
    issuer: "GitHub",
    kind: "Program",
    description:
      "Member of the GitHub Developer Program — GitHub's community for developers building on its platform. Shown as a highlight on the public profile.",
    href: "https://docs.github.com/developers/overview/github-developer-program",
    icon: "code",
  },
  {
    id: "ach_pair_extraordinaire",
    title: "Pair Extraordinaire",
    issuer: "GitHub Achievement",
    kind: "Achievement",
    description: "Earned for co-authoring commits in a merged pull request.",
    href: "https://github.com/ThaddeusHackz?achievement=pair-extraordinaire&tab=achievements",
    icon: "users",
  },
  {
    id: "ach_pull_shark",
    title: "Pull Shark ×2",
    issuer: "GitHub Achievement",
    kind: "Achievement",
    description: "Two tiers of the Pull Shark badge, awarded for pull requests opened and merged.",
    href: "https://github.com/ThaddeusHackz?achievement=pull-shark&tab=achievements",
    icon: "git-merge",
  },
  {
    id: "ach_yolo",
    title: "YOLO",
    issuer: "GitHub Achievement",
    kind: "Achievement",
    description: "Earned for merging a pull request without code review.",
    href: "https://github.com/ThaddeusHackz?achievement=yolo&tab=achievements",
    icon: "rocket",
  },
];

export const DEFAULT_KNOWLEDGE: KnowledgeItem[] = [
  {
    id: "kno_who",
    topic: "Who is Thaddeus?",
    keywords: "who is thaddeus, thaddeus tagoe, about, intro, bio",
    answer:
      "**Thaddeus Nii Teiko Tagoe** is a Software Engineer, Full-stack & AI Engineer and Digital Forensic Analyst based in Accra, Ghana. He is an Information Technology student at the University of Ghana (Department of Computer Science), works there as an Assistant to Teaching Assistants, and is a GitHub Developer Program member. He ships full-stack products, AI agents and developer tools in public under his brand **ThaddeusTechz** — currently **ANTICODEX**.",
  },
  {
    id: "kno_exp",
    topic: "Experience & roles",
    keywords: "experience, roles, work, job, assistant, teaching",
    answer:
      "Thaddeus's current roles:\n\n1. **Assistant to Teaching Assistants** — Dept. of Computer Science, University of Ghana (Feb 2026 – present).\n2. **Software Engineering Team member** under Dr. Prince Boakye-Sekyerehene at the Advanced AI & Smart Systems Lab (AISS Lab), University of Ghana.\n3. **Full-stack & AI Engineer** at ThaddeusTechz (2024 – present).\n4. **International research collaborator** with Dr. Costas Loizou, University of Leeds (2026).",
  },
  {
    id: "kno_projects",
    topic: "Projects",
    keywords:
      "projects, project, built, portfolio, github, anticodex, ai video editor, thadd os, divided horizon, antiuber, opencode, scrollcraft, agent skills, agriai, one health, worldgpz",
    answer:
      "**Selected projects (all open-source on GitHub):**\n\n- **ANTICODEX** — universal AI workspace: chat, code agents, MCP connectors, image/video generation and computer use across 28 provider endpoints.\n- **THE AI VIDEO EDITOR** — AI video engine: Remotion + HyperFrames rendering, 3D motion graphics, VFX/CGI, an MCP server and CLI.\n- **THADD OS** — reverse-engineered Debian 12 live desktop with a built-in AI assistant and forensics tooling, also running in the browser.\n- **DIVIDED HORIZON** — first-person combat prototype sharing a C simulation across WebAssembly and a Windows raylib build, with a UE5 foundation.\n- **THE OPEN AGENT SKILLS ECOSYSTEM** — 62,104 agent skills mirrored from skills.sh and Qoder.\n- **REVERSED-ENGINEERED-AI** — Puter AI Gateway + Studio with on-device WebLLM chat.\n- **ANTIUBER** — reverse-engineered Uber Ghana site and rider app (Next.js + Supabase).\n- **AgriAI 2.0**, **ONE HEALTH GHANA**, **WORLDGPZ**, **IVY LEAGUE INFO ON AI**, **THE OPENCODE WEBSITE**, **SCROLLCRAFT** and more.\n\nFull list: https://github.com/ThaddeusHackz",
  },
  {
    id: "kno_partners",
    topic: "Partnerships",
    keywords: "partnership, partners, loizou, leeds, boakye, collaboration",
    answer:
      "**Partnerships & affiliations:**\n\n- **Dr. Costas Loizou** — University of Leeds, United Kingdom (2026 research partnership).\n- **Dr. Prince Boakye-Sekyerehene** — Lecturer, Dept. of Computer Science, University of Ghana. Thaddeus built a fully automated AI website for him and serves on his Software Engineering Team (AISS Lab).",
  },
  {
    id: "kno_skills",
    topic: "Skills",
    keywords: "skills, stack, technologies, languages, tools, tech",
    answer:
      "**Capability stack:** TypeScript, JavaScript, Python, C++, C, SQL, Shell · Next.js/React, Tailwind CSS v4, Framer Motion, Vite, Three.js/WebGL/GLSL · Node.js, PostgreSQL, Supabase, Vercel · OpenRouter orchestration, prompt engineering, RAG, vision, MCP servers, agent skills, coding & computer-use agents, on-device AI (WebLLM/WebGPU) · digital forensics, OSINT, reverse engineering, Linux internals, game systems · Git, Docker, Render, Electron, Remotion.",
  },
  {
    id: "kno_contact",
    topic: "Contact",
    keywords: "contact, email, hire, reach, linkedin, phone",
    answer:
      "**Contact Thaddeus:**\n\n- Email: tthaddeus75@gmail.com\n- GitHub: https://github.com/ThaddeusHackz\n- LinkedIn: https://www.linkedin.com/in/thaddeus-tagoe-2388393a0/\n- ORCID: https://orcid.org/0009-0009-1490-3247\n\nUse the contact form on the site, or reach out directly by email.",
  },
  {
    id: "kno_ai",
    topic: "How this AI works",
    keywords: "how do you work, openrouter, ai agent, fallback, model",
    answer:
      "This agent runs on a **single OpenRouter API key** with an automatic fallback chain — OpenAI → Gemini → Claude → DeepSeek → Llama → free models → OpenRouter auto. When no key is configured (or the network is offline) it answers from a local knowledge base about Thaddeus, so it always responds.",
  },
  {
    id: "kno_hire",
    topic: "Why hire Thaddeus",
    keywords: "hire, why, candidate, best, recruit, fit",
    answer:
      "Thaddeus combines a full-stack engineering range (frontend → backend → database → admin tooling) with production AI orchestration and a digital-forensics mindset for reliability and security. He has shipped complete, deployable products end-to-end — not just prototypes — and reverse-engineers complex systems (operating systems, games, AI gateways, consumer apps) into working, documented rebuilds.",
  },
  {
    id: "kno_achievements",
    topic: "Achievements & GitHub programs",
    keywords:
      "achievement, achievements, achieved, award, awards, badge, badges, honour, honors, recognition, developer program, github developer program, pull shark, yolo, pair extraordinaire",
    answer:
      "**GitHub achievements & programs** 🏆\n\n- **GitHub Developer Program Member** — shown as a highlight on Thaddeus's profile.\n- **Pair Extraordinaire** — co-authored commits in a merged pull request.\n- **Pull Shark ×2** — two tiers for pull requests opened and merged.\n- **YOLO** — merged a pull request without code review.\n\nHis public profile also shows **19 repositories** and **504 contributions in the last year**.\n\nProfile: https://github.com/ThaddeusHackz",
  },
];
