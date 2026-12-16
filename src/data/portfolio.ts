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
  location: "Toukh, Qalyubia, Egypt (Remote, Hybrid & On-Site)",
  email: "hanymmdouh55@gmail.com",
  github: "https://github.com/hanyMamdouh10",
  linkedin: "https://www.linkedin.com/in/hany-mamdouh-3251872b7",
  cvPath: "/Hany_Mamdouh_CV_Cloud.pdf",
};

export const ARCHITECTURE_PILLARS: PillarItem[] = [
  {
    id: "availability",
    number: "01",
    title: "Multi-Cloud & Hybrid Design",
    description:
      "Designing fault-tolerant VPC and virtualized topologies across AWS, Huawei Cloud, and VMware vSphere 8 with clean subnet isolation and reduced single points of failure.",
    deliverable: "AWS · Huawei Cloud · VMware vSphere 8",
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
    title: "Enterprise Linux & Containers",
    description:
      "Building repeatable Linux and container environments on Red Hat Enterprise Linux, OpenShift, Kubernetes, and Docker backed by Python and Bash automation.",
    deliverable: "RHEL · OpenShift · Kubernetes · Docker",
  },
  {
    id: "security",
    number: "04",
    title: "Security-by-Design",
    description:
      "Applying hands-on Web, API, and Network Security fundamentals directly to infrastructure design — enforcing SELinux, least-privilege IAM, and network segmentation.",
    deliverable: "Cloud Security · SELinux · OWASP Top 10",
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
    stack: [
      "RHEL 10",
      "KVM / libvirt",
      "Linux Netns & iptables",
      "BIND & Kea DHCP",
      "Nginx TLS",
      "Samba / NFS",
      "SELinux & Auditd",
      "Systemd",
    ],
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
      "Decoupled Marker PDF extraction and PHP/Laravel API orchestration from the llama.cpp inference runtime, standardizing on 4-bit quantized GGUF weights (Q4_K_M) inside an internal-only Docker bridge to isolate inference workloads and parser faults.",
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
    title: "Cloud & Virtualization",
    subtitle: "Public cloud architecture, workload migration labs, and datacenter virtualization.",
    skills: [
      "AWS (SAA-C03 & Security Tracks)",
      "Huawei Cloud (HCCDA-TE & Migration)",
      "VMware vSphere 8 (ESXi / ICM)",
      "KVM / libvirt Hypervisor",
    ],
  },
  {
    id: "linux",
    title: "Operating Systems, Containers & Tools",
    subtitle: "Enterprise Linux administration, container orchestration, and version control.",
    skills: [
      "Red Hat Enterprise Linux (RHEL)",
      "Ubuntu Linux",
      "Windows",
      "Docker & Docker Compose",
      "Kubernetes",
      "Red Hat OpenShift (DO180)",
      "Git & GitHub",
    ],
  },
  {
    id: "security",
    title: "Networking & Security",
    subtitle: "Network defense, host hardening, cloud security, and Web/API testing fundamentals.",
    skills: [
      "Networking Fundamentals (CCNA)",
      "Cloud Security & IAM",
      "Linux Security (SELinux & firewalld)",
      "Web & API Security (OWASP Top 10)",
      "TryHackMe (Top 10%) & PortSwigger",
    ],
  },
  {
    id: "ai-data",
    title: "Programming, Automation & Databases",
    subtitle: "Systems automation, Full-Stack web development, databases, and private AI stacks.",
    skills: [
      "Python (Django)",
      "Bash Scripting",
      "JavaScript (React)",
      "PHP (Laravel)",
      "C++ & Java",
      "MySQL & MongoDB",
      "Local LLM / llama.cpp Stacks",
    ],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: "nti-cloud-architect",
    category: "Intensive Training",
    title: "Cloud Solutions Architect Program (Code: I010)",
    organization: "NTI – DEY HireReady · Oct 2026 – Jan 2027 · 420 hrs",
    status: "In Progress",
    details:
      "294 technical hours covering RHEL (RHCSA), VMware vSphere 8, AWS (Cloud Practitioner, Solutions Architect, Cloud Security), Docker, Kubernetes, OpenShift (DO180), and Huawei Cloud, plus 126 hours of Business English, Project Management, and a Capstone Project.",
  },
  {
    id: "gobla-instructor",
    category: "Experience",
    title: "Full-Stack Programming Instructor",
    organization: "Gobla Game · React & Django (Python)",
    status: "Jun 2026 – Present",
    details:
      "Delivering structured Full-Stack web development training using React and Django/Python, mentoring students through code reviews and end-to-end hands-on projects.",
  },
  {
    id: "nti-ccna",
    category: "Networking",
    title: "CCNA (Networking Fundamentals) Summer Training",
    organization: "National Telecommunication Institute (NTI)",
    status: "Aug – Oct 2026",
    details:
      "Enterprise networking fundamentals covering IP addressing, subnetting, routing, switching, VLANs, and core network protocols.",
  },
  {
    id: "nti-cloud-security",
    category: "Cloud Security",
    title: "Cloud Security – Cybersecurity Academy (Graduate Level)",
    organization: "NTI, EG-CERT & NTRA · Technology Partners: Cisco & Fortinet",
    status: "2026 · 60 hrs",
    details:
      "Graduate-level technical training on cloud security architecture, identity and access management (IAM), and cloud workload protection.",
  },
  {
    id: "nti-netsec",
    category: "Network Security",
    title: "Network Security Summer Training — Score: 87.5%",
    organization: "NTI & ITIDA · 120 hrs (90 Technical, 30 Soft Skills)",
    status: "Jul – Aug 2025",
    details:
      "Hands-on summer training in network defense fundamentals, traffic analysis, and protecting network infrastructure against common attack vectors.",
  },
  {
    id: "tracks-security",
    category: "Tracks & Platforms",
    title: "Cloud, Systems & Offensive Security Curricula",
    organization: "RHCSA · VCP-DCV · AWS SAA-C03 · Huawei Cloud · TryHackMe",
    status: "In Prep / Active",
    details:
      "Training/in-prep tracks across RHCSA (EX200), VMware VCP-DCV, AWS SAA-C03, AWS Cloud Security, and Huawei Cloud; completed CompTIA Security+ (SY0-601), eJPT v2, and eWPT v2 curricula; Top 10% globally on TryHackMe and active on PortSwigger Academy & CTFs.",
  },
  {
    id: "bsc-cs",
    category: "Academic Degree",
    title: "B.Sc. in Computer Science — GPA 3.4 / 4.0",
    organization: "Benha University, Faculty of Science",
    status: "Graduated Jun 2026",
    details:
      "Core foundation in Operating Systems, Computer Networks, Information Security, Cryptography, Databases, and Machine Learning.",
  },
];
