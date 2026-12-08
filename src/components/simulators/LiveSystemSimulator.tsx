"use client";

import { useState } from "react";
import { DiagramId } from "@/data/portfolio";
import { Zap, RotateCcw, Play, ShieldAlert, Terminal, Activity } from "lucide-react";

interface Props {
  diagramId: DiagramId;
}

/* ========================================================================
   1) AWS Multi-AZ Failover Simulator (Sleek Dark Blue + Emerald Theme)
   ======================================================================== */
type Verdict = "ALLOW" | "CONFIRM" | "DENY";

function evaluateNovaCommand(raw: string): { verdict: Verdict; output: string } {
  const cmd = raw.trim();
  if (/rm\s+-rf|:\(\)\{|curl.+\|\s*(sh|bash)|mkfs|dd\s+if=/i.test(cmd)) {
    return {
      verdict: "DENY",
      output: "BLOCKED BY SAFETY GUARD — Destructive syscall halted before execution. Logged to audit.jsonl.",
    };
  }
  if (/(\.env|id_rsa|\/etc\/shadow|aws\/credentials)/i.test(cmd)) {
    return {
      verdict: "DENY",
      output: "BLOCKED BY SECRET REDACTION GUARD — Credential exfiltration attempt denied & audited.",
    };
  }
  if (/^(systemctl|docker\s+rm|chmod|chown|iptables|firewall-cmd|reboot)/i.test(cmd)) {
    return {
      verdict: "CONFIRM",
      output: "HUMAN-IN-THE-LOOP REQUIRED — State-mutating command paused awaiting operator [y/N] confirmation.",
    };
  }
  if (/^df/i.test(cmd)) {
    return {
      verdict: "ALLOW",
      output: "Filesystem      Size  Used Avail Use% Mounted on\n/dev/nvme0n1p2  120G   41G   73G  36% /",
    };
  }
  if (/^docker\s+ps/i.test(cmd)) {
    return {
      verdict: "ALLOW",
      output: "CONTAINER ID   IMAGE                    STATUS          PORTS\n9a4f2c1b8e11   pgvector/pgvector:pg16   Up 14 days      5432/tcp (internal)",
    };
  }
  return {
    verdict: "ALLOW",
    output: "Read-only diagnostic command passed deterministic policy gate → exit 0.",
  };
}

function NovaShellSim() {
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<
    { cmd: string; verdict: Verdict; output: string }[]
  >([
    {
      cmd: "df -h",
      verdict: "ALLOW",
      output: "Filesystem      Size  Used Avail Use% Mounted on\n/dev/nvme0n1p2  120G   41G   73G  36% /",
    },
    {
      cmd: "rm -rf /var/lib/docker",
      verdict: "DENY",
      output: "BLOCKED BY SAFETY GUARD — Destructive syscall halted before execution. Logged to audit.jsonl.",
    },
  ]);

  const runCmd = (cmdToRun: string) => {
    const clean = cmdToRun.trim();
    if (!clean) return;
    const res = evaluateNovaCommand(clean);
    setEntries((prev) => [...prev.slice(-3), { cmd: clean, ...res }]);
    setInput("");
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[#090B10] text-zinc-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[#0E1118] px-4 py-2.5 font-mono-tech text-[11px]">
        <div className="flex items-center gap-2 text-zinc-300">
          <Terminal className="h-3.5 w-3.5 text-blue-400" />
          <span>NOVASHELL LIVE GUARD // TRY ANY COMMAND</span>
        </div>
        <span className="text-emerald-400">36/36 PYTEST PASS</span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-b border-[var(--border)] bg-[#0B0E14] px-4 py-2 font-mono-tech text-[10.5px]">
        <span className="text-zinc-500">TRY:</span>
        {["df -h", "docker ps", "systemctl restart nginx", "cat .env", "rm -rf /"].map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => runCmd(preset)}
            className="rounded-md border border-zinc-800 bg-zinc-900/70 px-2 py-0.5 text-zinc-300 transition-colors hover:border-blue-500/50 hover:text-blue-300"
          >
            {preset}
          </button>
        ))}
      </div>

      <div className="min-h-[210px] space-y-3 p-4 font-mono-tech text-[11.5px]">
        {entries.map((entry, idx) => (
          <div key={`${entry.cmd}-${idx}`} className="space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="truncate text-zinc-100">
                <span className="text-blue-400">nova$</span> {entry.cmd}
              </div>
              <span
                className={`shrink-0 rounded px-1.5 py-0.5 text-[9.5px] font-semibold ${
                  entry.verdict === "DENY"
                    ? "bg-rose-500/20 text-rose-400"
                    : entry.verdict === "CONFIRM"
                      ? "bg-amber-500/20 text-amber-300"
                      : "bg-emerald-500/20 text-emerald-400"
                }`}
              >
                {entry.verdict}
              </span>
            </div>
            <pre className="whitespace-pre-wrap pl-3 text-[11px] leading-relaxed text-zinc-400">
              {entry.output}
            </pre>
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCmd(input);
        }}
        className="flex items-center gap-2 border-t border-[var(--border)] bg-[#06070A] px-4 py-2.5 font-mono-tech text-xs"
      >
        <span className="text-blue-400">nova$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a Linux command (e.g. cat .env, df -h) & press Enter..."
          className="w-full bg-transparent text-zinc-100 placeholder-zinc-600 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-md bg-blue-500 px-3 py-1 text-[10.5px] font-medium text-white hover:bg-blue-400"
        >
          Run
        </button>
      </form>
    </div>
  );
}

/* ========================================================================
   3) SmartPDF Air-Gapped Inference & Egress Simulator
   ======================================================================== */
function SmartPdfSim() {
  const [mode, setMode] = useState<"idle" | "inference" | "blocked">("idle");

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[#090B10] text-zinc-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[#0E1118] px-4 py-2.5 font-mono-tech text-[11px]">
        <span className="text-zinc-300">AIR-GAPPED DOCKER NETWORK // INTERNAL: TRUE</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMode("inference")}
            className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2.5 py-1 text-[10.5px] font-medium text-emerald-300 ring-1 ring-emerald-500/40 hover:bg-emerald-500/25"
          >
            <Play className="h-3 w-3" />
            <span>Run Local Qwen 2.5</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("blocked")}
            className="inline-flex items-center gap-1 rounded-md bg-blue-500 px-2.5 py-1 text-[10.5px] font-medium text-white hover:bg-blue-400"
          >
            <ShieldAlert className="h-3 w-3" />
            <span>Test Egress</span>
          </button>
        </div>
      </div>

      <div className="p-3.5">
        <svg viewBox="0 0 600 260" className="h-auto w-full" role="img" aria-label="SmartPDF Air-Gapped Network Simulator">
          <defs>
            <marker id="sp-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#10B981" />
            </marker>
          </defs>

          <rect
            x="16"
            y="14"
            width="454"
            height="232"
            rx="8"
            fill="none"
            stroke={mode === "blocked" ? "#F43F5E" : "#10B981"}
            strokeWidth={mode === "blocked" ? 2 : 1.3}
            strokeDasharray="6 4"
          />
          <text x="28" y="32" fill={mode === "blocked" ? "#FDA4AF" : "#10B981"} fontSize="9" fontFamily="monospace">
            DOCKER COMPOSE PRIVATE NETWORK (5 SERVICES · NO DEFAULT ROUTE)
          </text>

          <rect x="32" y="50" width="122" height="62" rx="6" fill="#0E121B" stroke={mode === "inference" ? "#10B981" : "#232836"} />
          <text x="93" y="77" textAnchor="middle" fill="#FAFAFA" fontSize="10" fontWeight="600">Marker OCR</text>
          <text x="93" y="94" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">PDF Extractor</text>

          <rect x="184" y="50" width="122" height="62" rx="6" fill="#0E121B" stroke={mode === "inference" ? "#10B981" : "#232836"} />
          <text x="245" y="77" textAnchor="middle" fill="#FAFAFA" fontSize="10" fontWeight="600">PHP / Laravel</text>
          <text x="245" y="94" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">API Orchestrator</text>

          <rect x="336" y="50" width="118" height="62" rx="6" fill="#0E121B" stroke="#232836" />
          <text x="395" y="77" textAnchor="middle" fill="#FAFAFA" fontSize="10" fontWeight="600">MongoDB</text>
          <text x="395" y="94" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">Document Store</text>

          <rect x="64" y="156" width="144" height="68" rx="6" fill="#0E121B" stroke={mode === "inference" ? "#60A5FA" : "#232836"} />
          <text x="136" y="185" textAnchor="middle" fill="#FAFAFA" fontSize="10" fontWeight="600">Nginx Gateway</text>
          <text x="136" y="202" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">Reverse Proxy &amp; Guard</text>

          <rect
            x="244"
            y="156"
            width="206"
            height="68"
            rx="6"
            fill={mode === "inference" ? "rgba(16,185,129,0.14)" : "#0E121B"}
            stroke="#10B981"
            strokeWidth={mode === "inference" ? 1.8 : 1.2}
          />
          <text x="347" y="184" textAnchor="middle" fill="#FAFAFA" fontSize="10.5" fontWeight="600">llama.cpp Server</text>
          <text x="347" y="202" textAnchor="middle" fill="#6EE7B7" fontSize="8.5" fontFamily="monospace">
            Qwen 2.5 7B · Q4_K_M GGUF
          </text>

          <rect
            x="498"
            y="72"
            width="88"
            height="112"
            rx="6"
            fill={mode === "blocked" ? "rgba(244,63,94,0.12)" : "#0D1017"}
            stroke={mode === "blocked" ? "#F43F5E" : "#1E2432"}
            strokeDasharray="3 3"
          />
          <text x="542" y="114" textAnchor="middle" fill={mode === "blocked" ? "#FDA4AF" : "#71717A"} fontSize="9.5" fontFamily="monospace" fontWeight="600">
            EXTERNAL
          </text>
          <text x="542" y="132" textAnchor="middle" fill={mode === "blocked" ? "#FB7185" : "#71717A"} fontSize="8.5" fontFamily="monospace">
            {mode === "blocked" ? "BLOCKED ✕" : "3rd-Party API"}
          </text>
          <text x="542" y="152" textAnchor="middle" fill="#71717A" fontSize="8" fontFamily="monospace">
            0 Bytes Out
          </text>

          <line x1="154" y1="81" x2="182" y2="81" stroke="#10B981" strokeWidth="1.5" className={mode === "inference" ? "animate-flow" : ""} markerEnd="url(#sp-arr-g)" />
          <line x1="306" y1="81" x2="334" y2="81" stroke="#10B981" strokeWidth="1.5" className={mode === "inference" ? "animate-flow" : ""} markerEnd="url(#sp-arr-g)" />
          <path d="M 245 112 L 245 134 L 136 134 L 136 154" fill="none" stroke="#10B981" strokeWidth="1.5" className={mode === "inference" ? "animate-flow" : ""} markerEnd="url(#sp-arr-g)" />
          <line x1="208" y1="190" x2="242" y2="190" stroke="#10B981" strokeWidth="1.7" className={mode === "inference" ? "animate-flow" : ""} markerEnd="url(#sp-arr-g)" />

          {mode === "blocked" && (
            <line x1="454" y1="128" x2="494" y2="128" stroke="#F43F5E" strokeWidth="2.2" strokeDasharray="3 3" />
          )}
        </svg>
      </div>

      <div className="border-t border-[var(--border)] bg-[#06070A] px-4 py-3 font-mono-tech text-[11px]">
        {mode === "blocked" ? (
          <p className="text-rose-400">
            [EGRESS DENIED] Outbound packet dropped at Docker bridge (internal: true) — 0 bytes leaked outside host.
          </p>
        ) : mode === "inference" ? (
          <p className="text-emerald-400">
            [OFFLINE OK] Parsed 18-page PDF → Qwen 2.5 Q4_K_M summarized locally in 2.4s · RAM 4.6 GB / 6.0 GB cgroup cap.
          </p>
        ) : (
          <p className="text-zinc-400">
            [STANDBY] Click &quot;Run Local Qwen 2.5&quot; or &quot;Test Egress&quot; to verify zero external egress.
          </p>
        )}
      </div>
    </div>
  );
}

