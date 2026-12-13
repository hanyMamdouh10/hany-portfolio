import { SKILL_GROUPS, SkillGroup } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";
import { Cloud, Server, Cpu, Shield } from "lucide-react";

const GROUP_ICONS: Record<SkillGroup["id"], typeof Cloud> = {
  cloud: Cloud,
  linux: Server,
  "ai-data": Cpu,
  security: Shield,
};

export function Skills() {
  return (
    <section id="skills" className="border-b border-[var(--border)] py-16 sm:py-24">
      <Reveal className="mx-auto max-w-[1360px] px-4 sm:px-10 lg:px-14">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <p className="font-mono-tech text-xs font-medium tracking-wider text-blue-400">
            TECHNICAL SKILLS
          </p>
          <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-zinc-50 sm:text-3xl">
            Core cloud, systems, automation &amp; security stack.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Tools and platforms I use to design, automate, deploy, and harden cloud, Linux, and containerized environments.
          </p>
        </div>

        <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => {
            const Icon = GROUP_ICONS[group.id];
            return (
              <SpotlightCard
                key={group.id}
                className="card-elevated min-w-0 overflow-hidden rounded-2xl border border-[var(--border)] transition-colors hover:border-blue-500/35"
              >
                <div className="p-5 sm:p-6">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-zinc-100">{group.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400">{group.subtitle}</p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--border)] pt-5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-zinc-800 bg-zinc-950/80 px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-blue-500/40 hover:text-zinc-50 sm:px-3"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
