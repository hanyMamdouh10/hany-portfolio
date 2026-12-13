import { ARCHITECTURE_PILLARS, PillarItem } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";
import { Network, SlidersHorizontal, Terminal, ShieldCheck } from "lucide-react";

const PILLAR_ICONS: Record<PillarItem["id"], typeof Network> = {
  availability: Network,
  cost: SlidersHorizontal,
  linux: Terminal,
  security: ShieldCheck,
};

export function ArchitecturePillars() {
  return (
    <section id="approach" className="border-b border-[var(--border)] py-16 sm:py-24">
      <Reveal className="mx-auto max-w-[1360px] px-4 sm:px-10 lg:px-14">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <p className="font-mono-tech text-xs font-medium tracking-wider text-blue-400">
            ARCHITECTURE APPROACH
          </p>
          <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-zinc-50 sm:text-3xl">
            How I design resilient cloud &amp; Linux systems.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Grounded in Well-Architected principles — balancing availability, operational clarity,
            cost discipline, and built-in security.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ARCHITECTURE_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id];
            return (
              <SpotlightCard
                key={pillar.id}
                className="card-elevated min-w-0 overflow-hidden rounded-2xl border border-[var(--border)] transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40"
              >
                <div className="flex h-full flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition-colors group-hover:border-blue-400/40 group-hover:bg-blue-500/15">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono-tech text-xs text-zinc-600">{pillar.number}</span>
                    </div>

                    <h3 className="mt-5 text-base font-semibold text-zinc-100">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {pillar.description}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-[var(--border)] pt-3.5 font-mono-tech text-[11px] text-zinc-500">
                    {pillar.deliverable}
                  </p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
