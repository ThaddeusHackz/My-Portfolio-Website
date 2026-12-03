import {
  Award,
  Code2,
  ExternalLink,
  GitMerge,
  Rocket,
  ShieldCheck,
  Star,
  Terminal,
  Trophy,
  Users,
} from "lucide-react";
import Section from "./Section";
import Reveal from "./Reveal";
import type { AchievementItem } from "@/lib/types";

const ICONS = {
  code: Code2,
  users: Users,
  "git-merge": GitMerge,
  rocket: Rocket,
  shield: ShieldCheck,
  star: Star,
  terminal: Terminal,
  award: Award,
  trophy: Trophy,
} as const;

type IconName = keyof typeof ICONS;

function iconFor(name: string) {
  const key = name in ICONS ? (name as IconName) : "award";
  return ICONS[key];
}

export default function Achievements({
  achievements,
  title,
  body,
  github,
}: {
  achievements: AchievementItem[];
  title: string;
  body: string;
  github: string;
}) {
  if (achievements.length === 0) return null;

  return (
    <Section id="achievements" index="06 /" kicker="Recognition" title={title} body={body}>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((a, i) => {
          const Icon = iconFor(a.icon);
          return (
            <Reveal key={a.id} delay={i * 0.06}>
              <a
                href={a.href}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-white/25 hover:bg-white/[0.04]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/12 bg-white/[0.04] transition group-hover:border-white/30">
                    <Icon className="h-5 w-5 text-[#9a9aa3] transition group-hover:text-white" />
                  </span>
                  <span className="rounded-full border border-white/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9a9aa3]">
                    {a.kind}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-white">{a.title}</h3>
                <p className="mt-1 font-mono text-xs text-[#6b6b74]">{a.issuer}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#9a9aa3]">{a.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#9a9aa3] transition group-hover:text-white">
                  Verify
                  <ExternalLink className="h-3 w-3" />
                </span>
              </a>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-10 text-center">
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-medium transition hover:bg-white hover:text-black"
        >
          See the full profile on GitHub
          <ExternalLink className="h-4 w-4" />
        </a>
      </Reveal>
    </Section>
  );
}
