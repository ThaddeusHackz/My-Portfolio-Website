// ─── Content migrations ────────────────────────────────────────────────────
// The store is seeded from lib/cms.ts only on first boot, so an install that
// already has data/db.json (or a PostgreSQL snapshot) keeps the old copy.
// Every content release bumps CONTENT_VERSION and adds a step below. A step
// only touches entries that still hold the previous defaults, so anything
// edited in the admin panel survives the upgrade.

import {
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_CONTENT,
  DEFAULT_EXPERIENCE,
  DEFAULT_KNOWLEDGE,
  DEFAULT_PROJECTS,
  DEFAULT_SKILLS,
} from "./cms";
import type {
  AchievementItem,
  Database,
  ExperienceItem,
  KnowledgeItem,
  Project,
  SiteContent,
  Skill,
} from "./types";

/** Bump when lib/cms.ts defaults change in a way existing installs should get. */
export const CONTENT_VERSION = 2;

// ── Previous defaults for everything release 2 changed ─────────────────────
// Generated from the release-1 lib/cms.ts. Only the fields that changed are
// listed; a stored field is refreshed when it still equals the value here.

const PREVIOUS_CONTENT: Partial<SiteContent> = {
  heroRole: "Software Developer · Digital Forensic Analyst · AI Prompt Engineer",
  heroBody:
    "I build production-grade full-stack systems and autonomous AI agents — from multilingual assistants to national-scale intelligence platforms. Currently engineering AI with the University of Ghana's Department of Computer Science and collaborating internationally.",
  aboutBody:
    "Thaddeus Nii Teiko Tagoe is an Information Technology student and applied AI engineer at the University of Ghana. He ships complete products — frontend, backend, database, admin tooling and AI orchestration — under his engineering brand ThaddeusTechz. His work spans AI-driven agriculture, national disease forecasting, global monitoring dashboards and remote-systems automation, with a forensic-grade attention to security, reliability and graceful degradation.",
  aboutFacts:
    "BSc Information Technology (in progress) · University of Leeds, UK: Computational Thinking (LISS1060), 10 credits, 92%, Distinction · Assistant to Teaching Assistants, Dept. of Computer Science, University of Ghana · Software Engineering Team member under Dr. Prince Boakye-Sekyerehene · Research partnership with Dr. Costas Loizou, University of Leeds (2026)",
  projectsBody:
    "Every project below is live, open-source and production-oriented — each one ships with an admin panel, AI fallback chains and Render-ready deployment.",
  skillsBody:
    "Full-stack across the modern web, with a deep specialisation in AI orchestration, multi-model fallback and digital forensics.",
  footerBlurb:
    "Thaddeus Tagoe — Software Developer, Digital Forensic Analyst & AI Prompt Engineer. Accra, Ghana.",
};

const PREVIOUS_PROJECTS: Record<string, Partial<Project>> = {
  prj_agriai: {
    featured: true,
  },
  prj_onehealth: {
    description:
      "A decision-support command layer for the Ghana Health Service: probabilistic disease forecasting, document vision, live search and a One Health signal desk. Powered by a single OpenRouter key with an automatic cross-provider fallback chain (OpenAI → Gemini → Claude → DeepSeek → Llama → free models).",
    stack: ["Next.js", "TypeScript", "OpenRouter", "Recharts", "PostgreSQL"],
    featured: true,
  },
  prj_worldgpz: {
    description:
      "A live global intelligence dashboard aggregating multiple real-world providers (energy, markets, weather, incidents) into one operational screen — React/Vite frontend with a Node service layer, auth and an admin console.",
    stack: ["React", "Vite", "JavaScript", "Node.js", "Express"],
    featured: true,
  },
  prj_ivy: {
    tagline: "AI research & intelligence tooling",
    description:
      "A Python intelligence toolset for structured AI research — collecting, normalising and surfacing curated information on frontier AI systems and institutions.",
    stack: ["Python"],
    featured: true,
  },
};

/** Entries dropped by release 2, with the repo link they had (renamed or empty). */
const REMOVED_PROJECTS: Record<string, string> = {
  prj_game: "https://github.com/ThaddeusHackz/GAME",
  prj_the_game: "https://github.com/ThaddeusHackz/THE-GAME",
  prj_rdp: "https://github.com/ThaddeusHackz/RDP-universal-",
};

const PREVIOUS_EXPERIENCE: Record<string, Partial<ExperienceItem>> = {
  exp_founder: {
    highlights: [
      "Designed and shipped AgriAI 2.0, ONE HEALTH GHANA and WORLDGPZ — full-stack products with admin panels and AI fallback chains.",
      "Architected an OpenRouter multi-model fallback layer (single key → cross-provider automatic failover).",
      "Productionised Render blueprints, PostgreSQL mirrors and graceful offline degradation.",
    ],
  },
};

