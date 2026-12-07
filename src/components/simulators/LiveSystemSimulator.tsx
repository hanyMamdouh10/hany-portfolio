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
function AwsFailoverSim() {
  const [az1Down, setAz1Down] = useState(false);

  const logs = az1Down
    ? [
        "[00:00.08] ALERT  AZ-1 target group unhealthy (HTTP 503)",
        "[00:00.19] ALB    Draining AZ-1 → routing 100% traffic to AZ-2",
        "[00:00.44] RDS    Multi-AZ Standby (AZ-2) promoted to PRIMARY",
        "[00:01.02] ASG    Replacement EC2 instance provisioning in AZ-2",
        "[00:01.05] STATUS Service healthy — 0ms user-facing downtime",
      ]
    : [
        "[READY]    ALB balancing HTTPS/443 across AZ-1 & AZ-2",
        "[READY]    Multi-AZ RDS Primary active in AZ-1 (Sync Standby AZ-2)",
        "[READY]    S3 & CloudWatch routed privately via VPC Endpoints",
      ];

  const accent = "#60A5FA";
  const ok = "#10B981";
  const danger = "#F43F5E";
  const indigo = "#818CF8";

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[#090B10] text-zinc-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[#0E1118] px-4 py-2.5 font-mono-tech text-[11px]">
        <div className="flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${
              az1Down ? "bg-rose-500 animate-ping" : "bg-emerald-400"
            }`}
          />
          <span className="text-zinc-300">
            {az1Down ? "FAILOVER ACTIVE // AZ-2 SERVING 100%" : "LIVE TOPOLOGY // MULTI-AZ HEALTHY"}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setAz1Down((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-[11px] font-medium transition-colors ${
            az1Down
              ? "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/40 hover:bg-emerald-500/25"
              : "bg-blue-500 text-white hover:bg-blue-400"
          }`}
        >
          {az1Down ? (
            <>
              <RotateCcw className="h-3 w-3" />
              <span>Restore AZ-1</span>
            </>
          ) : (
            <>
              <Zap className="h-3 w-3" />
              <span>Simulate AZ-1 Failure</span>
            </>
          )}
        </button>
      </div>

      <div className="p-3.5">
        <svg viewBox="0 0 600 260" className="h-auto w-full" role="img" aria-label="Interactive AWS Multi-AZ Failover Simulator">
          <defs>
            <marker id="sim-arr-bl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill={accent} />
            </marker>
            <marker id="sim-arr-gr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill={ok} />
            </marker>
          </defs>

          <rect x="8" y="96" width="66" height="54" rx="6" fill="#0F131C" stroke={accent} strokeWidth="1.2" />
          <text x="41" y="120" textAnchor="middle" fill="#FAFAFA" fontSize="11" fontWeight="600">Users</text>
          <text x="41" y="136" textAnchor="middle" fill="#A1A1AA" fontSize="8.5" fontFamily="monospace">HTTPS/443</text>

          <rect x="90" y="10" width="382" height="240" rx="8" fill="none" stroke="#232836" strokeWidth="1.3" strokeDasharray="5 4" />
          <text x="102" y="26" fill="#94A3B8" fontSize="9" fontFamily="monospace">AWS VPC · MULTI-AZ (10.0.0.0/16)</text>

          <rect x="102" y="38" width="94" height="200" rx="6" fill="#0E121B" stroke="#1E2432" />
          <text x="149" y="54" textAnchor="middle" fill={accent} fontSize="8.5" fontFamily="monospace">PUBLIC</text>
          <rect x="112" y="96" width="74" height="54" rx="5" fill="#090B10" stroke={accent} strokeWidth="1.2" />
          <text x="149" y="120" textAnchor="middle" fill="#FAFAFA" fontSize="11" fontWeight="600">ALB</text>
          <text x="149" y="136" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">WAF / TLS</text>
          <rect x="112" y="176" width="74" height="42" rx="5" fill="#090B10" stroke="#1E2432" />
          <text x="149" y="201" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">NAT GW</text>

          <rect x="210" y="38" width="130" height="200" rx="6" fill="#0E121B" stroke="#1E2432" />
          <text x="275" y="54" textAnchor="middle" fill={indigo} fontSize="8.5" fontFamily="monospace">PRIVATE APP TIER</text>

          <rect
            x="220"
            y="68"
            width="110"
            height="56"
            rx="5"
            fill={az1Down ? "rgba(244,63,94,0.14)" : "#090B10"}
            stroke={az1Down ? danger : ok}
            strokeWidth="1.3"
            strokeDasharray={az1Down ? "4 3" : "0"}
          />
          <text x="275" y="91" textAnchor="middle" fill={az1Down ? "#FDA4AF" : "#FAFAFA"} fontSize="10" fontWeight="600">
            {az1Down ? "AZ-1 OFFLINE" : "EC2 Auto Scaling"}
          </text>
          <text x="275" y="108" textAnchor="middle" fill={az1Down ? "#FB7185" : "#94A3B8"} fontSize="8.5" fontFamily="monospace">
            {az1Down ? "Health Check Failed" : "AZ-1 · Private IP"}
          </text>

          <rect
            x="220"
            y="140"
            width="110"
            height="56"
            rx="5"
            fill={az1Down ? "rgba(16,185,129,0.14)" : "#090B10"}
            stroke={ok}
            strokeWidth={az1Down ? 1.8 : 1.2}
          />
          <text x="275" y="163" textAnchor="middle" fill="#FAFAFA" fontSize="10" fontWeight="600">
            EC2 Auto Scaling
          </text>
          <text x="275" y="180" textAnchor="middle" fill={az1Down ? "#6EE7B7" : "#94A3B8"} fontSize="8.5" fontFamily="monospace">
            {az1Down ? "AZ-2 · 100% + Scaling" : "AZ-2 · Private IP"}
          </text>
          <text x="275" y="220" textAnchor="middle" fill={ok} fontSize="8" fontFamily="monospace">
            IMDSv2 + Scoped IAM
          </text>

          <rect x="354" y="38" width="106" height="200" rx="6" fill="#0E121B" stroke="#1E2432" />
          <text x="407" y="54" textAnchor="middle" fill={ok} fontSize="8.5" fontFamily="monospace">ISOLATED DATA</text>
          <rect x="364" y="88" width="86" height="74" rx="5" fill="#090B10" stroke={az1Down ? accent : ok} strokeWidth="1.3" />
          <text x="407" y="114" textAnchor="middle" fill="#FAFAFA" fontSize="10" fontWeight="600">Multi-AZ RDS</text>
          <text x="407" y="131" textAnchor="middle" fill={az1Down ? "#93C5FD" : "#6EE7B7"} fontSize="8.5" fontFamily="monospace">
            {az1Down ? "AZ-2 PROMOTED" : "AZ-1 Primary"}
          </text>
          <text x="407" y="146" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">
            {az1Down ? "Failover OK" : "AZ-2 Standby"}
          </text>
          <text x="407" y="196" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">Zero Public IP</text>
          <text x="407" y="212" textAnchor="middle" fill={ok} fontSize="8" fontFamily="monospace">SG Chained</text>

          <rect x="486" y="10" width="106" height="240" rx="8" fill="#0E121B" stroke="#283044" strokeDasharray="4 3" />
          <text x="539" y="26" textAnchor="middle" fill={indigo} fontSize="8.5" fontFamily="monospace">AWS REGIONAL</text>
          <rect x="496" y="58" width="86" height="58" rx="5" fill="#090B10" stroke="#1E2432" />
          <text x="539" y="84" textAnchor="middle" fill="#FAFAFA" fontSize="10" fontWeight="600">Amazon S3</text>
          <text x="539" y="100" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">VPC Endpoint</text>
          <rect x="496" y="142" width="86" height="58" rx="5" fill="#090B10" stroke="#1E2432" />
          <text x="539" y="168" textAnchor="middle" fill="#FAFAFA" fontSize="10" fontWeight="600">CloudWatch</text>
          <text x="539" y="184" textAnchor="middle" fill={az1Down ? "#FDA4AF" : "#94A3B8"} fontSize="8" fontFamily="monospace">
            {az1Down ? "Alarm Triggered" : "Metrics Active"}
          </text>

          <line x1="74" y1="123" x2="110" y2="123" stroke={accent} strokeWidth="1.7" className="animate-flow" markerEnd="url(#sim-arr-bl)" />
          {!az1Down && (
            <path d="M 186 123 L 203 123 L 203 96 L 218 96" fill="none" stroke={accent} strokeWidth="1.5" className="animate-flow" markerEnd="url(#sim-arr-bl)" />
          )}
          <path d="M 186 123 L 203 123 L 203 168 L 218 168" fill="none" stroke={accent} strokeWidth={az1Down ? 2.2 : 1.5} className="animate-flow" markerEnd="url(#sim-arr-bl)" />
          {!az1Down && (
            <path d="M 330 96 L 346 96 L 346 125 L 362 125" fill="none" stroke={ok} strokeWidth="1.5" className="animate-flow" markerEnd="url(#sim-arr-gr)" />
          )}
          <path d="M 330 168 L 346 168 L 346 125 L 362 125" fill="none" stroke={ok} strokeWidth={az1Down ? 2.1 : 1.5} className="animate-flow" markerEnd="url(#sim-arr-gr)" />
          <line x1="472" y1="87" x2="494" y2="87" stroke={indigo} strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="472" y1="171" x2="494" y2="171" stroke={az1Down ? danger : indigo} strokeWidth="1.2" strokeDasharray="3 3" />
        </svg>
      </div>

      <div className="border-t border-[var(--border)] bg-[#06070A] px-4 py-3 font-mono-tech text-[11px] leading-relaxed">
        {logs.map((line) => (
          <div
            key={line}
            className={
              line.includes("ALERT")
                ? "text-rose-400"
                : line.includes("STATUS") || line.includes("READY")
                  ? "text-emerald-400"
                  : "text-zinc-300"
            }
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ========================================================================
   2) NovaShell Live Policy Guard Terminal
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
          <text x="93" y="77" textAnchor="middle" fill="#FAFAFA" fontSize="10" fontWeight="600">pdf_extractor</text>
          <text x="93" y="94" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">Isolated Parser</text>

          <rect x="184" y="50" width="122" height="62" rx="6" fill="#0E121B" stroke={mode === "inference" ? "#10B981" : "#232836"} />
          <text x="245" y="77" textAnchor="middle" fill="#FAFAFA" fontSize="10" fontWeight="600">api_backend</text>
          <text x="245" y="94" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">Orchestrator</text>

          <rect x="336" y="50" width="118" height="62" rx="6" fill="#0E121B" stroke="#232836" />
          <text x="395" y="77" textAnchor="middle" fill="#FAFAFA" fontSize="10" fontWeight="600">mongodb</text>
          <text x="395" y="94" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">Local Store</text>

          <rect x="64" y="156" width="144" height="68" rx="6" fill="#0E121B" stroke={mode === "inference" ? "#60A5FA" : "#232836"} />
          <text x="136" y="185" textAnchor="middle" fill="#FAFAFA" fontSize="10" fontWeight="600">model_gateway</text>
          <text x="136" y="202" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">Context Bounds</text>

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
            [STANDBY] Click &quot;Run Local Qwen 2.5&quot; or &quot;Test Egress&quot; to verify air-gapped isolation.
          </p>
        )}
      </div>
    </div>
  );
}

