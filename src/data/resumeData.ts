export interface Job {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ResumeData {
  name: string;
  title: string;
  summary: string;
  contact: {
    email: string;
    website: string;
    linkedin: string;
    location: string;
  };
  skills: SkillCategory[];
  experience: Job[];
  education: {
    institution: string;
    degree: string;
    period: string;
  }[];
}

export const resumeData: ResumeData = {
  name: "Jonathan Lim",
  title: "Systems Engineer & Security Operations Specialist",
  summary: "Highly specialized Systems Engineer, Full-Stack Developer, and Security Operations Specialist with over a decade of experience bridging enterprise IT operations, carrier-grade telecommunications, and cutting-edge autonomous technical orchestration. Expert in constructing agentic AI architectures, engineering hardened Linux environments, and administering complex multi-tenant corporate networks.",
  contact: {
    email: "limjonathan1990@gmail.com",
    website: "limjonathan.github.io/jlportfolio",
    linkedin: "linkedin.com/in/jonathan-lim-77a9256a",
    location: "Philadelphia, PA"
  },
  skills: [
    {
      category: "AI & Agentic Engineering",
      skills: [
        "Antigravity IDE/CLI",
        "OpenClaw Framework",
        "Llama Ecosystem",
        "Model Context Protocol (MCP)",
        "RAG Systems",
        "Vector Databases",
        "Structured JSON Output Parsing"
      ]
    },
    {
      category: "Networking & Carrier Hardware",
      skills: [
        "Cisco Routers & Catalyst/Nexus Switches (ASR 9000)",
        "Ubiquiti UniFi Ecosystem",
        "Cisco Meraki Cloud",
        "DOCSIS 3.0/3.1 Cable Modems",
        "Nokia/Adtran ONTs & ONUs",
        "PON (EPON/XGS-PON) Layouts",
        "OSPF / BGP / MPLS Protocols",
        "Wireshark Packet Analysis"
      ]
    },
    {
      category: "Telephony & VoIP",
      skills: [
        "Session Initiation Protocol (SIP)",
        "Alcatel-Lucent Enterprise",
        "Integrated Access Devices (IADs)",
        "AudioCodes Voice Frameworks",
        "Analog/POTS Signalling"
      ]
    },
    {
      category: "Systems & Security",
      skills: [
        "MECM/SCCM",
        "Active Directory (AD DS)",
        "Group Policy Management",
        "NIST 800-171 controls",
        "Zero Trust Architecture",
        "Fail2Ban Intrusion Defense",
        "nftables / iptables Firewalls",
        "Lynis Auditing & Hardening"
      ]
    },
    {
      category: "Linux & Virtualization",
      skills: [
        "Arch Linux & Debian Optimization",
        "Proxmox VE & VMware vSphere",
        "QEMU/KVM Virtualization",
        "Docker Containerization",
        "TCP BBR & ZRAM Kernel Tuning",
        "GNU Stow Dotfiles",
        "Self-hosted PaaS (Coolify)"
      ]
    },
    {
      category: "Full-Stack Development",
      skills: [
        "Python (FastAPI, Flask)",
        "Go",
        "C++",
        "TypeScript",
        "JavaScript / Node.js",
        "Express.js",
        "Dart / Flutter (Material 3)",
        "Tailwind CSS"
      ]
    }
  ],
  experience: [
    {
      company: "LABCORP",
      role: "Computer System Specialist",
      period: "March 2024 – Present",
      location: "Haddon Heights, NJ",
      points: [
        "Manage regional IT field support operations, deploying and troubleshooting Windows 11 Enterprise workstations, laser printers, barcode scanners, and thermal label peripherals.",
        "Orchestrate network installations configuring patch panels, modems, and AT&T/Verizon/Cisco cellular gateways for zero operational downtime.",
        "Provision preconfigured Cisco Meraki VPNs and Wireless Access Points (WAPs) to maintain site infrastructure connectivity.",
        "Administer user access, group policies, and workstations via Active Directory and ServiceNow ticketing platforms.",
        "Oversee regional inventory lifecycle, hardware audits, RMAs, and asset returns."
      ]
    },
    {
      company: "JL TECH SOLUTIONS INC.",
      role: "Independent IT Consultant & Security Specialist",
      period: "April 2023 – Present",
      location: "Philadelphia, PA",
      points: [
        "Architected localized multi-tenant Model Context Protocol (MCP) systems using custom CLI vault utilities.",
        "Built private RAG system code analyzers and vector databases to index multi-repo codebase structures.",
        "Configured Debian KVM virtualized nodes secured with custom firewall hooks and Zero Trust policies.",
        "Performed server auditing and system hardening following NIST 800-171 and Lynis standards.",
        "Optimized Linux workstations with TCP BBR congestion control, ZRAM compressed swap, and Ananicy-cpp process priorities."
      ]
    },
    {
      company: "VILETECH COMPUTER SOLUTIONS",
      role: "Service Desk Analyst",
      period: "April 2023 – March 2024",
      location: "Philadelphia, PA",
      points: [
        "Administered multi-tenant client environments in Architecture, Engineering, and Construction (AEC) sectors using ConnectWise Manage/Automate.",
        "Provisioned and maintained cross-platform endpoints including high-performance design rigs (Dell Precision/HP Z-Book).",
        "Deployed enterprise networks utilizing Ubiquiti UniFi and cloud-managed Cisco Meraki configurations.",
        "Troubleshot performance issues for Autodesk suites (AutoCAD/Revit), Bluebeam Revu, and M365 ecosystems."
      ]
    },
    {
      company: "HOTWIRE COMMUNICATIONS LTD",
      role: "NOC Technical Analyst Tier II",
      period: "February 2015 – June 2018",
      location: "Greater Philadelphia Area",
      points: [
        "Served as primary escalation point for Tier 1-3 network and telecom bottlenecks under tight SLAs.",
        "Proactively monitored production carrier networks using SolarWinds and Nagios systems.",
        "Provisioned and tested DOCSIS 3.0/3.1 gateways and Fiber Optic Nokia/Adtran ONTs for triple-play services.",
        "Diagnosed anomalies on MDF, IDF, and EPON/XGS-PON optical fiber distribution loops with transport across OSPF, BGP, and MPLS.",
        "Maintained SIP profiles, Alcatel-Lucent hardware, AudioCodes voice units, and analog POTS trunks."
      ]
    }
  ],
  education: [
    {
      institution: "University of Advancing Technology",
      degree: "B.S., Network Security and Computer Forensics",
      period: "2009 - 2014"
    }
  ]
};
