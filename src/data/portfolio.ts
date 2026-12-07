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
    id: "aws-multi-tier",
    index: "01",
    diagramId: "aws-vpc",
    filterGroup: "cloud",
    category: "AWS Cloud Infrastructure",
    title: "Multi-AZ High-Availability Web Architecture",
    summary:
      "Production-grade AWS reference architecture balancing uptime, automated scaling, and strict private network isolation.",
    architectureDecision:
      "Selected EC2 Auto Scaling with Managed Multi-AZ RDS over Kubernetes (EKS) to eliminate fixed control-plane cost and operational overhead for stateless workloads.",
    outcomes: [
      "Segmented VPC across two Availability Zones with Public, Private App, and Isolated Data subnets.",
      "Automated horizontal scaling via CloudWatch alarms and routed S3/CloudWatch privately through VPC Endpoints.",
      "Hardened by design with IMDSv2 enforced on launch templates, chained Security Groups, and least-privilege IAM roles.",
    ],
    metrics: [
      { label: "Resilience", value: "Multi-AZ Active" },
      { label: "DB Exposure", value: "0 Public IPs" },
      { label: "Scaling", value: "Automated ASG" },
    ],
    stack: ["AWS VPC", "EC2 ASG", "Multi-AZ RDS", "ALB", "VPC Endpoints", "IAM", "CloudWatch"],
    repoUrl: "https://github.com/hanyMamdouh22",
  },
  {
    id: "teachflow-ai",
    index: "02",
    diagramId: "teachflow",
    filterGroup: "containers-ai",
    category: "Containerized Microservices & RAG",
    title: "TeachFlow AI — Full-Stack Vector Platform",
    summary:
      "Multi-container platform transforming technical PDFs into structured scripts and live-coding plans using unified relational + vector search.",
    architectureDecision:
      "Consolidated vector embeddings inside PostgreSQL (pgvector) instead of a separate managed vector DB—keeping metadata and vectors within one ACID transaction boundary.",
    outcomes: [
      "Orchestrated four decoupled services (Next.js, FastAPI, PostgreSQL/pgvector, and Redis) via Docker Compose.",
      "Reduced operational complexity and infrastructure footprint by unifying relational state and semantic indexing.",
      "Isolated database and cache services inside an internal Docker bridge network with zero host-port exposure.",
    ],
    metrics: [
      { label: "Deployment", value: "4-Service Docker" },
      { label: "Data Layer", value: "ACID + pgvector" },
      { label: "Caching", value: "Redis State" },
    ],
    stack: ["Docker", "Next.js", "Python FastAPI", "PostgreSQL", "pgvector", "Redis"],
    repoUrl: "https://github.com/hanyMamdouh22",
  },
  {
    id: "smartpdf-llm",
    index: "03",
    diagramId: "smartpdf",
    filterGroup: "containers-ai",
    category: "Private AI Infrastructure",
    title: "SmartPDF — Self-Hosted Private LLM Stack",
    summary:
      "Offline, five-container inference architecture engineered to run document intelligence securely on constrained compute hardware.",
    architectureDecision:
      "Decoupled PDF parsing from the llama.cpp runtime and standardized on 4-bit quantized GGUF weights (Q4_K_M) over FP16, drastically reducing RAM overhead and isolating parser faults.",
    outcomes: [
      "Containerized five specialized services (extractor, backend, MongoDB, model manager, and llama.cpp) running a fine-tuned Qwen 2.5 7B model.",
      "Enforced air-gapped container networking (internal: true) guaranteeing zero external data egress.",
      "Applied container-level CPU/memory cgroup limits and bounded context windows for predictable host stability.",
    ],
    metrics: [
      { label: "Architecture", value: "5-Service Compose" },
      { label: "Model Runtime", value: "Qwen 2.5 Q4_K_M" },
      { label: "Data Privacy", value: "100% Offline" },
    ],
    stack: ["Docker Compose", "llama.cpp", "Qwen 2.5 7B", "GGUF", "MongoDB", "Python"],
    repoUrl: "https://github.com/hanyMamdouh22",
  },
  {
    id: "novashell-ai",
    index: "04",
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
    id: "novatech-infra",
    index: "05",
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
    id: "vsphere8-private-cloud",
    index: "06",
    diagramId: "vsphere8",
    filterGroup: "cloud",
    category: "Private Cloud & Virtualization",
    title: "NovaCorp — Enterprise Private Cloud (vSphere 8)",
    summary:
      "Multi-phase private cloud capstone simulating an enterprise VMware vSphere 8 cluster with HA/DRS, IaC automation, and SIEM alerting.",
    architectureDecision:
      "Segmented management, vMotion, storage (MTU 9000), and production VM traffic across dedicated VLANs with N+1 host redundancy to guarantee zero-downtime maintenance and failover.",
    outcomes: [
      "Architected N+1 ESXi cluster with vSphere HA, DRS load balancing, and dedicated vMotion/Storage VLANs.",
      "Automated VM templating and provisioning pipelines using Packer, Terraform, and pyVmomi.",
      "Integrated ESXi/vCenter Syslog forwarding into Wazuh for real-time security hardening and disaster recovery readiness.",
    ],
    metrics: [
      { label: "Cluster", value: "N+1 HA & DRS" },
      { label: "Automation", value: "Packer + Terraform" },
      { label: "SIEM", value: "Wazuh Syslog" },
    ],
    stack: ["VMware vSphere 8", "ESXi / vCenter", "Terraform", "Packer", "pyVmomi", "Wazuh"],
    repoUrl: "https://github.com/hanyMamdouh22/vsphere8-private-cloud",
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
