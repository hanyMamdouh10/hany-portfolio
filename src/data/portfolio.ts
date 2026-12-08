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
  title: "Cloud & Infrastructure Engineer",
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
    title: "Multi-Cloud & Hybrid Design",
    description:
      "Designing fault-tolerant VPC and virtualized topologies across AWS, Huawei Cloud, and VMware vSphere with clean subnet isolation and reduced single points of failure.",
    deliverable: "AWS · Huawei Cloud · VMware vSphere",
  },
  {
    id: "cost",
    number: "02",
    title: "Pragmatic Trade-offs",
    description:
      "Matching compute, storage, and container orchestration to real workload demands — balancing high availability with operational simplicity and predictable cost.",
    deliverable: "Right-Sizing · Cloud Migration · HA",
  },
  {
    id: "linux",
    number: "03",
    title: "Enterprise Linux & OpenShift",
    description:
      "Building repeatable Linux and container environments on Red Hat Enterprise Linux 10, OpenShift, and Kubernetes backed by automated Python and Bash verification.",
    deliverable: "RHEL 10 · OpenShift · Kubernetes",
  },
  {
    id: "security",
    number: "04",
    title: "Security-by-Design",
    description:
      "Applying hands-on Web, API, and AI security testing directly to infrastructure design — enforcing SELinux, least-privilege IAM, and network segmentation.",
    deliverable: "Zero-Trust IAM · SELinux · AppSec",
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
      "Hardened 6-module lab-grade enterprise infrastructure on RHEL 10 (KVM/libvirt), applying cloud-grade subnet segmentation, stateful perimeter controls, core network services, and automated systemd observability.",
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
      "Stateful terminal assistant and Debian-packaged CLI copilot accelerating Linux administration with deterministic safety middleware, secret redaction, and rollback.",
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
    title: "SmartPDF — Egress-Isolated Document Intelligence Stack",
    summary:
      "Graduation capstone (Team Lead & System/Security Lead): offline, five-container document-processing platform combining Marker OCR, PHP/Laravel, MongoDB, Nginx, and a 4-bit quantized Qwen 2.5 7B runtime on constrained hardware.",
    architectureDecision:
      "Decoupled Marker PDF extraction and PHP/Laravel API orchestration from the llama.cpp inference runtime, standardizing on 4-bit quantized GGUF weights (Q4_K_M) inside an internal-only Docker bridge to eliminate egress and isolate parser faults.",
    outcomes: [
      "Led end-to-end system architecture and security isolation across five Docker Compose services (Marker extractor, PHP/Laravel backend, MongoDB, Nginx gateway, and llama.cpp server).",
      "Enforced egress-isolated container networking (internal: true) with read-only root filesystems, isolating inference workloads from external network egress.",
      "Applied container-level CPU/memory cgroup caps and bounded 4K context windows for predictable host stability under concurrent summarization workloads.",
    ],
    metrics: [
      { label: "Architecture", value: "5-Service Compose" },
      { label: "Model Runtime", value: "Qwen 2.5 Q4_K_M" },
      { label: "Data Privacy", value: "No External Egress" },
    ],
    stack: ["Docker Compose", "Nginx", "llama.cpp", "4-Bit Qwen 2.5 7B", "Marker OCR", "PHP / Laravel", "MongoDB"],
    repoUrl: "https://github.com/hanyMamdouh10/Final-Project",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "cloud",
    title: "Multi-Cloud & Virtualization",
    subtitle: "Cloud architecture tracks, workload migration labs, and enterprise virtualization.",
    skills: [
      "AWS Architecture (SAA-C03 Prep)",
      "AWS Cloud & Security Foundations",
      "Huawei Cloud (Migration Track)",
      "VPC, Subnets & Multi-AZ Routing",
      "EC2, Auto Scaling, ALB & RDS",
      "IAM Governance & VPC Endpoints",
      "VMware vSphere 8 (ICM Labs)",
      "KVM / libvirt Hypervisor",
    ],
  },
  {
    id: "linux",
    title: "Enterprise Linux & Containers",
    subtitle: "Red Hat system administration, container orchestration, and shell automation.",
    skills: [
      "Red Hat Enterprise Linux 10",
      "RHEL Administration (RH124 / RH134)",
      "OpenShift & Kubernetes (Labs)",
      "Docker & Docker Compose",
      "LVM & XFS Block Storage",
      "BIND DNS, Kea DHCP & Nginx",
      "Systemd Timers & Observability",
      "Python & Bash Automation",
    ],
  },
  {
    id: "security",
    title: "Cloud Security & Penetration Testing",
    subtitle: "Offensive security testing and kernel-level hardening built into every layer.",
    skills: [
      "Zero-Trust Network Isolation",
      "SELinux Enforcing & Kernel Auditd",
      "iptables & firewalld Rich Rules",
      "Cloud Threat Modeling",
      "Web & API Penetration Testing",
      "OWASP Top 10 / IDOR / SSRF / JWT",
      "LLM & AI Security Guardrails",
      "Burp Suite",
    ],
  },
  {
    id: "ai-data",
    title: "AI & Data Infrastructure",
    subtitle: "Self-hosted LLM runtimes, egress-isolated inference, and containerized data backends.",
    skills: [
      "llama.cpp & Ollama",
      "GGUF Quantization (Q4_K_M)",
      "Egress-Isolated Docker Networks",
      "PostgreSQL & pgvector",
      "Redis Caching & MongoDB",
      "RAG & Document Pipelines",
      "Gemini API & MCP",
      "Next.js & FastAPI",
    ],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: "multi-cloud-tracks",
    category: "Cloud Study Tracks",
    title: "AWS Solutions Architect (SAA-C03), AWS Cloud Security Foundations & Huawei Cloud Migration",
    organization: "AWS Academy · Manara · Huawei Cloud HCCDP Curriculum",
    status: "In Progress",
    details:
      "Hands-on architecture labs and exam preparation covering Multi-AZ VPC, IAM, AWS Cloud Security Foundations, and Huawei Cloud migration workflows.",
  },
  {
    id: "virtualization-redhat",
    category: "Virtualization & Linux",
    title: "VMware vSphere Datacenter ICM & Red Hat System Administration (RH124 · RH134)",
    organization: "VMware Hands-on Labs · Red Hat Enterprise Linux 10",
    status: "Coursework & Labs",
    details:
      "Practical datacenter virtualization alongside RHEL 10 LVM/XFS storage, networking, SELinux, firewalld Rich Rules, and systemd.",
  },
  {
    id: "openshift-k8s",
    category: "Containers & Orchestration",
    title: "Red Hat OpenShift Administration, Kubernetes & Docker Containers",
    organization: "Container Orchestration & Cloud-Native Track",
    status: "In Progress",
    details:
      "Practical training in containerized workloads, cluster operations, service networking, and isolated Docker Compose deployments.",
  },
  {
    id: "nti-cloud",
    category: "National Track",
    title: "Digital Egypt Youth — Cloud Solutions & Network Security Training Program",
    organization: "National Telecommunication Institute (NTI)",
    status: "Completed",
    details:
      "Intensive instructor-led training in enterprise cloud infrastructure design, virtualization, and perimeter network security.",
  },
  {
    id: "offensive-security",
    category: "Penetration Testing",
    title: "Web, API & AI Penetration Testing · TryHackMe & PortSwigger Labs",
    organization: "Continuous Offensive Security & Hardening Practice",
    status: "Active Practice",
    details:
      "Hands-on vulnerability testing across web apps, APIs, and LLM systems applied directly to hardening infrastructure designs.",
  },
  {
    id: "bsc-cs",
    category: "Academic Degree",
    title: "B.Sc. in Computer Science — GPA 3.4 / 4.0",
    organization: "Benha University, Faculty of Science",
    status: "Graduated 2026",
    details:
      "Core specialization in Information Security, Cryptography, Operating Systems, Computer Networks, and Machine Learning.",
  },
];
