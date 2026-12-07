export type DiagramId = "aws-vpc" | "novashell" | "teachflow" | "smartpdf" | "novatech" | "vsphere8";
export type ProjectFilter = "all" | "cloud" | "containers-ai" | "linux";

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
  github: "https://github.com/hanyMamdouh22",
  linkedin: "https://www.linkedin.com/in/hany-mamdouh-3251872b7",
  cvPath: "/Hany-Mamdouh-CV.pdf",
};

export const ARCHITECTURE_PILLARS: PillarItem[] = [
  {
    id: "availability",
    number: "01",
    title: "High Availability & VPC",
    description:
      "Fault-tolerant Multi-AZ AWS topologies with strict subnet isolation, load balancing, and zero single points of failure.",
    deliverable: "Multi-AZ VPC · ALB · ASG · RDS",
  },
  {
    id: "cost",
    number: "02",
    title: "Pragmatic Trade-offs",
    description:
      "Right-sizing architecture to actual workload demands—avoiding unnecessary cluster overhead while keeping spend predictable.",
    deliverable: "Right-Sizing · Managed Services",
  },
  {
    id: "linux",
    number: "03",
    title: "Linux & Automation",
    description:
      "Repeatable infrastructure across RHEL and Ubuntu using Docker Compose, Python, FastAPI, Bash, and automated tests.",
    deliverable: "RHEL 10 · Docker · Python",
  },
  {
    id: "security",
    number: "04",
    title: "Security-by-Design",
    description:
      "Applying hands-on Web, API, and AI security testing directly to cloud design—closing IAM and network gaps pre-deploy.",
    deliverable: "Least-Privilege IAM · IMDSv2",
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
      "Production-hardened 6-module enterprise infrastructure on RHEL 10 (KVM/libvirt), integrating VLAN segmentation, core network services, zero-trust defense-in-depth, and automated systemd observability.",
    architectureDecision:
      "Architected a segmented 10.10.0.0/16 network and consolidated core enterprise services onto a hardened RHEL 10 KVM node (nt-core-01), enforcing kernel-level iptables isolation, firewalld source-restricted Rich Rules, SELinux domain boundaries, and ECDSA P-256 TLS.",
    outcomes: [
      "Segmented HR (10.10.10.0/24), Finance (10.10.20.0/24), and Core Server (10.10.40.0/24) subnets via Linux namespaces and iptables FORWARD DROP (100% lateral packet drop verified via tcpdump).",
      "Provisioned LVM/XFS departmental storage (vg_novatech) alongside authoritative BIND DNS, ISC Kea DHCPv4, Nginx HTTPS portal (ECDSA P-256), and role-isolated Samba SMB2+/NFSv4 shares.",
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
      "Graduation capstone (Team Lead & AI/Security Architect): offline, five-container document-processing platform combining Marker OCR, PHP/Laravel, MongoDB, and a fine-tuned Qwen 2.5 7B runtime on constrained hardware.",
    architectureDecision:
      "Decoupled Marker PDF extraction and PHP/Laravel API orchestration from the llama.cpp inference runtime, standardizing on 4-bit quantized GGUF weights (Q4_K_M) inside an internal-only Docker bridge to eliminate egress and isolate parser faults.",
    outcomes: [
      "Led end-to-end system architecture and security isolation across five Docker Compose services (Marker extractor, PHP/Laravel backend, MongoDB, model manager, and llama.cpp server).",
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
    title: "Cloud & Networking",
    subtitle: "Core infrastructure design, routing, and managed AWS/Azure services.",
    skills: [
      "AWS VPC & Subnets",
      "EC2 & Auto Scaling",
      "Multi-AZ RDS & S3",
      "ALB & Routing",
      "IAM Policies & Roles",
      "CloudWatch & VPC Endpoints",
      "Azure VMs",
      "Cloudflare Tunnels",
    ],
  },
  {
    id: "linux",
    title: "Linux, Containers & DevOps",
    subtitle: "Enterprise systems administration, containerization, and scripting.",
    skills: [
      "RHEL 10 Administration",
      "Ubuntu Server",
      "Docker & Docker Compose",
      "Bash & Shell Scripting",
      "Python & FastAPI",
      "Automated Testing (Pytest)",
      "SSH Hardening & Firewalld",
      "Git & Linux CLI",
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
      "Next.js & React",
    ],
  },
  {
    id: "security",
    title: "Cybersecurity & Hardening",
    subtitle: "Applied offensive & defensive security skills embedded in cloud design.",
    skills: [
      "Cloud Threat Modeling",
      "Zero-Trust Isolation",
      "Web & API Pentesting",
      "OWASP Top 10 / IDOR / SSRF",
      "LLM & AI Security",
      "Burp Suite Professional",
      "JWT & OAuth Security",
      "Attack Surface Recon",
    ],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: "nti-cloud",
    category: "Cloud Track",
    title: "Digital Egypt Youth — Cloud Solutions Architecture Track",
    organization: "National Telecommunication Institute (NTI)",
    status: "Active",
    details: "Intensive hands-on program focused on enterprise cloud design, deployment, and production readiness.",
  },
  {
    id: "aws-academy",
    category: "AWS Training",
    title: "AWS Academy Cloud Foundations & Cloud Security Foundations",
    organization: "AWS Academy · AWS Skill Builder",
    status: "Completed",
    details: "Practical labs across Multi-AZ VPC networking, Auto Scaling, RDS, IAM governance, S3, and CloudWatch.",
  },
  {
    id: "rhcsa",
    category: "Enterprise Linux",
    title: "Red Hat System Administration I & II (RH124 / RH134 — RHEL 10)",
    organization: "Red Hat Academy · RHCSA (EX200) Preparation",
    status: "In Progress",
    details: "Enterprise Linux networking, storage, DNF repositories, process control, SSH hardening, and user governance.",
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
    category: "Security",
    title: "Offensive Agent AI · Top 10% TryHackMe · PortSwigger Labs",
    organization: "Continuous Security & AI Red-Teaming Practice",
    status: "Active",
    details: "Practical Web, API, and LLM security testing applied directly to hardening cloud architectures.",
  },
];
