"use client";

import { useState } from "react";
import Image from "next/image";
import { PROFILE } from "@/data/portfolio";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Copy,
  Check,
  Terminal,
  ShieldCheck,
  Layers,
} from "lucide-react";

export function Hero() {
  const [copied, setCopied] = useState(false);
  const [lens, setLens] = useState<"blueprint" | "threat">("blueprint");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const lensItems =
    lens === "blueprint"
      ? [
          {
            domain: "MULTI-CLOUD",
            spec: "AWS (SAA & Security) · Huawei HCCDP Migration",
            status: "VERIFIED",
          },
          {
            domain: "VIRTUALIZATION",
            spec: "VMware vSphere 8 (Datacenter ICM) · KVM / libvirt",
            status: "VERIFIED",
          },
          {
            domain: "ENTERPRISE OS",
            spec: "Red Hat Enterprise Linux 10 (RH124 / RH134)",
            status: "HARDENED",
          },
          {
            domain: "ORCHESTRATION",
            spec: "Red Hat OpenShift · Kubernetes · Docker Compose",
            status: "PRODUCTION",
          },
        ]
      : [
          {
            domain: "PERIMETER & NET",
            spec: "iptables Netns Isolation · firewalld Rich Rules",
            status: "100% DROP",
          },
          {
            domain: "KERNEL & MAC",
            spec: "SELinux Enforcing · auditd Watches · PAM faillock",
            status: "ENFORCED",
          },
          {
            domain: "CLOUD & IAM",
            spec: "Least-Privilege IAM · SCP Guardrails · ECDSA TLS",
            status: "ZERO-TRUST",
          },
          {
            domain: "OFFENSIVE & AI",
            spec: "Web/API & LLM Pentest · Deterministic Guardrails",
            status: "TOP 10% THM",
          },
        ];

  return (
    <section id="top" className="relative overflow-hidden border-b border-[var(--border)]">
      <div className="pointer-events-none absolute inset-0 hero-dots opacity-80" />
      <div className="pointer-events-none absolute inset-0 hero-glow" />

      <div className="relative mx-auto max-w-[1440px] px-6 pt-8 pb-12 sm:px-10 sm:pt-11 sm:pb-14 lg:px-14">
        {/* Top Architectural Telemetry Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4 font-mono-tech text-[11px]">
          <div className="flex items-center gap-2.5 text-zinc-400">
            <span className="inline-block h-2 w-2 rounded-xs bg-blue-500" />
            <span className="tracking-wider text-zinc-300">
              SYS.ARCH // {PROFILE.name.toUpperCase()}
            </span>
            <span className="hidden text-zinc-700 sm:inline">|</span>
            <span className="hidden text-zinc-500 sm:inline">
              CLOUD SOLUTIONS &amp; SECURITY ARCHITECTURE
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>AVAILABLE FOR CLOUD &amp; INFRASTRUCTURE ROLES</span>
            </span>
          </div>
        </div>

        {/* Main 12-Column Asymmetric Hero Grid */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Column: Executive Positioning & Verified Metrics */}
          <div className="lg:col-span-7">
            <h1 className="text-4xl font-semibold tracking-[-0.035em] text-zinc-50 sm:text-5xl lg:text-[3.75rem] lg:leading-[1.05]">
              Architecting resilient
              <br />
              <span className="text-blue-400">multi-cloud</span> &amp;{" "}
              <span className="text-zinc-200">zero-trust</span>
              <br />
              infrastructure.
            </h1>

            <p className="mt-6 max-w-2xl text-[15.5px] leading-relaxed text-zinc-400 sm:text-[17px]">
              I&apos;m <strong className="font-medium text-zinc-100">{PROFILE.name}</strong>, a{" "}
              <strong className="font-medium text-zinc-100">Cloud Solutions Architect</strong>{" "}
              designing fault-tolerant environments across{" "}
              <span className="text-zinc-200">AWS &amp; Huawei Cloud</span>,{" "}
              <span className="text-zinc-200">VMware vSphere 8</span>,{" "}
              <span className="text-zinc-200">Red Hat Enterprise Linux 10</span>, and{" "}
              <span className="text-zinc-200">OpenShift / Kubernetes</span> — backed by hands-on{" "}
              <span className="text-zinc-200">penetration testing &amp; cloud security</span> to
              eliminate architectural risk before deployment.
            </p>

            {/* Action Bar */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 rounded-lg bg-blue-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-400"
              >
                <Terminal className="h-4 w-4" />
                <span>Launch Live Architecture Lab</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#approach"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/75 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:text-white"
              >
                <span>Architecture Principles</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-800/90 bg-zinc-950/80 px-4 py-2.5 font-mono-tech text-xs text-zinc-300 transition-colors hover:border-blue-500/50 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied {PROFILE.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-zinc-400" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>

            {/* Verified Engineering Proof Strip */}
            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-[var(--border)] pt-6 sm:max-w-xl">
              <div>
                <p className="font-mono-tech text-xl font-semibold text-zinc-50 sm:text-2xl">
                  12 / 12
                </p>
                <p className="mt-1 text-xs text-zinc-400">Zero-Trust RHEL 10 Audits</p>
              </div>
              <div className="border-l border-[var(--border)] pl-4">
                <p className="font-mono-tech text-xl font-semibold text-blue-400 sm:text-2xl">
                  Top 10%
                </p>
                <p className="mt-1 text-xs text-zinc-400">TryHackMe Security Rank</p>
              </div>
              <div className="border-l border-[var(--border)] pl-4">
                <p className="font-mono-tech text-xl font-semibold text-emerald-400 sm:text-2xl">
                  36 / 36
                </p>
                <p className="mt-1 text-xs text-zinc-400">Policy Guardrail Pytests</p>
              </div>
            </div>
          </div>

          {/* Right Column: Swiss-Industrial Architect Dossier & Interactive Lens */}
          <div className="lg:col-span-5">
            <div className="card-elevated relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0c0e13] shadow-2xl shadow-black/50">
              {/* Blueprint Corner Ticks */}
              <span className="pointer-events-none absolute top-2 left-2 font-mono-tech text-[10px] text-zinc-700">
                +
              </span>
              <span className="pointer-events-none absolute top-2 right-2 font-mono-tech text-[10px] text-zinc-700">
                +
              </span>

              {/* Architect Identity Header */}
              <div className="flex items-center gap-4 border-b border-[var(--border)] p-5">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 sm:h-24 sm:w-24">
                  <Image
                    src="/hany.jpeg"
                    alt="Hany Mamdouh — Cloud Solutions Architect"
                    fill
                    priority
                    unoptimized
                    sizes="96px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="truncate text-lg font-semibold text-zinc-100">
                      {PROFILE.name}
                    </h2>
                    <div className="flex items-center gap-1.5">
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        title="GitHub (hanyMamdouh10)"
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-800 bg-zinc-950 text-zinc-400 transition-colors hover:border-blue-500/50 hover:text-white"
                      >
                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.07.78 2.16v3.2c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                        </svg>
                      </a>
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        title="LinkedIn"
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-800 bg-zinc-950 text-zinc-400 transition-colors hover:border-blue-500/50 hover:text-white"
                      >
                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.58c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94V21h-4V9Z" />
                        </svg>
                      </a>
                    </div>
                  </div>

                  <p className="mt-0.5 text-xs font-medium text-blue-400">
                    Cloud Solutions Architect · Security Background
                  </p>
                  <p className="mt-1 text-[11.5px] text-zinc-400">
                    B.Sc. Computer Science (3.4 GPA) · Benha University
                  </p>
                  <div className="mt-1.5 flex items-center gap-1.5 font-mono-tech text-[11px] text-zinc-500">
                    <MapPin className="h-3 w-3 text-blue-400" />
                    <span>Cairo, Egypt · UTC+2</span>
                  </div>
                </div>
              </div>

              {/* Interactive Blueprint / Threat Lens Switcher */}
              <div className="border-b border-[var(--border)] bg-zinc-950/70 px-5 py-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10.5px] tracking-wider text-zinc-500">
                    ARCHITECTURAL LENS
                  </span>
                  <div className="inline-flex rounded-lg border border-zinc-800 bg-[#090B10] p-0.5">
                    <button
                      type="button"
                      onClick={() => setLens("blueprint")}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono-tech text-[11px] transition-colors ${
                        lens === "blueprint"
                          ? "bg-blue-500/20 text-blue-300 ring-1 ring-blue-500/40"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      <Layers className="h-3 w-3" />
                      <span>Blueprint</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setLens("threat")}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono-tech text-[11px] transition-colors ${
                        lens === "threat"
                          ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      <ShieldCheck className="h-3 w-3" />
                      <span>Threat Lens</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Lens Specification Rows */}
              <div className="divide-y divide-[var(--border)] px-5 py-1">
                {lensItems.map((row) => (
                  <div key={row.domain} className="flex items-center justify-between gap-3 py-3">
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[10px] tracking-wider text-zinc-500">
                        {row.domain}
                      </p>
                      <p className="mt-0.5 truncate text-xs font-medium text-zinc-200">
                        {row.spec}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded border px-2 py-0.5 font-mono-tech text-[10px] ${
                        lens === "blueprint"
                          ? "border-blue-500/25 bg-blue-500/10 text-blue-300"
                          : "border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
                      }`}
                    >
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>

              {/* Card Footer */}
              <div className="flex items-center justify-between border-t border-[var(--border)] bg-[#090B10] px-5 py-2.5 font-mono-tech text-[11px] text-zinc-500">
                <span>github.com/hanyMamdouh10</span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-300 transition-colors hover:text-blue-400"
                >
                  <span>Repositories</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Architectural Spec Matrix */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[#0b0d12]/80 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {[
            {
              tag: "01 // MULTI-CLOUD",
              title: "AWS & Huawei Cloud",
              sub: "SAA-C03 · AWS Security · HCCDP Migration",
            },
            {
              tag: "02 // VIRTUALIZATION & OS",
              title: "VMware vSphere & RHEL 10",
              sub: "Datacenter ICM · RH124 / RH134 · KVM",
            },
            {
              tag: "03 // ORCHESTRATION",
              title: "OpenShift & Kubernetes",
              sub: "Enterprise Containers · Air-Gapped Compose",
            },
            {
              tag: "04 // SECURITY-BY-DESIGN",
              title: "Offensive & Cloud Security",
              sub: "Zero-Trust IAM · Web/API & LLM Pentest",
            },
          ].map((item) => (
            <div key={item.tag} className="p-4 sm:px-6 sm:py-4">
              <p className="font-mono-tech text-[10.5px] tracking-wider text-blue-400">
                {item.tag}
              </p>
              <p className="mt-1 text-sm font-semibold text-zinc-100">{item.title}</p>
              <p className="mt-0.5 text-xs text-zinc-400">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
