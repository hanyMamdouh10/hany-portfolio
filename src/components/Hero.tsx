"use client";

import { useState } from "react";
import Image from "next/image";
import { PROFILE } from "@/data/portfolio";
import { ArrowRight, Mail, MapPin, Copy, Check, Zap } from "lucide-react";

export function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="top" className="relative overflow-hidden border-b border-[var(--border)]">
      <div className="pointer-events-none absolute inset-0 hero-dots" />
      <div className="pointer-events-none absolute inset-0 hero-glow" />

      <div className="relative mx-auto max-w-[1440px] px-6 pt-10 pb-12 sm:px-10 sm:pt-14 sm:pb-14 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-zinc-800/90 bg-zinc-900/80 px-3.5 py-1.5 text-xs text-zinc-300 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for Cloud Solutions Architect &amp; Infrastructure Roles</span>
            </div>

            <h1 className="text-4xl font-semibold tracking-[-0.035em] text-zinc-50 sm:text-5xl lg:text-[3.65rem] lg:leading-[1.06]">
              Architecting resilient,
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent">
                multi-cloud &amp; zero-trust systems.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-zinc-400 sm:text-[17.5px]">
              I&apos;m <strong className="font-medium text-zinc-100">{PROFILE.name}</strong>, a{" "}
              <strong className="font-medium text-zinc-100">Cloud Solutions Architect</strong>{" "}
              specializing in AWS &amp; Huawei Cloud architecture, VMware vSphere virtualization, Red
              Hat Enterprise Linux, and OpenShift/Kubernetes orchestration — backed by hands-on
              penetration testing and cloud security engineering to build production systems hardened
              from day one.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-400"
              >
                <Zap className="h-4 w-4" />
                <span>Try Live Architecture Lab</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:text-white"
              >
                <Mail className="h-4 w-4 text-zinc-400" />
                <span>Get in Touch</span>
              </a>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[290px] lg:col-span-4 lg:ml-auto lg:max-w-[330px]">
            <div className="card-elevated overflow-hidden rounded-2xl border border-[var(--border)] shadow-2xl shadow-blue-950/20 transition-colors hover:border-blue-500/40">
              <div className="relative aspect-[4/4.1] w-full overflow-hidden bg-zinc-950">
                <Image
                  src="/hany.jpeg"
                  alt="Hany Mamdouh — Cloud Solutions Architect"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 290px, 330px"
                  className="object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0e1015] to-transparent" />
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-3">
                <div className="flex items-center gap-1.5 font-mono-tech text-[11px] text-zinc-400">
                  <MapPin className="h-3.5 w-3.5 text-blue-400" />
                  <span>Cairo, Egypt</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    title="GitHub"
                    className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-800 bg-zinc-950/80 text-zinc-400 transition-colors hover:border-blue-500/50 hover:text-white"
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
                    className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-800 bg-zinc-950/80 text-zinc-400 transition-colors hover:border-blue-500/50 hover:text-white"
                  >
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.58c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94V21h-4V9Z" />
                    </svg>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy Email"
                    title={copied ? "Email Copied!" : `Copy ${PROFILE.email}`}
                    className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-800 bg-zinc-950/80 text-zinc-400 transition-colors hover:border-blue-500/50 hover:text-white"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 divide-y divide-[var(--border)] border-t border-[var(--border)] pt-2 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {[
            { label: "Multi-Cloud Architecture", value: "AWS (SAA & Security) · Huawei Cloud" },
            { label: "Virtualization & Linux", value: "VMware vSphere 8 · RHEL 10 (RH124/134)" },
            { label: "Containers & Orchestration", value: "OpenShift · Kubernetes · Docker" },
            { label: "Offensive & Cloud Security", value: "Zero-Trust IAM · Web/API & AI Pentest" },
          ].map((item) => (
            <div key={item.label} className="px-4 py-3.5 first:pl-0 last:pr-0 sm:px-6">
              <p className="text-[11px] text-zinc-500">{item.label}</p>
              <p className="mt-0.5 text-sm font-medium text-zinc-100">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
