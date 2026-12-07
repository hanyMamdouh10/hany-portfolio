import { DiagramId } from "@/data/portfolio";

export interface ConfigProof {
  filename: string;
  language: string;
  caption: string;
  code: string;
}

export const CONFIG_PROOFS: Record<DiagramId, ConfigProof> = {
  "aws-vpc": {
    filename: "infra/launch_template.tf",
    language: "HCL / Terraform",
    caption: "Enforces IMDSv2 (blocks SSRF credential theft) + SG-chained RDS isolation.",
    code: `resource "aws_launch_template" "app_tier" {
  name_prefix = "hany-app-"
  metadata_options {
    http_endpoint               = "enabled"
    http_tokens                 = "required" # Enforces IMDSv2
    http_put_response_hop_limit = 1
  }
  network_interfaces {
    associate_public_ip_address = false
    security_groups             = [aws_security_group.app.id]
  }
}

resource "aws_security_group_rule" "rds_from_app_only" {
  type                     = "ingress"
  from_port                = 5432
  to_port                  = 5432
  protocol                 = "tcp"
  security_group_id        = aws_security_group.rds.id
  source_security_group_id = aws_security_group.app.id
}`,
  },
  novashell: {
    filename: "novashell/safety_guard.py",
    language: "Python",
    caption: "Deterministic execution gate running outside the LLM before any syscall.",
    code: `BLOCKED_PATTERNS = (
    r"rm\\s+-rf\\s+/",
    r":\\(\\)\\{\\s*:\\|:\\&\\s*\\};:",
    r"curl.+\\|\\s*(sh|bash)",
    r"(cat|grep).*(\\.env|id_rsa)",
)

def evaluate_command(cmd: str) -> Literal["ALLOW", "CONFIRM", "DENY"]:
    for pattern in BLOCKED_PATTERNS:
        if re.search(pattern, cmd):
            audit_log.record(cmd=cmd, verdict="DENY", reason=pattern)
            return "DENY"
    if is_state_mutating(cmd):
        return "CONFIRM" # Mandatory Human-in-the-Loop
    return "ALLOW"`,
  },
  teachflow: {
    filename: "docker-compose.yml",
    language: "YAML / Docker",
    caption: "Internal bridge network isolates PostgreSQL (pgvector) & Redis from host ports.",
    code: `services:
  api:
    build: ./backend
    networks: [public_net, internal_data]
    depends_on: [postgres, redis]

  postgres:
    image: pgvector/pgvector:pg16
    networks: [internal_data]
    # Zero host port exposure — reachable only inside internal_data

  redis:
    image: redis:7-alpine
    command: ["redis-server", "--appendonly", "yes"]
    networks: [internal_data]

networks:
  public_net:
  internal_data:
    internal: true`,
  },
  smartpdf: {
    filename: "docker-compose.airgap.yml",
    language: "YAML / Docker",
    caption: "Air-gapped inference network (zero egress) with cgroup CPU/RAM caps.",
    code: `services:
  smartpdf_llama:
    image: ghcr.io/ggerganov/llama.cpp:server
    command: ["-m", "/models/qwen2.5-7b-q4_k_m.gguf", "--ctx-size", "4096"]
    networks: [airgap_inference]
    deploy:
      resources:
        limits:
          cpus: "4.0"
          memory: 6G
    read_only: true

networks:
  airgap_inference:
    driver: bridge
    internal: true # Zero external internet egress`,
  },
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
  vsphere8: {
    filename: "iac/terraform/vsphere_vm.tf",
    language: "HCL / Terraform",
    caption: "Provisions hardened RHEL VMs from Packer golden templates on vSphere 8 HA cluster.",
    code: `resource "vsphere_virtual_machine" "app_node" {
  name             = "novacorp-app-01"
  resource_pool_id = data.vsphere_compute_cluster.ha_cluster.resource_pool_id
  datastore_id     = data.vsphere_datastore.iscsi_shared.id
  num_cpus         = 2
  memory           = 4096
  guest_id         = data.vsphere_virtual_machine.rhel9_tpl.guest_id

  network_interface {
    network_id = data.vsphere_network.vlan_prod_vms.id
  }
}`,
  },
};
