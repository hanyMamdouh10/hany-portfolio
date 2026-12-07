export type DiagramId = "novatech" | "novashell" | "smartpdf";
export type ProjectFilter = "all" | "linux" | "containers-ai";

export interface PillarItem {
  id: "availability" | "cost" | "linux" | "security";
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  diagramId: DiagramId;
  filterGroup: Exclude<ProjectFilter, "all">;
  category: string;
  title: string;
  summary: string;
  architectureDecision: string;
  outcomes: string[];
  metrics: { label: string; value: string }[];
  stack: string[];
  repoUrl: string;
}

export interface SkillGroup {
  id: "cloud" | "linux" | "ai-data" | "security";
  title: string;
  subtitle: string;
  skills: string[];
}

export interface CredentialItem {
  id: string;
  category: string;
  title: string;
  organization: string;
  status: string;
  details: string;
}

export const PROFILE = {
  name: "Hany Mamdouh",
  title: "Cloud Solutions Architect",
  location: "Cairo, Egypt (Remote, Hybrid & On-Site)",
  email: "hanymmdouh55@gmail.com",
  github: "https://github.com/hanyMamdouh10",
  linkedin: "https://www.linkedin.com/in/hany-mamdouh-3251872b7",
  cvPath: "/Hany-Mamdouh-CV.pdf",
};

