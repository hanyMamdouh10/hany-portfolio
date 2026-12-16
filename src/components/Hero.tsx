"use client";

import { useState } from "react";
import Image from "next/image";
import { PROFILE } from "@/data/portfolio";
import { ArrowRight, Mail, MapPin, Copy, Check } from "lucide-react";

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

      <div className="relative mx-auto max-w-[1360px] px-4 pt-10 pb-14 sm:px-10 sm:pt-20 sm:pb-20 lg:px-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Calm, Executive Narrative */}
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-[11px] text-zinc-300 sm:gap-2.5 sm:px-3.5 sm:text-xs">
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
              <span className="leading-snug">Available for Cloud &amp; Infrastructure Engineering Roles</span>
            </div>

            <h1 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-[#f3f2ee] sm:mt-6 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Designing resilient cloud &amp; enterprise infrastructure,{" "}
              <span className="text-sky-300/90">hardened from day one.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-[15px] leading-[1.75] text-zinc-300/85 sm:mt-6 sm:text-[17.5px]">
              I&apos;m <strong className="font-medium text-[#f3f2ee]">{PROFILE.name}</strong>, a{" "}
              <strong className="font-medium text-[#f3f2ee]">Cloud &amp; Infrastructure Engineer</strong>{" "}
              and Computer Science graduate (June 2026), currently completing NTI&apos;s 420-hour Cloud
              Solutions Architect program across <span className="text-zinc-100">RHEL</span>,{" "}
              <span className="text-zinc-100">VMware vSphere 8</span>,{" "}
              <span className="text-zinc-100">AWS</span>,{" "}
              <span className="text-zinc-100">Docker / Kubernetes / OpenShift</span>, and{" "}
              <span className="text-zinc-100">Huawei Cloud</span>. I combine Linux administration and
              Python/Bash automation with Web/API and Network Security fundamentals to deploy and harden
              scalable environments.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500/90 px-4 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-sky-400 sm:px-5 sm:py-3"
              >
                <span>Explore Live Systems</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/[0.2] hover:bg-white/[0.06] sm:px-5 sm:py-3"
              >
                <Mail className="h-4 w-4 text-zinc-400" />
                <span>Get in Touch</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex max-w-full items-center gap-2 rounded-xl px-2 py-2 font-mono-tech text-xs text-zinc-400 transition-colors hover:text-zinc-200 sm:px-3 sm:py-2.5"
                title="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span className="text-emerald-400">Copied email</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Minimalist, Eye-Comfort Portrait Card */}
          <div className="mx-auto w-full max-w-[300px] min-w-0 sm:max-w-[320px] lg:col-span-5 lg:ml-auto lg:max-w-[350px]">
            <div className="card-elevated overflow-hidden rounded-2xl border border-white/[0.08] shadow-2xl shadow-black/30">
              <div className="relative aspect-[4/4.15] w-full overflow-hidden bg-[#14171d]">
                <Image
                  src="/hany.jpeg"
                  alt="Hany Mamdouh — Cloud & Infrastructure Engineer"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 320px, 350px"
                  className="object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#14171d] via-[#14171d]/40 to-transparent" />
              </div>

              <div className="px-4 py-4 sm:px-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#f3f2ee]">{PROFILE.name}</p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-zinc-400">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-sky-400/80" />
                      <span className="truncate">Toukh, Qalyubia, Egypt</span>
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      title="GitHub"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-300 transition-colors hover:border-white/[0.2] hover:text-white"
                    >
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.07.78 2.16v3.2c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                      </svg>
                    </a>

                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      title="LinkedIn"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-300 transition-colors hover:border-white/[0.2] hover:text-white"
                    >
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.58c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94V21h-4V9Z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean 4-Column Core Focus Bar */}
        <div className="mt-12 grid grid-cols-1 gap-5 border-t border-[var(--border)] pt-7 sm:mt-16 sm:grid-cols-2 sm:gap-6 sm:pt-8 lg:grid-cols-4 lg:gap-8">
          {[
            {
              label: "Cloud & Virtualization",
              lines: ["AWS · Huawei Cloud", "VMware\u00A0vSphere\u00A08"],
            },
            {
              label: "Operating Systems",
              lines: ["RHEL · Ubuntu Linux", "Windows"],
            },
            {
              label: "Containers & Automation",
              lines: ["Docker · Kubernetes", "OpenShift · Python/Bash"],
            },
            {
              label: "Networking & Security",
              lines: ["CCNA · OWASP\u00A0Top\u00A010", "Cloud & Linux Security"],
            },
          ].map((item) => (
            <div key={item.label} className="min-w-0">
              <p className="text-xs text-zinc-400">{item.label}</p>
              <div className="mt-1.5 text-sm font-medium leading-relaxed text-[#eceae4]">
                {item.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
