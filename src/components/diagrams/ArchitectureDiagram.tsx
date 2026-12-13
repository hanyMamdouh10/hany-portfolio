import { DiagramId } from "@/data/portfolio";

interface Props {
  diagramId: DiagramId;
}

export function ArchitectureDiagram({ diagramId }: Props) {
  const accent = "#60A5FA";
  const indigo = "#818CF8";
  const safe = "#10B981";
  const boxBg = "#111114";
  const stroke = "#27272A";
  const textMain = "#FAFAFA";
  const textMuted = "#A1A1AA";

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[#09090B] p-3 sm:p-3.5">
      <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2 font-mono-tech text-[10px] text-zinc-500">
        <span className="truncate">SYSTEM TOPOLOGY // {diagramId.toUpperCase()}</span>
        <span className="shrink-0 text-blue-400">SYSTEM SPEC</span>
      </div>

      <p className="mb-1.5 font-mono-tech text-[10px] text-zinc-500 sm:hidden">
        Swipe diagram horizontally →
      </p>

      <div className="overflow-x-auto">
        {diagramId === "smartpdf" && (
          <svg viewBox="0 0 600 320" className="h-auto w-full min-w-[500px] sm:min-w-0" role="img" aria-label="SmartPDF Private LLM Architecture">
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
            <text x="111" y="84" textAnchor="middle" fill={textMain} fontSize="10.5" fontWeight="600">Marker OCR</text>
            <text x="111" y="102" textAnchor="middle" fill={textMuted} fontSize="9" fontFamily="monospace">Isolated PDF Extractor</text>

            <rect x="226" y="54" width="148" height="68" rx="8" fill={boxBg} stroke={accent} strokeWidth="1.2" />
            <text x="300" y="84" textAnchor="middle" fill={textMain} fontSize="10.5" fontWeight="600">PHP / Laravel</text>
            <text x="300" y="102" textAnchor="middle" fill={textMuted} fontSize="9" fontFamily="monospace">API Orchestrator</text>

            <rect x="416" y="54" width="146" height="68" rx="8" fill={boxBg} stroke={stroke} strokeWidth="1.2" />
            <text x="489" y="84" textAnchor="middle" fill={textMain} fontSize="10.5" fontWeight="600">MongoDB</text>
            <text x="489" y="102" textAnchor="middle" fill={textMuted} fontSize="9" fontFamily="monospace">Document Store</text>

            <rect x="108" y="168" width="164" height="74" rx="8" fill={boxBg} stroke={indigo} strokeWidth="1.2" />
            <text x="190" y="200" textAnchor="middle" fill={textMain} fontSize="10.5" fontWeight="600">Nginx Gateway</text>
            <text x="190" y="218" textAnchor="middle" fill={textMuted} fontSize="9" fontFamily="monospace">Reverse Proxy &amp; Bounds</text>

            <rect x="314" y="168" width="210" height="74" rx="8" fill={boxBg} stroke={safe} strokeWidth="1.4" />
            <text x="419" y="198" textAnchor="middle" fill={textMain} fontSize="10.5" fontWeight="600">llama.cpp Server</text>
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
          <svg viewBox="0 0 600 320" className="h-auto w-full min-w-[500px] sm:min-w-0" role="img" aria-label="NovaShell Policy-Gated CLI Architecture">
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
          <svg viewBox="0 0 600 320" className="h-auto w-full min-w-[500px] sm:min-w-0" role="img" aria-label="NovaTech Enterprise Infrastructure v1.0.0 Topology">
            <defs>
              <marker id="arr-nt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={accent} />
              </marker>
              <marker id="arr-nt-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={safe} />
              </marker>
            </defs>

            <rect x="18" y="24" width="130" height="58" rx="8" fill={boxBg} stroke={accent} strokeWidth="1.2" />
            <text x="83" y="48" textAnchor="middle" fill={textMain} fontSize="10.5" fontWeight="600">HR · VLAN 10</text>
            <text x="83" y="65" textAnchor="middle" fill={textMuted} fontSize="8.5" fontFamily="monospace">10.10.10.50 (hr_user1)</text>

            <line x1="83" y1="84" x2="83" y2="112" stroke="#f43f5e" strokeWidth="1.2" strokeDasharray="3 3" />
            <text x="83" y="101" textAnchor="middle" fill="#f43f5e" fontSize="8" fontFamily="monospace" fontWeight="700">100% DROP</text>

            <rect x="18" y="114" width="130" height="58" rx="8" fill={boxBg} stroke={accent} strokeWidth="1.2" />
            <text x="83" y="138" textAnchor="middle" fill={textMain} fontSize="10.5" fontWeight="600">Finance · VLAN 20</text>
            <text x="83" y="155" textAnchor="middle" fill={textMuted} fontSize="8.5" fontFamily="monospace">10.10.20.50 (fin_user1)</text>

            <rect x="18" y="214" width="130" height="64" rx="8" fill={boxBg} stroke={indigo} strokeWidth="1.2" />
            <text x="83" y="240" textAnchor="middle" fill={textMain} fontSize="10.5" fontWeight="600">Ubuntu KVM Host</text>
            <text x="83" y="257" textAnchor="middle" fill={textMuted} fontSize="8.5" fontFamily="monospace">10.10.40.1 · SSH ed25519</text>

            <rect x="184" y="62" width="132" height="72" rx="8" fill={boxBg} stroke={stroke} strokeWidth="1.2" />
            <text x="250" y="82" textAnchor="middle" fill={accent} fontSize="8.5" fontFamily="monospace" fontWeight="600">KERNEL ROUTER</text>
            <text x="250" y="99" textAnchor="middle" fill={textMain} fontSize="10.5" fontWeight="600">nt-router Netns</text>
            <text x="250" y="116" textAnchor="middle" fill={textMuted} fontSize="8.5" fontFamily="monospace">iptables FORWARD DROP</text>

            <rect x="184" y="174" width="132" height="84" rx="10" fill={boxBg} stroke={safe} strokeWidth="1.6" />
            <text x="250" y="197" textAnchor="middle" fill={safe} fontSize="8.5" fontFamily="monospace" fontWeight="700">PERIMETER GATE</text>
            <text x="250" y="215" textAnchor="middle" fill={textMain} fontSize="10.5" fontWeight="600">firewalld + SELinux</text>
            <text x="250" y="232" textAnchor="middle" fill={textMuted} fontSize="8.5" fontFamily="monospace">6 Rich Rules · Enforcing</text>
            <text x="250" y="246" textAnchor="middle" fill={textMuted} fontSize="8" fontFamily="monospace">auditd · PAM faillock</text>

            <rect x="352" y="18" width="232" height="284" rx="10" fill="none" stroke={stroke} strokeDasharray="4 3" />
            <text x="468" y="35" textAnchor="middle" fill={accent} fontSize="8.5" fontFamily="monospace" fontWeight="600">RHEL 10 // nt-core-01 (10.10.40.10)</text>

            <rect x="364" y="48" width="100" height="58" rx="7" fill={boxBg} stroke={stroke} strokeWidth="1.2" />
            <text x="414" y="72" textAnchor="middle" fill={textMain} fontSize="10" fontWeight="600">BIND &amp; Kea</text>
            <text x="414" y="89" textAnchor="middle" fill={textMuted} fontSize="8" fontFamily="monospace">DNS :53 · DHCP :67</text>

            <rect x="472" y="48" width="100" height="58" rx="7" fill={boxBg} stroke={stroke} strokeWidth="1.2" />
            <text x="522" y="72" textAnchor="middle" fill={textMain} fontSize="10" fontWeight="600">Nginx HTTPS</text>
            <text x="522" y="89" textAnchor="middle" fill={textMuted} fontSize="8" fontFamily="monospace">ECDSA P-256 :443</text>

            <rect x="364" y="120" width="208" height="62" rx="7" fill={boxBg} stroke={stroke} strokeWidth="1.2" />
            <text x="468" y="145" textAnchor="middle" fill={textMain} fontSize="10.5" fontWeight="600">Role-Isolated File Services</text>
            <text x="468" y="163" textAnchor="middle" fill={textMuted} fontSize="8.5" fontFamily="monospace">Samba [HR] [Finance] [Shared] + NFSv4</text>

            <rect x="364" y="206" width="104" height="82" rx="7" fill={boxBg} stroke={indigo} strokeWidth="1.2" />
            <text x="416" y="225" textAnchor="middle" fill={indigo} fontSize="8" fontFamily="monospace" fontWeight="600">vg_novatech</text>
            <text x="416" y="242" textAnchor="middle" fill={textMain} fontSize="10" fontWeight="600">LVM / XFS</text>
            <text x="416" y="258" textAnchor="middle" fill={textMuted} fontSize="8" fontFamily="monospace">lv_hr · lv_finance</text>
            <text x="416" y="272" textAnchor="middle" fill={textMuted} fontSize="8" fontFamily="monospace">lv_shared (UUID)</text>

            <rect x="476" y="206" width="96" height="82" rx="7" fill={boxBg} stroke={safe} strokeWidth="1.2" />
            <text x="524" y="225" textAnchor="middle" fill={safe} fontSize="8" fontFamily="monospace" fontWeight="700">12/12 AUDIT</text>
            <text x="524" y="242" textAnchor="middle" fill={textMain} fontSize="10" fontWeight="600">systemd 2m</text>
            <text x="524" y="258" textAnchor="middle" fill={textMuted} fontSize="8" fontFamily="monospace">sysstat (sar)</text>
            <text x="524" y="272" textAnchor="middle" fill={textMuted} fontSize="8" fontFamily="monospace">/status.html</text>

            <path d="M 148 53 L 166 53 L 166 86 L 182 86" fill="none" stroke={accent} strokeWidth="1.5" className="animate-flow" markerEnd="url(#arr-nt)" />
            <path d="M 148 143 L 166 143 L 166 112 L 182 112" fill="none" stroke={accent} strokeWidth="1.5" className="animate-flow" markerEnd="url(#arr-nt)" />
            <line x1="250" y1="134" x2="250" y2="172" stroke={accent} strokeWidth="1.5" className="animate-flow" markerEnd="url(#arr-nt)" />
            <path d="M 148 246 L 166 246 L 166 232 L 182 232" fill="none" stroke={indigo} strokeWidth="1.4" className="animate-flow" markerEnd="url(#arr-nt)" />
            <path d="M 316 216 L 336 216 L 336 151 L 362 151" fill="none" stroke={safe} strokeWidth="1.6" className="animate-flow" markerEnd="url(#arr-nt-g)" />
            <line x1="416" y1="182" x2="416" y2="204" stroke={indigo} strokeWidth="1.2" strokeDasharray="3 2" />
            <line x1="524" y1="182" x2="524" y2="204" stroke={safe} strokeWidth="1.2" strokeDasharray="3 2" />
          </svg>
        )}
      </div>
    </div>
  );
}