export const ARCHITECTURE_PILLARS: PillarItem[] = [
  {
    id: "availability",
    number: "01",
    title: "Network Segmentation & HA",
    description:
      "Fault-tolerant VPC and VLAN topologies with strict subnet isolation, stateful routing controls, and zero single points of failure.",
    deliverable: "Multi-AZ VPC · Subnets · Routing",
  },
  {
    id: "cost",
    number: "02",
    title: "Pragmatic Trade-offs",
    description:
      "Right-sizing compute, storage, and runtimes to workload demands—eliminating unnecessary cluster overhead while keeping spend predictable.",
    deliverable: "Right-Sizing · Managed & Lean Stacks",
  },
  {
    id: "linux",
    number: "03",
    title: "Linux & Automation",
    description:
      "Repeatable infrastructure across RHEL 10 and Ubuntu using KVM, Docker Compose, Python, Bash, systemd timers, and automated verification.",
    deliverable: "RHEL 10 · KVM · Docker · Python",
  },
  {
    id: "security",
    number: "04",
    title: "Security-by-Design",
    description:
      "Applying hands-on Web, API, and AI security testing directly to architecture—enforcing SELinux, least-privilege IAM, and zero-trust boundaries.",
    deliverable: "Zero-Trust · SELinux · IAM",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "novatech-infra",
    index: "01",
    diagramId: "novatech",
    filterGroup: "linux",
    category: "Enterprise Networking & Linux",
    title: "NovaTech Solutions — Enterprise Infrastructure (v1.0.0)",
    summary:
      "Production-hardened 6-module enterprise infrastructure on RHEL 10 (KVM/libvirt), applying cloud-grade subnet segmentation, stateful perimeter controls, core network services, and automated systemd observability.",
    architectureDecision:
      "Architected a segmented 10.10.0.0/16 network and consolidated core enterprise services onto a hardened RHEL 10 KVM node (nt-core-01), enforcing kernel-level iptables isolation, firewalld source-restricted Rich Rules, SELinux domain boundaries, and ECDSA P-256 TLS.",
    outcomes: [
      "Segmented HR (10.10.10.0/24), Finance (10.10.20.0/24), and Core Server (10.10.40.0/24) subnets via Linux namespaces and iptables FORWARD DROP (100% lateral packet drop verified via tcpdump).",
      "Provisioned LVM/XFS departmental block storage (vg_novatech) alongside authoritative BIND DNS, ISC Kea DHCPv4, Nginx HTTPS portal (ECDSA P-256), and role-isolated Samba SMB2+/NFSv4 shares.",
      "Enforced SELinux Enforcing domain isolation, PAM faillock, kernel auditd watches, and a 2-minute systemd health/alerting pipeline validated via a 12/12 end-to-end audit suite.",
    ],
    metrics: [
      { label: "Audit Score", value: "12/12 Passed" },
      { label: "Isolation", value: "iptables + SELinux" },
      { label: "Platform", value: "RHEL 10 + KVM" },
    ],
    stack: ["RHEL 10", "KVM / libvirt", "Linux Netns & iptables", "BIND & Kea DHCP", "Nginx TLS", "Samba / NFS", "SELinux & Auditd", "Systemd"],
    repoUrl: "https://github.com/hanyMamdouh10/novatech-enterprise-infrastructure",
  },
  {
    id: "novashell-ai",
    index: "02",
    diagramId: "novashell",
    filterGroup: "linux",
    category: "Linux Operations & Automation",
    title: "NovaShell (v1.4.0) — Policy-Gated AI Linux CLI Copilot",
    summary:
      "Stateful terminal assistant and Debian-packaged CLI copilot accelerating Linux and cloud administration with deterministic safety middleware, secret redaction, and rollback.",
    architectureDecision:
      "Implemented a deterministic local policy and secret-redaction middleware (guard.py) outside the LLM instead of relying on prompt instructions—scrubbing API keys and blocking sensitive OS paths before context ingestion.",
    outcomes: [
      "Engineered deterministic command classification, human-in-the-loop approval gates, and transactional state rollback (rollback.py) with structured local audit logs.",
      "Built regex-based Local Secret Redaction (AIza*, AKIA*, ghp_*, sk-*, private keys) and blocked direct reads on /etc/shadow, /etc/sudoers, SSH keys, and .env files.",
      "Packaged as a cross-distro Debian release (novashell_1.4.0_all.deb) with modular plugins (--plan mode) and validated via a 36-test automated pytest suite.",
    ],
    metrics: [
      { label: "Release", value: "v1.4.0 (.deb)" },
      { label: "Data Guard", value: "Secret Redaction" },
      { label: "Test Suite", value: "36 Pytest Cases" },
    ],
    stack: ["Python 3", "Linux / Bash", "Gemini API", "Safety Guard & Rollback", "Debian (.deb)", "Pytest"],
    repoUrl: "https://github.com/hanyMamdouh10/novashell",
  },
  {
    id: "smartpdf-ai",
    index: "03",
    diagramId: "smartpdf",
    filterGroup: "containers-ai",
    category: "Private AI Infrastructure · Graduation Capstone",
    title: "SmartPDF — Air-Gapped Document Intelligence Stack",
    summary:
      "Graduation capstone (Team Lead & AI/Security Architect): offline, five-container document-processing platform combining Marker OCR, PHP/Laravel, MongoDB, Nginx, and a fine-tuned Qwen 2.5 7B runtime on constrained hardware.",
    architectureDecision:
      "Decoupled Marker PDF extraction and PHP/Laravel API orchestration from the llama.cpp inference runtime, standardizing on 4-bit quantized GGUF weights (Q4_K_M) inside an internal-only Docker bridge to eliminate egress and isolate parser faults.",
    outcomes: [
      "Led end-to-end system architecture and security isolation across five Docker Compose services (Marker extractor, PHP/Laravel backend, MongoDB, Nginx gateway, and llama.cpp server).",
      "Enforced air-gapped container networking (internal: true) with read-only root filesystems, guaranteeing zero external data leakage for sensitive documents.",
      "Applied container-level CPU/memory cgroup caps and bounded 4K context windows for predictable host stability under concurrent summarization workloads.",
    ],
    metrics: [
      { label: "Architecture", value: "5-Service Compose" },
      { label: "Model Runtime", value: "Qwen 2.5 Q4_K_M" },
      { label: "Data Privacy", value: "100% Air-Gapped" },
    ],
    stack: ["Docker Compose", "Nginx", "llama.cpp", "Fine-Tuned Qwen 2.5 7B", "Marker OCR", "PHP / Laravel", "MongoDB"],
    repoUrl: "https://github.com/hanyMamdouh10/Final-Project",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "cloud",
    title: "Cloud & Virtualization Architecture",
    subtitle: "AWS core infrastructure, enterprise virtualization, and hybrid network design.",
    skills: [
      "AWS VPC & Subnets",
      "EC2 & Auto Scaling",
      "Multi-AZ RDS & S3",
      "ALB & Route 53",
      "IAM Policies & SCPs",
      "CloudWatch & VPC Endpoints",
      "VMware vSphere 8 (HA/DRS)",
      "KVM / libvirt",
    ],
  },
  {
    id: "linux",
    title: "Enterprise Linux & Automation",
    subtitle: "Systems administration, storage management, containers, and scripting.",
    skills: [
      "RHEL 10 Administration",
      "Ubuntu Server",
      "LVM & XFS Storage",
      "BIND DNS & Kea DHCP",
      "Docker & Podman",
      "Python & Bash Automation",
      "Systemd & Observability",
      "Automated Testing (Pytest)",
    ],
  },
  {
    id: "ai-data",
    title: "AI & Data Infrastructure",
    subtitle: "Hosting, quantizing, and integrating production LLM and data stacks.",
    skills: [
      "llama.cpp & Ollama",
      "GGUF Quantization & LoRA",
      "PostgreSQL & pgvector",
      "Redis Caching",
      "MongoDB",
      "RAG Pipelines",
      "Gemini API & MCP",
      "Next.js & FastAPI",
    ],
  },
  {
    id: "security",
    title: "Cybersecurity & Hardening",
    subtitle: "Applied offensive & defensive security embedded in infrastructure design.",
    skills: [
      "Zero-Trust Segmentation",
      "SELinux & Kernel Auditd",
      "iptables & Firewalld",
      "Cloud Threat Modeling",
      "Web & API Pentesting",
      "OWASP Top 10 / IDOR / SSRF",
      "LLM & AI Guardrails",
      "Burp Suite Professional",
    ],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: "nti-cloud",
    category: "Cloud & Security",
    title: "Digital Egypt Youth — Cloud Solutions Architecture & Network Security Tracks",
    organization: "National Telecommunication Institute (NTI)",
    status: "Completed",
    details: "Hands-on training in enterprise cloud architecture, VMware vSphere 8 virtualization, and perimeter security.",
  },
  {
    id: "aws-saa",
    category: "AWS Architecture",
    title: "AWS Certified Solutions Architect – Associate (SAA-C03) Prep & AWS Academy",
    organization: "AWS Academy · Cloud & Security Foundations",
    status: "In Progress",
    details: "Practical labs across Multi-AZ VPC networking, Auto Scaling, RDS, IAM governance, S3, and CloudWatch.",
  },
  {
    id: "rhcsa",
    category: "Enterprise Linux",
    title: "Red Hat System Administration I & II (RH124 / RH134 — RHEL 10)",
    organization: "Red Hat Academy · RHCSA (EX200) Preparation",
    status: "In Progress",
    details: "Enterprise Linux networking, LVM storage, SELinux, firewalld Rich Rules, systemd, and SSH hardening.",
  },
  {
    id: "bsc-cs",
    category: "Education",
    title: "B.Sc. in Computer Science — GPA 3.4 / 4.0",
    organization: "Benha University, Faculty of Science",
    status: "Graduated 2026",
    details: "Core coursework in Information Security, Cryptography, Machine Learning, Compilers, and Systems.",
  },
  {
    id: "security-skill",
    category: "Offensive Security",
    title: "Offensive Agent AI · Top 10% TryHackMe · PortSwigger Labs",
    organization: "Continuous Web, API & AI Security Practice",
    status: "Active",
    details: "Practical vulnerability research and LLM red-teaming applied directly to hardening cloud architectures.",
  },
];