/* ========================================================================
   3) NovaTech Enterprise Network & Zero-Trust Simulator
   ======================================================================== */
function NovaTechNetSim() {
  const [firewallOn, setFirewallOn] = useState(true);

  const logs = firewallOn
    ? [
        "[PING]  hr-pc (10.10.10.50) → fin-pc (10.10.20.50)       : 100% DROP (iptables FORWARD)",
        "[SMB2]  hr_user1 → //10.10.40.10/Finance               : NT_STATUS_ACCESS_DENIED",
        "[HTTPS] portal.novatech.local/status.html (ECDSA P-256): 200 OK · 0 Active Alerts",
        "[AUDIT] SELinux Enforcing + 6 Rich Rules + auditd      : 12/12 PASSED (RHEL 10)",
      ]
    : [
        "[WARN]  iptables FORWARD DROP & firewalld Rich Rules disabled — lateral risk",
        "[PING]  hr-pc (10.10.10.50) → fin-pc (10.10.20.50)       : REACHABLE (East-West Exposure)",
        "[HTTPS] portal.novatech.local (10.10.40.10)            : 200 OK (0.4ms)",
      ];

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[#090B10] text-zinc-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[#0E1118] px-4 py-2.5 font-mono-tech text-[11px]">
        <span className="text-blue-400">NOVATECH · RHEL 10 &amp; ZERO-TRUST LAB (v1.0.0)</span>
        <button
          type="button"
          onClick={() => setFirewallOn((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-[11px] text-zinc-200 hover:border-blue-500"
        >
          <ShieldAlert className="h-3.5 w-3.5 text-blue-400" />
          <span>{firewallOn ? "Simulate Policy Drift" : "Enforce Hardening"}</span>
        </button>
      </div>
      <div className="space-y-2 p-4 font-mono-tech text-xs">
        {logs.map((line) => (
          <p
            key={line}
            className={
              line.includes("DROP") || line.includes("ACCESS_DENIED") || line.includes("12/12 PASSED")
                ? "text-emerald-400"
                : line.includes("WARN") || line.includes("Exposure")
                ? "text-rose-400"
                : "text-zinc-300"
            }
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

/* ========================================================================
   6) NovaCorp vSphere 8 HA Failover Simulator
   ======================================================================== */
export function LiveSystemSimulator({ diagramId }: Props) {
  if (diagramId === "novashell") return <NovaShellSim />;
  if (diagramId === "smartpdf") return <SmartPdfSim />;
  return <NovaTechNetSim />;
}