/* ========================================================================
   4) TeachFlow AI Unified RAG + Redis Cache Simulator
   ======================================================================== */
function TeachFlowSim() {
  const [hits, setHits] = useState(0);
  const isCached = hits >= 2;

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[#090B10] text-zinc-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[#0E1118] px-4 py-2.5 font-mono-tech text-[11px]">
        <div className="flex items-center gap-2 text-zinc-300">
          <Activity className="h-3.5 w-3.5 text-blue-400" />
          <span>RAG LATENCY TRACER // PGVECTOR + REDIS</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setHits((h) => h + 1)}
            className="inline-flex items-center gap-1 rounded-md bg-blue-500 px-2.5 py-1 text-[10.5px] font-medium text-white hover:bg-blue-400"
          >
            <Play className="h-3 w-3" />
            <span>{hits === 0 ? "Run Semantic Query" : "Re-run Same Query"}</span>
          </button>
          {hits > 0 && (
            <button
              type="button"
              onClick={() => setHits(0)}
              className="rounded-md border border-zinc-800 px-2 py-1 text-[10px] text-zinc-400 hover:text-white"
            >
              Flush Cache
            </button>
          )}
        </div>
      </div>

      <div className="p-3.5">
        <svg viewBox="0 0 600 260" className="h-auto w-full" role="img" aria-label="TeachFlow RAG Cache Simulator">
          <defs>
            <marker id="tf-bl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#60A5FA" />
            </marker>
            <marker id="tf-gr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#10B981" />
            </marker>
          </defs>

          <rect x="20" y="92" width="118" height="78" rx="6" fill="#0E121B" stroke="#60A5FA" strokeWidth="1.2" />
          <text x="79" y="126" textAnchor="middle" fill="#FAFAFA" fontSize="11" fontWeight="600">Next.js UI</text>
          <text x="79" y="144" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">SSR + App Router</text>

          <rect x="180" y="84" width="136" height="94" rx="6" fill="#0E121B" stroke="#818CF8" strokeWidth="1.3" />
          <text x="248" y="116" textAnchor="middle" fill="#FAFAFA" fontSize="11" fontWeight="600">FastAPI Core</text>
          <text x="248" y="134" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">RAG + Auth Guard</text>
          <text x="248" y="154" textAnchor="middle" fill="#10B981" fontSize="8.5" fontFamily="monospace">
            {hits === 0 ? "Idle" : isCached ? "4ms (Cache Hit)" : "142ms (Vector Search)"}
          </text>

          <rect x="358" y="18" width="220" height="224" rx="8" fill="none" stroke="#10B981" strokeWidth="1.3" strokeDasharray="6 4" />
          <text x="468" y="36" textAnchor="middle" fill="#10B981" fontSize="8.5" fontFamily="monospace">INTERNAL DOCKER BRIDGE</text>

          <rect
            x="380"
            y="54"
            width="176"
            height="72"
            rx="6"
            fill={hits === 1 ? "rgba(59,130,246,0.16)" : "#0E121B"}
            stroke={hits === 1 ? "#60A5FA" : "#232836"}
            strokeWidth={hits === 1 ? 1.8 : 1.2}
          />
          <text x="468" y="84" textAnchor="middle" fill="#FAFAFA" fontSize="10.5" fontWeight="600">PostgreSQL + pgvector</text>
          <text x="468" y="102" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">Unified ACID + Embeddings</text>

          <rect
            x="380"
            y="150"
            width="176"
            height="72"
            rx="6"
            fill={isCached ? "rgba(16,185,129,0.16)" : "#0E121B"}
            stroke={isCached ? "#10B981" : "#232836"}
            strokeWidth={isCached ? 1.8 : 1.2}
          />
          <text x="468" y="180" textAnchor="middle" fill="#FAFAFA" fontSize="10.5" fontWeight="600">Redis Cache</text>
          <text x="468" y="198" textAnchor="middle" fill={isCached ? "#6EE7B7" : "#94A3B8"} fontSize="8.5" fontFamily="monospace">
            {isCached ? "HIT · Served in 4ms" : "Low-Latency State"}
          </text>

          <line x1="138" y1="131" x2="178" y2="131" stroke="#60A5FA" strokeWidth="1.6" className="animate-flow" markerEnd="url(#tf-bl)" />
          <path
            d="M 316 131 L 344 131 L 344 90 L 378 90"
            fill="none"
            stroke={hits === 1 ? "#60A5FA" : "#3F4759"}
            strokeWidth={hits === 1 ? 2 : 1.3}
            className={hits === 1 ? "animate-flow" : ""}
            markerEnd={hits === 1 ? "url(#tf-bl)" : undefined}
          />
          <path
            d="M 316 131 L 344 131 L 344 186 L 378 186"
            fill="none"
            stroke={isCached ? "#10B981" : "#3F4759"}
            strokeWidth={isCached ? 2.1 : 1.3}
            className={isCached ? "animate-flow" : ""}
            markerEnd={isCached ? "url(#tf-gr)" : undefined}
          />
        </svg>
      </div>

      <div className="border-t border-[var(--border)] bg-[#06070A] px-4 py-3 font-mono-tech text-[11px]">
        {hits === 0 ? (
          <p className="text-zinc-400">
            [READY] Click &quot;Run Semantic Query&quot; twice to compare pgvector cold lookup vs Redis cache hit.
          </p>
        ) : hits === 1 ? (
          <p className="text-sky-300">
            [COLD MISS · 142ms] pgvector cosine search matched 6 lecture chunks in single ACID transaction → cached in Redis.
          </p>
        ) : (
          <p className="text-emerald-400">
            [REDIS HIT · 4ms] Served cached teaching plan directly from internal Redis bridge — 97% latency reduction.
          </p>
        )}
      </div>
    </div>
  );
}

