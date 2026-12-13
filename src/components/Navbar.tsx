"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { FileDown, Menu, X } from "lucide-react";

const LINKS = [
  { id: "approach", label: "Approach", href: "#approach" },
  { id: "projects", label: "Live Systems", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "credentials", label: "Credentials", href: "#credentials" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;

      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 40) {
        setActiveId("contact");
        return;
      }

      const offset = window.scrollY + 140;
      let current = "";
      for (const link of LINKS) {
        const sec = document.getElementById(link.id);
        if (sec && sec.offsetTop <= offset) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[#111317]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-2 px-4 sm:px-10 lg:px-14">
        <a href="#top" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-blue-500/40 bg-blue-500/10 font-mono-tech text-xs font-semibold text-blue-400">
            HM
          </span>
          <span className="whitespace-nowrap text-sm font-semibold tracking-tight text-zinc-100">
            {PROFILE.name}
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${
                  isActive
                    ? "bg-white/[0.07] font-medium text-zinc-50"
                    : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={PROFILE.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-2 text-xs font-medium text-zinc-100 transition-colors hover:border-blue-500/50 hover:text-blue-400 sm:px-3.5"
          >
            <FileDown className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">Download CV</span>
            <span className="sm:hidden">CV</span>
          </a>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 hover:text-zinc-100 md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[var(--border)] bg-[#111317] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1.5">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm ${
                  activeId === link.id ? "bg-white/[0.07] font-medium text-white" : "text-zinc-300"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-2.5 text-sm font-medium text-blue-300"
            >
              <FileDown className="h-4 w-4" />
              <span>Download Full CV (PDF)</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
