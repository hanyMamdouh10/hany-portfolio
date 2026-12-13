"use client";

import { useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { Copy, Check, ArrowUpRight, FileDown } from "lucide-react";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="relative overflow-hidden py-16 sm:py-24">
      <div
        className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-[38rem] max-w-full -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: "rgba(59, 130, 246, 0.12)" }}
      />

      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-10 lg:px-14">
        <div className="grid gap-8 pb-12 sm:gap-10 sm:pb-16 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono-tech text-xs font-medium tracking-wider text-blue-400">
              CONTACT
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-4xl">
              Let&apos;s build reliable cloud infrastructure together.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-400">
              {PROFILE.location} · Open to Cloud &amp; Infrastructure Engineer, Associate Solutions Architect, and DevSecOps
              Infrastructure roles.
            </p>
          </div>

          <div className="flex min-w-0 flex-col gap-3 lg:col-span-5">
            <button
              type="button"
              onClick={handleCopy}
              className="card-elevated flex items-center justify-between gap-3 rounded-xl border border-zinc-800 px-4 py-3.5 text-left transition-colors hover:border-blue-500/50"
            >
              <span className="min-w-0 truncate font-mono-tech text-xs text-zinc-100 sm:text-sm">
                {PROFILE.email}
              </span>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-blue-400">
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </span>
            </button>

            <div className="grid grid-cols-3 divide-x divide-[var(--border)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-card)]">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-3 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/[0.03] hover:text-white"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-3 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/[0.03] hover:text-white"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-3 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/[0.03] hover:text-white"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>CV</span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-[var(--border)] pt-6 text-center text-xs text-zinc-500 sm:flex-row sm:text-left">
          <p>© 2026 {PROFILE.name}. All rights reserved.</p>
          <p className="font-mono-tech text-[11px]">Built with Next.js · Container-Ready</p>
        </div>
      </div>
    </footer>
  );
}
