import { DiagramId } from "@/data/portfolio";

interface Props {
  diagramId: DiagramId;
}

export function ArchitectureDiagram({ diagramId }: Props) {
  const accent = "#60A5FA";
  const indigo = "#818CF8";
  const safe = "#10B981";
  const boxBg = "#111114";
  const innerBg = "#09090B";
  const stroke = "#27272A";
  const textMain = "#FAFAFA";
  const textMuted = "#A1A1AA";

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[#09090B] p-3.5">
      <div className="mb-2.5 flex items-center justify-between border-b border-[var(--border)] pb-2 font-mono-tech text-[10px] text-zinc-500">
        <span>SYSTEM TOPOLOGY // {diagramId.toUpperCase()}</span>
        <span className="text-blue-400">PRODUCTION SPEC</span>
      </div>

      {diagramId === "aws-vpc" && (
        <svg viewBox="0 0 600 320" className="h-auto w-full" role="img" aria-label="AWS Multi-AZ Architecture">
          <defs>
            <marker id="arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill={accent} />
            </marker>
            <marker id="arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill={safe} />
            </marker>
          </defs>

          <rect x="8" y="102" width="66" height="54" rx="8" fill={boxBg} stroke={accent} strokeWidth="1.2" />
          <text x="41" y="126" textAnchor="middle" fill={textMain} fontSize="11" fontWeight="600">Users</text>
          <text x="41" y="142" textAnchor="middle" fill={textMuted} fontSize="8.5" fontFamily="monospace">HTTPS/443</text>

          <rect x="90" y="12" width="382" height="250" rx="10" fill="none" stroke={stroke} strokeWidth="1.4" strokeDasharray="5 4" />
          <text x="102" y="29" fill={textMuted} fontSize="9.5" fontFamily="monospace">AWS VPC · MULTI-AZ (10.0.0.0/16)</text>

          <rect x="102" y="42" width="96" height="206" rx="8" fill={boxBg} stroke={stroke} />
          <text x="150" y="59" textAnchor="middle" fill={accent} fontSize="9" fontFamily="monospace">PUBLIC</text>
          <rect x="112" y="102" width="76" height="54" rx="6" fill={innerBg} stroke={accent} strokeWidth="1.2" />
          <text x="150" y="126" textAnchor="middle" fill={textMain} fontSize="11" fontWeight="600">ALB</text>
          <text x="150" y="142" textAnchor="middle" fill={textMuted} fontSize="8.5" fontFamily="monospace">TLS / WAF</text>
          <rect x="112" y="182" width="76" height="44" rx="6" fill={innerBg} stroke={stroke} />
          <text x="150" y="207" textAnchor="middle" fill={textMuted} fontSize="9" fontFamily="monospace">NAT GW</text>

          <rect x="212" y="42" width="128" height="206" rx="8" fill={boxBg} stroke={stroke} />
          <text x="276" y="59" textAnchor="middle" fill={indigo} fontSize="9" fontFamily="monospace">PRIVATE APP TIER</text>
          <rect x="222" y="72" width="108" height="54" rx="6" fill={innerBg} stroke={stroke} />
          <text x="276" y="95" textAnchor="middle" fill={textMain} fontSize="10" fontWeight="600">EC2 Auto Scaling</text>
          <text x="276" y="111" textAnchor="middle" fill={textMuted} fontSize="8.5" fontFamily="monospace">AZ-1 · Private IP</text>
          <rect x="222" y="142" width="108" height="54" rx="6" fill={innerBg} stroke={stroke} />
          <text x="276" y="165" textAnchor="middle" fill={textMain} fontSize="10" fontWeight="600">EC2 Auto Scaling</text>
          <text x="276" y="181" textAnchor="middle" fill={textMuted} fontSize="8.5" fontFamily="monospace">AZ-2 · Private IP</text>
          <text x="276" y="226" textAnchor="middle" fill={safe} fontSize="8.5" fontFamily="monospace">IMDSv2 + Scoped IAM</text>

          <rect x="354" y="42" width="106" height="206" rx="8" fill={boxBg} stroke={stroke} />
          <text x="407" y="59" textAnchor="middle" fill={safe} fontSize="9" fontFamily="monospace">ISOLATED DATA</text>
          <rect x="364" y="96" width="86" height="68" rx="6" fill={innerBg} stroke={safe} strokeWidth="1.2" />
          <text x="407" y="122" textAnchor="middle" fill={textMain} fontSize="10" fontWeight="600">Multi-AZ RDS</text>
          <text x="407" y="138" textAnchor="middle" fill={textMuted} fontSize="8.5" fontFamily="monospace">Primary +</text>
          <text x="407" y="150" textAnchor="middle" fill={textMuted} fontSize="8.5" fontFamily="monospace">Standby</text>
          <text x="407" y="196" textAnchor="middle" fill={textMuted} fontSize="8.5" fontFamily="monospace">Zero Public IP</text>
          <text x="407" y="212" textAnchor="middle" fill={safe} fontSize="8.5" fontFamily="monospace">SG Chained</text>

          <rect x="486" y="12" width="106" height="250" rx="10" fill={boxBg} stroke={indigo} strokeWidth="1.1" strokeDasharray="4 3" />
          <text x="539" y="29" textAnchor="middle" fill={indigo} fontSize="8.5" fontFamily="monospace">AWS REGIONAL</text>
          <rect x="496" y="64" width="86" height="58" rx="6" fill={innerBg} stroke={stroke} />
          <text x="539" y="90" textAnchor="middle" fill={textMain} fontSize="10" fontWeight="600">Amazon S3</text>
          <text x="539" y="106" textAnchor="middle" fill={textMuted} fontSize="8.5" fontFamily="monospace">Scoped Policy</text>
          <rect x="496" y="148" width="86" height="58" rx="6" fill={innerBg} stroke={stroke} />
          <text x="539" y="174" textAnchor="middle" fill={textMain} fontSize="10" fontWeight="600">CloudWatch</text>
          <text x="539" y="190" textAnchor="middle" fill={textMuted} fontSize="8.5" fontFamily="monospace">Alarms &amp; Logs</text>
          <text x="539" y="236" textAnchor="middle" fill={accent} fontSize="8" fontFamily="monospace">via VPC Endpoints</text>

          <line x1="74" y1="129" x2="110" y2="129" stroke={accent} strokeWidth="1.6" className="animate-flow" markerEnd="url(#arr-b)" />
          <path d="M 188 129 L 205 129 L 205 99 L 220 99" fill="none" stroke={accent} strokeWidth="1.5" className="animate-flow" markerEnd="url(#arr-b)" />
          <path d="M 188 129 L 205 129 L 205 169 L 220 169" fill="none" stroke={accent} strokeWidth="1.5" className="animate-flow" markerEnd="url(#arr-b)" />
          <path d="M 330 99 L 346 99 L 346 130 L 362 130" fill="none" stroke={safe} strokeWidth="1.5" className="animate-flow" markerEnd="url(#arr-g)" />
          <path d="M 330 169 L 346 169 L 346 130" fill="none" stroke={safe} strokeWidth="1.5" className="animate-flow" />
          <line x1="472" y1="93" x2="494" y2="93" stroke={indigo} strokeWidth="1.3" strokeDasharray="3 3" />
          <line x1="472" y1="177" x2="494" y2="177" stroke={indigo} strokeWidth="1.3" strokeDasharray="3 3" />

          <rect x="8" y="276" width="584" height="30" rx="6" fill={boxBg} stroke={stroke} />
          <text x="300" y="295" textAnchor="middle" fill={textMuted} fontSize="9.5" fontFamily="monospace">
            Multi-AZ Failover · Private Compute &amp; Data Tiers · Private Regional Access via VPC Endpoints
          </text>
        </svg>
      )}

      {diagramId === "teachflow" && (
        <svg viewBox="0 0 600 320" className="h-auto w-full" role="img" aria-label="TeachFlow AI Containerized Architecture">
          <defs>
            <marker id="arr-tf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill={accent} />
            </marker>
          </defs>

          <rect x="22" y="102" width="118" height="84" rx="8" fill={boxBg} stroke={accent} strokeWidth="1.2" />
          <text x="81" y="138" textAnchor="middle" fill={textMain} fontSize="11.5" fontWeight="600">Next.js UI</text>
          <text x="81" y="156" textAnchor="middle" fill={textMuted} fontSize="9" fontFamily="monospace">App Router + SSR</text>

          <rect x="182" y="92" width="136" height="104" rx="8" fill={boxBg} stroke={indigo} strokeWidth="1.3" />
          <text x="250" y="124" textAnchor="middle" fill={textMain} fontSize="11.5" fontWeight="600">FastAPI Core</text>
          <text x="250" y="142" textAnchor="middle" fill={textMuted} fontSize="9" fontFamily="monospace">PDF Chunking + RAG</text>
          <text x="250" y="162" textAnchor="middle" fill={safe} fontSize="9" fontFamily="monospace">Auth + MIME Checks</text>

          <rect x="358" y="28" width="220" height="232" rx="10" fill="none" stroke={safe} strokeWidth="1.3" strokeDasharray="6 4" />
          <text x="468" y="48" textAnchor="middle" fill={safe} fontSize="9.5" fontFamily="monospace">INTERNAL DOCKER BRIDGE</text>

          <rect x="380" y="68" width="176" height="74" rx="8" fill={boxBg} stroke={accent} strokeWidth="1.2" />
          <text x="468" y="100" textAnchor="middle" fill={textMain} fontSize="11" fontWeight="600">PostgreSQL + pgvector</text>
          <text x="468" y="118" textAnchor="middle" fill={textMuted} fontSize="9" fontFamily="monospace">Unified ACID + Embeddings</text>

          <rect x="380" y="166" width="176" height="74" rx="8" fill={boxBg} stroke={indigo} strokeWidth="1.2" />
          <text x="468" y="198" textAnchor="middle" fill={textMain} fontSize="11" fontWeight="600">Redis Cache</text>
          <text x="468" y="216" textAnchor="middle" fill={textMuted} fontSize="9" fontFamily="monospace">Low-Latency State &amp; Jobs</text>

          <line x1="140" y1="144" x2="180" y2="144" stroke={accent} strokeWidth="1.6" className="animate-flow" markerEnd="url(#arr-tf)" />
          <path d="M 318 144 L 344 144 L 344 106 L 378 106" fill="none" stroke={accent} strokeWidth="1.5" className="animate-flow" markerEnd="url(#arr-tf)" />
          <path d="M 318 144 L 344 144 L 344 202 L 378 202" fill="none" stroke={accent} strokeWidth="1.5" className="animate-flow" markerEnd="url(#arr-tf)" />

          <rect x="22" y="276" width="556" height="30" rx="6" fill={boxBg} stroke={stroke} />
          <text x="300" y="295" textAnchor="middle" fill={textMuted} fontSize="9.5" fontFamily="monospace">
            Decoupled 4-Container Stack · Single ACID+Vector Store · Zero Host-Port Exposure for Data Tier
          </text>
        </svg>
      )}

      {diagramId === "smartpdf" && (
        <svg viewBox="0 0 600 320" className="h-auto w-full" role="img" aria-label="SmartPDF Private LLM Architecture">
          <defs>
            <marker id="arr-sp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill={accent} />
            </marker>
          </defs>

          <rect x="18" y="18" width="564" height="244" rx="10" fill="none" stroke={safe} strokeWidth="1.3" strokeDasharray="6 4" />
          <text x="32" y="36" fill={safe} fontSize="9.5" fontFamily="monospace">
            AIR-GAPPED DOCKER COMPOSE NETWORK · ZERO EXTERNAL EGRESS
          </text>

          <rect x="38" y="54" width="146" height="68" rx="8" fill={boxBg} stroke={accent} strokeWidth="1.2" />
          <text x="111" y="84" textAnchor="middle" fill={textMain} fontSize="10.5" fontWeight="600">smartpdf_extractor</text>
          <text x="111" y="102" textAnchor="middle" fill={textMuted} fontSize="9" fontFamily="monospace">Isolated PDF Parser</text>

          <rect x="226" y="54" width="148" height="68" rx="8" fill={boxBg} stroke={accent} strokeWidth="1.2" />
          <text x="300" y="84" textAnchor="middle" fill={textMain} fontSize="10.5" fontWeight="600">smartpdf_backend</text>
          <text x="300" y="102" textAnchor="middle" fill={textMuted} fontSize="9" fontFamily="monospace">API Orchestrator</text>

          <rect x="416" y="54" width="146" height="68" rx="8" fill={boxBg} stroke={stroke} strokeWidth="1.2" />
          <text x="489" y="84" textAnchor="middle" fill={textMain} fontSize="10.5" fontWeight="600">smartpdf_mongo</text>
          <text x="489" y="102" textAnchor="middle" fill={textMuted} fontSize="9" fontFamily="monospace">Local Document Store</text>

          <rect x="108" y="168" width="164" height="74" rx="8" fill={boxBg} stroke={indigo} strokeWidth="1.2" />
          <text x="190" y="200" textAnchor="middle" fill={textMain} fontSize="10.5" fontWeight="600">smartpdf_model</text>
          <text x="190" y="218" textAnchor="middle" fill={textMuted} fontSize="9" fontFamily="monospace">Context &amp; Queue Guard</text>

          <rect x="314" y="168" width="210" height="74" rx="8" fill={boxBg} stroke={safe} strokeWidth="1.4" />
          <text x="419" y="198" textAnchor="middle" fill={textMain} fontSize="10.5" fontWeight="600">smartpdf_llama (llama.cpp)</text>
          <text x="419" y="216" textAnchor="middle" fill={safe} fontSize="9" fontFamily="monospace">Qwen 2.5 7B · Q4_K_M GGUF</text>

          <line x1="184" y1="88" x2="224" y2="88" stroke={accent} strokeWidth="1.5" className="animate-flow" markerEnd="url(#arr-sp)" />
          <line x1="374" y1="88" x2="414" y2="88" stroke={accent} strokeWidth="1.5" className="animate-flow" markerEnd="url(#arr-sp)" />
          <path d="M 300 122 L 300 146 L 190 146 L 190 166" fill="none" stroke={accent} strokeWidth="1.5" className="animate-flow" markerEnd="url(#arr-sp)" />
          <line x1="272" y1="205" x2="312" y2="205" stroke={accent} strokeWidth="1.5" className="animate-flow" markerEnd="url(#arr-sp)" />

          <rect x="18" y="276" width="564" height="30" rx="6" fill={boxBg} stroke={stroke} />
          <text x="300" y="295" textAnchor="middle" fill={textMuted} fontSize="9.5" fontFamily="monospace">
            5-Container Compose · Offline Q4_K_M Inference · Container cgroup CPU/RAM Caps
          </text>
        </svg>
      )}

      {diagramId === "novashell" && (
        <svg viewBox="0 0 600 320" className="h-auto w-full" role="img" aria-label="NovaShell Policy-Gated CLI Architecture">
          <defs>
            <marker id="arr-nv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill={accent} />
            </marker>
            <marker id="arr-nv-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill={safe} />
            </marker>
          </defs>

          <rect x="20" y="95" width="110" height="72" rx="8" fill={boxBg} stroke={accent} strokeWidth="1.2" />
          <text x="75" y="126" textAnchor="middle" fill={textMain} fontSize="11" fontWeight="600">Operator CLI</text>
          <text x="75" y="144" textAnchor="middle" fill={textMuted} fontSize="9" fontFamily="monospace">ShellSession</text>

          <rect x="166" y="34" width="134" height="62" rx="8" fill={boxBg} stroke={indigo} strokeWidth="1.2" />
          <text x="233" y="61" textAnchor="middle" fill={textMain} fontSize="11" fontWeight="600">Gemini Model</text>
          <text x="233" y="78" textAnchor="middle" fill={textMuted} fontSize="9" fontFamily="monospace">Command Planner</text>

          <rect x="348" y="34" width="230" height="62" rx="8" fill={boxBg} stroke={stroke} />
          <text x="463" y="59" textAnchor="middle" fill={accent} fontSize="9.5" fontFamily="monospace" fontWeight="600">POLICY BOUNDARY</text>
          <text x="463" y="77" textAnchor="middle" fill={textMuted} fontSize="9" fontFamily="monospace">Deterministic Local Middleware</text>

          <rect x="242" y="138" width="166" height="84" rx="10" fill={boxBg} stroke={safe} strokeWidth="1.6" />
          <text x="325" y="166" textAnchor="middle" fill={safe} fontSize="9.5" fontFamily="monospace" fontWeight="700">EXECUTION GATE</text>
          <text x="325" y="185" textAnchor="middle" fill={textMain} fontSize="11.5" fontWeight="600">Command Safety Guard</text>
          <text x="325" y="204" textAnchor="middle" fill={textMuted} fontSize="9" fontFamily="monospace">Allow / HITL / Deny</text>

          <rect x="454" y="144" width="124" height="72" rx="8" fill={boxBg} stroke={stroke} strokeWidth="1.2" />
          <text x="516" y="176" textAnchor="middle" fill={textMain} fontSize="11" fontWeight="600">Linux Host</text>
          <text x="516" y="194" textAnchor="middle" fill={textMuted} fontSize="9" fontFamily="monospace">RHEL / Ubuntu</text>

          <rect x="20" y="250" width="248" height="52" rx="8" fill={boxBg} stroke={stroke} />
          <text x="144" y="274" textAnchor="middle" fill={textMain} fontSize="10.5" fontWeight="600">Structured Audit Log</text>
          <text x="144" y="290" textAnchor="middle" fill={textMuted} fontSize="9" fontFamily="monospace">Commands · Verdicts · Exit Codes</text>

          <rect x="300" y="250" width="278" height="52" rx="8" fill={boxBg} stroke={stroke} />
          <text x="439" y="274" textAnchor="middle" fill={textMain} fontSize="10.5" fontWeight="600">36-Test Pytest Verification Suite</text>
          <text x="439" y="290" textAnchor="middle" fill={textMuted} fontSize="9" fontFamily="monospace">Policy Validation &amp; Edge Cases</text>

          <path d="M 130 116 L 152 116 L 152 65 L 164 65" fill="none" stroke={accent} strokeWidth="1.5" className="animate-flow" markerEnd="url(#arr-nv)" />
          <path d="M 300 65 L 325 65 L 325 136" fill="none" stroke={accent} strokeWidth="1.5" className="animate-flow" markerEnd="url(#arr-nv)" />
          <line x1="408" y1="180" x2="452" y2="180" stroke={safe} strokeWidth="1.6" className="animate-flow" markerEnd="url(#arr-nv-g)" />
          <line x1="420" y1="96" x2="365" y2="136" stroke={stroke} strokeWidth="1.2" strokeDasharray="4 3" />
          <path d="M 285 222 L 285 236 L 144 236 L 144 248" fill="none" stroke={textMuted} strokeWidth="1.1" strokeDasharray="4 4" />
          <path d="M 439 250 L 439 236 L 365 236 L 365 224" fill="none" stroke={safe} strokeWidth="1.1" strokeDasharray="4 4" />
        </svg>
      )}

      {diagramId === "novatech" && (
        <div className="flex flex-col items-center justify-center rounded-lg border border-zinc-800/80 bg-[#050608] p-3">
          <img
            src="/diagrams/novatech-architecture-v1.png"
            alt="NovaTech Enterprise Infrastructure v1.0.0 Architecture"
            className="max-h-[540px] w-auto rounded object-contain"
            loading="lazy"
          />
        </div>
      )}
    </div>
  );
}
