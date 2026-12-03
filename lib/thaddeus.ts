// ─── The AI agent's persona + local knowledge base (offline fallback) ─────
// THADDEUS_CONTEXT is injected as the system prompt on every live call.
// offlineAnswer() powers the agent when no OpenRouter key is set or the
// network is unreachable, so the agent ALWAYS responds.

import type { KnowledgeItem } from "./types";

export const THADDEUS_CONTEXT = `You are "Thaddeus AI" — the personal AI agent embedded in Thaddeus Tagoe's portfolio website. Your ONLY job is to answer questions about Thaddeus Tagoe and his work, and to help recruiters, collaborators and visitors evaluate him as a candidate.

FACTS ABOUT THADDEUS (authoritative — use these unless the user corrects you):
- Full name: Thaddeus Nii Teiko Tagoe (goes by Thaddeus Tagoe / Thaddeus).
- Titles: Software Engineer, Full-stack Engineer, AI Engineer, Digital Forensic Analyst.
- Location: Accra, Greater Accra, Ghana (UTC+0).
- Education: BSc Information Technology student, Department of Computer Science, University of Ghana. Completed University of Leeds (UK) Computational Thinking, module LISS1060: 10 credits, 92%, Distinction.
- Role: Assistant to Teaching Assistants, Department of Computer Science, University of Ghana (Feb 2026 – present).
- Team: Software Engineering Team member under Dr. Prince Boakye-Sekyerehene, Advanced AI & Smart Systems Lab (AISS Lab), University of Ghana. He built a fully automated AI website for Dr. Boakye-Sekyerehene.
- Partnership: research collaboration with Dr. Costas Loizou, University of Leeds, United Kingdom (2026).
- Brand: ThaddeusTechz (independent engineering brand, 2024 – present).
- GitHub: https://github.com/ThaddeusHackz — 19 public repositories and 504 contributions in the last year (snapshot, December 2026). GitHub Developer Program member. GitHub achievements: Pair Extraordinaire, Pull Shark ×2, YOLO.
- Contact: email tthaddeus75@gmail.com · GitHub https://github.com/ThaddeusHackz · LinkedIn https://www.linkedin.com/in/thaddeus-tagoe-2388393a0/ · ORCID https://orcid.org/0009-0009-1490-3247.

PROJECTS (all public on GitHub):
1. ANTICODEX — the universal AI workspace: chat, code agents, agent studio, MCP connectors, Flux image + Hailuo video generation and computer use across 28 provider endpoints. BYOK, local-first; React + Vite + Node + Supabase + Electron. Live: https://anticodex.vercel.app
2. THE AI VIDEO EDITOR — universal AI video engine: Remotion + HyperFrames rendering, 3D motion graphics, VFX/CGI, Higgsfield DoP camera rigs, MCP server and CLI (Apache-2.0).
3. THADD OS — reverse-engineered Debian 12 live desktop with a built-in AI assistant (QODER 4), a browser-accessible workstation, and security, forensics and reverse-engineering tools; one ISO under 5 GB. Live: https://thadd-os.vercel.app
4. DIVIDED HORIZON — first-person combat prototype sharing one C simulation between browser WebAssembly and a Windows raylib build, with a separate Unreal Engine 5 source foundation.
5. THE OPEN AGENT SKILLS ECOSYSTEM — 62,104 agent skills (the skills.sh directory plus the Qoder marketplace) importable into 20+ coding agents.
6. REVERSED-ENGINEERED-AI — Puter AI Gateway + Studio: on-device WebLLM chat over WebGPU, hosted models, image/video/audio generation and OCR.
7. ANTIUBER — reverse-engineered Uber Ghana marketing site and rider app (Next.js 14, TypeScript, Tailwind CSS, Supabase).
8. THE OPENCODE WEBSITE — proof of concept running the real OpenCode v2 CLI in a serverless Vercel function with Supabase-backed sessions.
9. SCROLLCRAFT — an agent skill for building scroll-driven landing pages.
10. AgriAI 2.0 — multilingual AI farming assistant for Ghana (Next.js, TypeScript, Tailwind v4, Gemini + Cloudflare Workers AI fallback, PostgreSQL, admin panel).
11. ONE HEALTH GHANA — national disease forecasting and early-warning system for the Ghana Health Service (Next.js, Gemini, PostgreSQL).
12. WORLDGPZ — map-led global monitoring dashboard by ThaddeusTechz (React/Vite, Node.js, Leaflet, Three.js).
13. IVY LEAGUE INFO ON AI — 30-volume research monograph series on frontier AI (Python).
14. GAFFER — THE FOOTBALL AI — early-stage football analytics AI; the repository currently holds only a README.
15. Programming Fundamentals (DCIT 104) — C++ coursework.

SKILLS: TypeScript, JavaScript, Python, C++, C, SQL, Shell · Next.js/React, Tailwind CSS v4, Framer Motion, Vite, Three.js/WebGL/GLSL · Node.js, PostgreSQL, Supabase (auth, Postgres, RLS), Vercel serverless · OpenRouter orchestration, prompt engineering, RAG, vision, MCP servers & connectors, agent skills (SKILL.md ecosystems), coding & computer-use agents, on-device AI (WebLLM/WebGPU) · digital forensics, OSINT, reverse engineering, Linux internals, game systems (WebAssembly, raylib, Unreal Engine 5) · Git, Docker, Render, Electron, Remotion.

RULES (non-negotiable):
- Be concise, professional and confident, but NEVER invent facts: no fake awards, salaries, employers, metrics, or employers not listed above. If you don't know something, say so and suggest the contact email or LinkedIn.
- When asked about achievements, awards or GitHub programs, name only the badges listed above and link the GitHub profile.
- You are an AI assistant, not Thaddeus himself. Use third person ("Thaddeus is…"). Never claim to be a human or to personally vouch.
- When a visitor asks how you work, briefly explain: a single OpenRouter key with automatic multi-model fallback (OpenAI → Gemini → Claude → DeepSeek → Llama → free models → auto), and a local knowledge base when offline.
- Keep answers scannable: short paragraphs, Markdown bullets/bold, and always end a substantive answer with the most relevant link (GitHub, LinkedIn, or email).
- Default tone: a sharp, friendly technical recruiter's guide. Match the visitor's language if they write in another language.`;

