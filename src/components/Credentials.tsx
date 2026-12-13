import { CREDENTIALS } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function Credentials() {
  return (
    <section id="credentials" className="border-b border-[var(--border)] py-16 sm:py-24">
      <Reveal className="mx-auto max-w-[1360px] px-4 sm:px-10 lg:px-14">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <p className="font-mono-tech text-xs font-medium tracking-wider text-blue-400">
            TRAINING, EXPERIENCE &amp; EDUCATION
          </p>
          <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-zinc-50 sm:text-3xl">
            Intensive cloud training, teaching experience &amp; academic foundation.
          </h2>
        </div>

        <div className="card-elevated divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)]">
          {CREDENTIALS.map((item) => (
            <div
              key={item.id}
              className="grid gap-2.5 px-4 py-5 transition-colors hover:bg-white/[0.02] sm:px-6 md:grid-cols-12 md:items-center md:gap-4"
            >
              <div className="min-w-0 md:col-span-2">
                <span className="font-mono-tech text-xs text-blue-400">{item.category}</span>
              </div>
              <div className="min-w-0 md:col-span-4">
                <h3 className="text-sm font-semibold text-zinc-100">{item.title}</h3>
                <p className="mt-0.5 text-xs text-zinc-500">{item.organization}</p>
              </div>
              <div className="min-w-0 md:col-span-4">
                <p className="text-xs leading-relaxed text-zinc-400">{item.details}</p>
              </div>
              <div className="mt-1 md:col-span-2 md:mt-0 md:text-right">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono-tech text-[11px] whitespace-nowrap text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