const PREVIOUS_KNOWLEDGE: Record<string, Partial<KnowledgeItem>> = {
  kno_who: {
    answer:
      "**Thaddeus Nii Teiko Tagoe** is a Software Developer, Digital Forensic Analyst and AI Prompt Engineer based in Accra, Ghana. He is an Information Technology student at the University of Ghana (Department of Computer Science) and works as an Assistant to Teaching Assistants there. He ships full-stack products and autonomous AI agents under his brand **ThaddeusTechz**.",
  },
  kno_projects: {
    keywords: "projects, work, agriai, one health, worldgpz, github, portfolio",
    answer:
      "**Selected projects (all on GitHub):**\n\n- **AgriAI 2.0** — multilingual AI farming assistant for Ghana (Next.js, Gemini + Cloudflare fallback, admin panel).\n- **ONE HEALTH GHANA** — national disease forecasting & early-warning system for the Ghana Health Service (OpenRouter multi-model fallback).\n- **WORLDGPZ** — global monitoring dashboard by ThaddeusTechz.\n- **IVY LEAGUE INFO ON AI** — Python AI research tooling.\n- **RDP Universal** — remote-systems automation toolkit.\n\nFull list: https://github.com/ThaddeusHackz",
  },
  kno_skills: {
    keywords: "skills, stack, technologies, languages, tools",
    answer:
      "**Capability stack:** TypeScript, JavaScript, Python, C++, SQL, Shell · Next.js/React, Tailwind CSS v4, Framer Motion · Node.js, PostgreSQL · OpenRouter orchestration, prompt engineering, RAG, vision · digital forensics & OSINT · Git, Docker, Render, Linux.",
  },
  kno_hire: {
    answer:
      "Thaddeus combines a full-stack engineering range (frontend → backend → database → admin tooling) with production AI orchestration and a digital-forensics mindset for reliability and security. He has shipped complete, deployable products end-to-end — not just prototypes — with graceful degradation and Render-ready operations.",
  },
};

// ── Helpers ────────────────────────────────────────────────────────────────

type WithId = { id: string };

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

function normaliseUrl(url: unknown) {
  return String(url ?? "")
    .trim()
    .replace(/\/+$/, "")
    .toLowerCase();
}

/**
 * Bring a stored list up to date without discarding admin edits:
 * - entries a release dropped are removed (only while they still point at the
 *   old repo, so a repurposed entry survives);
 * - entries a release changed take the new default for each field that still
 *   holds the previous default — edited fields keep the edited value;
 * - new default entries are added;
 * - the result follows the default order, and anything the admin added keeps
 *   its own content and follows the defaults.
 */
function mergeList<T extends WithId>(
  stored: T[],
  defaults: T[],
  previous: Record<string, Partial<T>>,
  options: { drop?: (item: T) => boolean } = {},
): T[] {
  const drop = options.drop;
  const kept = drop ? stored.filter((item) => !drop(item)) : [...stored];
  const byId = new Map(kept.map((item) => [item.id, item]));
  const defaultIds = new Set(defaults.map((item) => item.id));

  const merged = defaults.map((next) => {
    const item = byId.get(next.id);
    if (!item) return { ...next };
    const prev = previous[item.id] as Record<string, unknown> | undefined;
    if (!prev) return item;
    const out = { ...item } as Record<string, unknown>;
    for (const [key, value] of Object.entries(next)) {
      if (key === "id") continue;
      if (!(key in out) || (key in prev && same(out[key], prev[key]))) out[key] = value;
    }
    return out as T;
  });

  for (const item of kept) {
    if (!defaultIds.has(item.id)) merged.push(item);
  }
  return merged;
}

// ── Migrations ─────────────────────────────────────────────────────────────

/** Release 2 — new GitHub projects, skills, achievements and refreshed copy. */
function release2(db: Database): void {
  db.projects = mergeList<Project>(db.projects, DEFAULT_PROJECTS, PREVIOUS_PROJECTS, {
    drop: (project) => {
      const oldRepo = REMOVED_PROJECTS[project.id];
      return Boolean(oldRepo) && normaliseUrl(project.repo) === normaliseUrl(oldRepo);
    },
  });
  db.experience = mergeList<ExperienceItem>(db.experience, DEFAULT_EXPERIENCE, PREVIOUS_EXPERIENCE);
  db.skills = mergeList<Skill>(db.skills, DEFAULT_SKILLS, {});
  db.knowledge = mergeList<KnowledgeItem>(db.knowledge, DEFAULT_KNOWLEDGE, PREVIOUS_KNOWLEDGE);
  // Achievements are new in this release, so older documents have no list yet.
  const achievements = Array.isArray(db.achievements) ? db.achievements : [];
  db.achievements = mergeList<AchievementItem>(achievements, DEFAULT_ACHIEVEMENTS, {});

  const content = { ...db.content } as Record<string, unknown>;
  for (const [key, prev] of Object.entries(PREVIOUS_CONTENT)) {
    if (content[key] === prev) content[key] = DEFAULT_CONTENT[key as keyof SiteContent];
  }
  db.content = content as unknown as SiteContent;
}

const STEPS: Record<number, (db: Database) => void> = {
  2: release2,
};

/**
 * Apply every pending content migration in order. Returns true when the
 * document changed and should be persisted. A failing step leaves the
 * document untouched and is retried on the next boot.
 */
export function migrate(db: Database): boolean {
  const from = Number.isFinite(db.schemaVersion) ? Number(db.schemaVersion) : 1;
  if (from >= CONTENT_VERSION) return false;

  try {
    const draft = structuredClone(db);
    for (let version = from + 1; version <= CONTENT_VERSION; version++) {
      STEPS[version]?.(draft);
    }
    draft.schemaVersion = CONTENT_VERSION;
    Object.assign(db, draft);
  } catch (err) {
    console.error("[migrate] content migration failed, keeping stored content:", (err as Error).message);
    return false;
  }
  return true;
}