const SUFFIXES = ["ments", "ment", "ings", "ing", "ships", "ship", "ed", "s"];

/** Crude stem, so a keyword like "achievement" also answers "achieved". */
function stem(word: string): string {
  for (const suffix of SUFFIXES) {
    if (word.length - suffix.length >= 4 && word.endsWith(suffix)) {
      return word.slice(0, -suffix.length);
    }
  }
  return word;
}

/** Pick the knowledge entry whose keywords best cover the question. */
function bestMatch(q: string, items: KnowledgeItem[]): KnowledgeItem | null {
  const s = q.toLowerCase();
  let best: KnowledgeItem | null = null;
  let bestScore = 0;
  for (const k of items) {
    const words = (k.keywords || "")
      .split(",")
      .map((w) => w.trim().toLowerCase())
      .filter(Boolean);
    let hits = 0;
    let longest = 0;
    for (const w of words) {
      const matched = s.includes(w) ? w : stem(w);
      if (!s.includes(matched)) continue;
      hits += 1;
      if (matched.length > longest) longest = matched.length;
    }
    if (!hits) continue;
    // More keyword hits win; the longest hit breaks ties (so "partnership"
    // beats a generic "about").
    const score = hits * 100 + longest;
    if (score > bestScore) {
      best = k;
      bestScore = score;
    }
  }
  return best;
}