/* ========================================================================
   5) NovaTech Inter-VLAN Isolation Simulator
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
function VsphereHaSim() {
  const [hostDown, setHostDown] = useState(false);

  const logs = hostDown
    ? [
        "[00:00.12] ALERT  ESXi-01 heartbeat lost on Management VLAN",
        "[00:00.45] HA     vSphere HA declaring ESXi-01 failed — initiating restart",
        "[00:01.10] DRS    Workloads migrated via Shared Storage to ESXi-02 (N+1)",
        "[00:01.30] WAZUH  Syslog alert logged — cluster healthy on standby capacity",
      ]
    : [
        "[READY]    N+1 ESXi Cluster active (vSphere HA + DRS Enabled)",
        "[READY]    vMotion & iSCSI Storage VLANs configured at MTU 9000",
        "[READY]    vCenter & ESXi Syslog streaming to Wazuh SIEM",
      ];

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[#090B10] text-zinc-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[#0E1118] px-4 py-2.5 font-mono-tech text-[11px]">
        <span className="text-blue-400">NOVACORP · VSPHERE 8 HA CLUSTER</span>
        <button
          type="button"
          onClick={() => setHostDown((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-[11px] text-zinc-200 hover:border-blue-500"
        >
          {hostDown ? (
            <RotateCcw className="h-3.5 w-3.5 text-emerald-400" />
          ) : (
            <Zap className="h-3.5 w-3.5 text-rose-400" />
          )}
          <span>{hostDown ? "Restore ESXi-01" : "Simulate Host Failure"}</span>
        </button>
      </div>
      <div className="space-y-2 p-4 font-mono-tech text-xs">
        {logs.map((line) => (
          <p
            key={line}
            className={
              line.includes("ALERT")
                ? "text-rose-400"
                : line.includes("WAZUH") || line.includes("READY")
                ? "text-emerald-400"
                : "text-blue-300"
            }
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

export function LiveSystemSimulator({ diagramId }: Props) {
  if (diagramId === "aws-vpc") return <AwsFailoverSim />;
  if (diagramId === "novashell") return <NovaShellSim />;
  if (diagramId === "smartpdf") return <SmartPdfSim />;
  if (diagramId === "novatech") return <NovaTechNetSim />;
  if (diagramId === "vsphere8") return <VsphereHaSim />;
  return <TeachFlowSim />;
}
