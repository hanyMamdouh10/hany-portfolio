import { DiagramId } from "@/data/portfolio";

export interface ConfigProof {
  filename: string;
  language: string;
  caption: string;
  code: string;
}

export const CONFIG_PROOFS: Record<DiagramId, ConfigProof> = {
  novatech: {
    filename: "security/hardening-baseline.sh",
    language: "Bash / RHEL 10",
    caption: "Enforces inter-VLAN iptables DROP, 10.10.0.0/16 firewalld Rich Rules, SELinux domain isolation, and auditd watches.",
    code: `# 1. Kernel Inter-VLAN Isolation (Module 02: HR <-> Finance Lateral Block)
ip netns exec nt-router iptables -P FORWARD DROP
ip netns exec nt-router iptables -A FORWARD -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
ip netns exec nt-router iptables -A FORWARD -s 10.10.10.0/24 -d 10.10.40.10 -j ACCEPT
ip netns exec nt-router iptables -A FORWARD -s 10.10.20.0/24 -d 10.10.40.10 -j ACCEPT

# 2. Restrict Management & File Services to 10.10.0.0/16 (Module 05: firewalld Rich Rules)
for svc in ssh dns samba nfs rpc-bind mountd; do
  firewall-cmd --permanent --add-rich-rule="rule family=\"ipv4\" source address=\"10.10.0.0/16\" service name=\"\${svc}\" accept"
done

# 3. SELinux Domain Isolation & Kernel File-Integrity Auditing (RHEL 10 Enforcing)
semanage fcontext -a -t httpd_sys_content_t "/srv/novatech/www(/.*)?"
semanage fcontext -a -t samba_share_t "/srv/novatech/(hr|finance|shared)(/.*)?"
restorecon -Rv /srv/novatech && augenrules --load # 12/12 End-to-End Audit PASSED`,
  },
  novashell: {
    filename: "novashell/guard.py",
    language: "Python",
    caption: "Deterministic local policy gate & regex secret redaction running outside the LLM (v1.4.0).",
    code: `SECRET_PATTERNS = (
    (re.compile(r"\b(?:AIza[0-9A-Za-z\-_]{35}|sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{36}|AKIA[0-9A-Z]{16})\b"), "[REDACTED_KEY]"),
)
RESTRICTED_TARGETS = ("/etc/shadow", "/etc/sudoers", ".env", "id_rsa", "id_ed25519")

def evaluate_command(cmd: str) -> Literal["ALLOW", "CONFIRM", "DENY"]:
    if any(target in cmd for target in RESTRICTED_TARGETS) or re.search(r"rm\s+-rf\s+/", cmd):
        audit_log.record(cmd=cmd, verdict="DENY")
        return "DENY"
    if is_state_mutating(cmd):
        return "CONFIRM" # Human-in-the-loop gate + rollback snapshot
    return "ALLOW"`,
  },
  smartpdf: {
    filename: "docker-compose.yml",
    language: "YAML / Docker",
    caption: "Egress-isolated 5-service stack with Nginx gateway, internal inference bridge, and cgroup limits.",
    code: `services:
  nginx_gateway:
    image: nginx:alpine
    ports: ["443:443"]
    networks: [edge_net]

  llama_server:
    image: ghcr.io/ggerganov/llama.cpp:server
    command: ["-m", "/models/qwen2.5-7b-q4_k_m.gguf", "--ctx-size", "4096"]
    networks: [airgap_inference]
    deploy:
      resources:
        limits: { cpus: "4.0", memory: 6G }
    read_only: true

networks:
  edge_net:
  airgap_inference:
    internal: true # Zero external internet egress`,
  },
};
