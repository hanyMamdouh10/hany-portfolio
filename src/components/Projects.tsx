"use client";

import { useEffect, useState } from "react";
import { PROJECTS, ProjectFilter, ProjectItem } from "@/data/portfolio";
import { CONFIG_PROOFS } from "@/data/configProofs";
import { LiveSystemSimulator } from "@/components/simulators/LiveSystemSimulator";
import { ArchitectureDiagram } from "@/components/diagrams/ArchitectureDiagram";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";
import {
  ArrowUpRight,
  Code2,
  Cpu, Network,
  Copy,
  Check,
  Maximize2,
  X,
  CheckCircle2,
} from "lucide-react";

const FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All Systems (6)" },
  { id: "cloud", label: "AWS Cloud" },
  { id: "containers-ai", label: "Containers & AI" },
  { id: "linux", label: "Linux Ops" },
];

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [activeViews, setActiveViews] = useState<Record<string, "sim" | "config" | "arch">>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedProject, setExpandedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.filterGroup === filter);

  const setView = (id: string, view: "sim" | "config" | "arch") => {
    setActiveViews((prev) => ({ ...prev, [id]: view }));
  };

  const handleCopy = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  useEffect(() => {
    if (!expandedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpandedProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [expandedProject]);

  return (
    <section id="projects" className="border-b border-[var(--border)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="font-mono-tech text-xs font-medium tracking-wider text-blue-400">
                INTERACTIVE ARCHITECTURE LAB
              </p>
              <h2 className="mt-2.5 text-balance text-2xl font-semibold tracking-[-0.025em] text-zinc-50 sm:text-3xl">
                Test each system live — with{" "}
                <span className="whitespace-nowrap">trade-offs</span> &amp; IaC proof.
              </h2>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-zinc-400 sm:text-base">
                Trigger an AWS failover, test Linux guardrails, probe an air-gapped network, or
                inspect the real Terraform &amp; Docker configs.
              </p>
            </div>

            <div className="inline-flex shrink-0 flex-wrap gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-1">
              {FILTERS.filter((f) => f.id === "all" || PROJECTS.some((p) => p.filterGroup === f.id)).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    filter === f.id
                      ? "bg-blue-500 text-white"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="space-y-8">
          {visibleProjects.map((project) => {
            const view = activeViews[project.id] ?? "sim";
            const proof = CONFIG_PROOFS[project.diagramId];

            return (
              <Reveal key={project.id}>
                <SpotlightCard className="card-elevated rounded-2xl border border-[var(--border)] transition-colors hover:border-zinc-700/80">
                  <article id={project.id} className="scroll-mt-24">
                    {/* Header */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] px-5 py-4 sm:px-7">
                      <div className="flex items-center gap-3">
                        <span className="font-mono-tech text-xs font-semibold text-blue-400">
                          {project.index}
                        </span>
                        <span className="h-3.5 w-px bg-zinc-800" />
                        <span className="text-xs font-medium text-zinc-400">{project.category}</span>
                      </div>

                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="inline-flex rounded-lg border border-zinc-800 bg-zinc-950 p-0.5">
                          <button
                            type="button"
                            onClick={() => setView(project.id, "sim")}
                            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                              view === "sim"
                                ? "bg-zinc-800 text-zinc-100"
                                : "text-zinc-400 hover:text-zinc-200"
                            }`}
                          >
                            <Cpu className="h-3.5 w-3.5" />
                            <span>Live Simulator</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setView(project.id, "arch")}
                            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                              view === "arch"
                                ? "bg-zinc-800 text-zinc-100"
                                : "text-zinc-400 hover:text-zinc-200"
                            }`}
                          >
                            <Network className="h-3.5 w-3.5" />
                            <span>Architecture</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setView(project.id, "config")}
                            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                              view === "config"
                                ? "bg-zinc-800 text-zinc-100"
                                : "text-zinc-400 hover:text-zinc-200"
                            }`}
                          >
                            <Code2 className="h-3.5 w-3.5" />
                            <span>IaC &amp; Config</span>
                          </button>
                        </div>

                        {(view === "sim" || view === "arch") && (
                          <button
                            type="button"
                            onClick={() => setExpandedProject(project)}
                            title="Open fullscreen simulator"
                            className="hidden items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-400 transition-colors hover:border-blue-500/50 hover:text-zinc-100 sm:inline-flex"
                          >
                            <Maximize2 className="h-3.5 w-3.5" />
                            <span>Expand</span>
                          </button>
                        )}

                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 transition-colors hover:text-blue-400"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="grid divide-y divide-[var(--border)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
                      <div className="flex flex-col justify-between gap-4 p-5 sm:p-6 lg:col-span-7">
                        {view === "sim" ? (
                          <LiveSystemSimulator diagramId={project.diagramId} />
                        ) : view === "arch" ? (
                          <ArchitectureDiagram diagramId={project.diagramId} />
                        ) : (
                          <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[#090B10]">
                            <div className="flex items-center justify-between border-b border-[var(--border)] bg-[#0E1118] px-4 py-2.5 font-mono-tech text-[11px]">
                              <span className="text-blue-400">{proof.filename}</span>
                              <button
                                type="button"
                                onClick={() => handleCopy(project.id, proof.code)}
                                className="inline-flex items-center gap-1 text-zinc-400 hover:text-zinc-100"
                              >
                                {copiedId === project.id ? (
                                  <>
                                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                                    <span className="text-emerald-400">Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3.5 w-3.5" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>
                            </div>
                            <pre className="overflow-x-auto p-4 font-mono-tech text-xs leading-relaxed text-zinc-200">
                              <code>{proof.code}</code>
                            </pre>
                            <div className="border-t border-[var(--border)] bg-[#06070A] px-4 py-2.5 text-xs text-zinc-500">
                              {proof.caption}
                            </div>
                          </div>
                        )}

                        <div className="space-y-3">
                          <div className="grid grid-cols-3 divide-x divide-[var(--border)] overflow-hidden rounded-xl border border-[var(--border)] bg-zinc-950/70">
                            {project.metrics.map((metric) => (
                              <div key={metric.label} className="px-3.5 py-2.5">
                                <p className="text-[10.5px] text-zinc-500">{metric.label}</p>
                                <p className="mt-0.5 font-mono-tech text-xs font-medium text-zinc-100">
                                  {metric.value}
                                </p>
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            {project.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-zinc-800/90 bg-zinc-950/60 px-2.5 py-1 font-mono-tech text-[11px] text-zinc-400"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col justify-center p-5 sm:p-6 lg:col-span-5">
                        <h3 className="text-xl font-semibold tracking-[-0.02em] text-zinc-50">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                          {project.summary}
                        </p>

                        <div className="mt-5 rounded-xl border border-blue-500/20 bg-blue-500/[0.06] p-4">
                          <p className="font-mono-tech text-[10px] font-medium tracking-wider text-blue-400">
                            KEY DECISION &amp; TRADE-OFF
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-zinc-200">
                            {project.architectureDecision}
                          </p>
                        </div>

                        <div className="mt-5">
                          <p className="font-mono-tech text-[10px] tracking-wider text-zinc-500">
                            IMPLEMENTATION HIGHLIGHTS
                          </p>
                          <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-zinc-300">
                            {project.outcomes.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </article>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Interactive Modal */}
      {expandedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setExpandedProject(null)}
        >
          <div
            className="w-full max-w-5xl rounded-2xl border border-zinc-800 bg-[#0d0f14] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono-tech text-xs text-blue-400">
                  {expandedProject.index} · {expandedProject.category}
                </p>
                <h3 className="text-lg font-semibold text-zinc-100">{expandedProject.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setExpandedProject(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {(activeViews[expandedProject.id] ?? "sim") === "arch" ? (
              <ArchitectureDiagram diagramId={expandedProject.diagramId} />
            ) : (
              <LiveSystemSimulator diagramId={expandedProject.diagramId} />
            )}
          </div>
        </div>
      )}
    </section>
  );
}