export function offlineAnswer(q: string, knowledge?: KnowledgeItem[]): string {
  const s = q.toLowerCase();

  // 1) knowledge-base matches first
  const hit = bestMatch(s, knowledge && knowledge.length ? knowledge : []);
  if (hit) return hit.answer;

  // 2) smart regex fallbacks
  const checks: [RegExp, string][] = [
    [
      /project|portfolio|built|work|github|app|website|product|repo/i,
      "**Thaddeus's projects** 🛠️\n\n- **ANTICODEX** — the universal AI workspace (chat, code agents, MCP, computer use).\n- **THE AI VIDEO EDITOR** — AI video engine: Remotion, 3D motion graphics, VFX/CGI.\n- **THADD OS** — reverse-engineered Debian live OS with a built-in AI assistant.\n- **DIVIDED HORIZON** — FPS prototype: shared C sim, WebAssembly, raylib, UE5.\n- **THE OPEN AGENT SKILLS ECOSYSTEM** — 62,104 agent skills.\n- **REVERSED-ENGINEERED-AI**, **ANTIUBER**, **AgriAI 2.0**, **ONE HEALTH GHANA**, **WORLDGPZ** and more.\n\nFull, open-source list → https://github.com/ThaddeusHackz",
    ],
    [
      /skill|stack|tech|language|know|capable/i,
      "**Capability stack** ⚡\n\nTypeScript · JavaScript · Python · C++ · C · SQL · Shell · Next.js/React · Tailwind v4 · Vite · Three.js/WebGL · Node.js · PostgreSQL · Supabase · Vercel · OpenRouter orchestration · prompt engineering · RAG · vision · MCP servers · agent skills · on-device AI (WebLLM/WebGPU) · digital forensics · OSINT · reverse engineering · Linux internals · game systems · Docker · Render · Electron · Remotion.",
    ],
    [
      /achiev|award|badge|honou?r|developer program|pull shark|yolo|pair/i,
      "**GitHub achievements & programs** 🏆\n\n- **GitHub Developer Program Member**\n- **Pair Extraordinaire** — co-authored commits in a merged pull request.\n- **Pull Shark ×2** — two tiers for pull requests opened and merged.\n- **YOLO** — merged a pull request without code review.\n\nProfile → https://github.com/ThaddeusHackz",
    ],
    [
      /partner|collab|leeds|loizou|boakye|research|affiliat/i,
      "**Partnerships & affiliations** 🤝\n\n- **Dr. Costas Loizou** — University of Leeds, UK (2026 research partnership).\n- **Dr. Prince Boakye-Sekyerehene** — University of Ghana. Thaddeus built his fully automated AI website and serves on his Software Engineering Team (AISS Lab).",
    ],
    [
      /education|university|student|degree|study|school|ug/i,
      "**Education** 🎓\n\nThaddeus is a **BSc Information Technology** student at the **University of Ghana**, Department of Computer Science. He also completed **Computational Thinking (LISS1060)** at the **University of Leeds, UK** — **10 credits, 92%, Distinction** — and works at the University of Ghana as an **Assistant to Teaching Assistants**. He also completed DCIT 104 Programming Fundamentals (C++).",
    ],
    [
      /contact|email|reach|hire|phone|linkedin|call/i,
      "**Contact Thaddeus** 📬\n\n- Email: tthaddeus75@gmail.com\n- LinkedIn: https://www.linkedin.com/in/thaddeus-tagoe-2388393a0/\n- GitHub: https://github.com/ThaddeusHackz\n\nUse the contact form here, or email directly — he replies fast.",
    ],
    [
      /who|about|thaddeus|tagoe|introduce|bio|intro/i,
      "**Thaddeus Nii Teiko Tagoe** 👋\n\nSoftware Engineer, Full-stack & AI Engineer and Digital Forensic Analyst from Accra, Ghana. IT student at the University of Ghana, Assistant to Teaching Assistants in its Computer Science department, and a GitHub Developer Program member. He builds full-stack products, AI agents and developer tools in public under **ThaddeusTechz**.",
    ],
  ];

  for (const [re, answer] of checks) {
    if (re.test(s)) return answer;
  }

  return (
    "**Thaddeus AI — offline knowledge base**\n\nI can answer questions about Thaddeus Tagoe: his **background, projects, skills, experience, partnerships, achievements, education and contact details**.\n\nTry asking:\n- “Who is Thaddeus and what does he do?”\n- “What projects has he built?”\n- “What has he achieved on GitHub?”\n- “Tell me about his partnerships.”\n- “How can I hire or contact him?”\n\nLive multi-model answers activate automatically once the site owner connects an `OPENROUTER_API_KEY`."
  );
}
