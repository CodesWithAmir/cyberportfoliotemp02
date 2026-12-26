export const site = {
  name: "Muhammad Amir",
  role: "Security Operations",
  email: "muhammadamir191491@gmail.com",
  description:
    "Security operations portfolio of Muhammad Amir, focused on detection engineering, incident response, and cloud hardening.",
  hero: {
    eyebrow: "Security operations",
    eyebrowDetail: "Detection & response",
    titleLines: ["On watch,", "so you can", "build"],
    intro:
      "I’m Muhammad Amir, a security operations engineer. I turn scattered telemetry into clear detection, fast response, and systems that hold when it matters.",
    primaryCta: "Start a conversation",
    secondaryCta: "Explore capabilities",
  },
  focus: ["Detection engineering", "Incident response", "Cloud hardening"],
  nav: [
    { id: "overview", label: "Overview", href: "#overview" },
    { id: "capabilities", label: "Capabilities", href: "#capabilities" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],
  capabilities: [
    {
      title: "Detection engineering",
      description:
        "Detections built from real adversary behavior, tuned until the noise drops and what remains is actionable.",
      tags: ["SIEM", "MITRE ATT&CK", "Threat hunting"],
    },
    {
      title: "Incident response",
      description:
        "Structured triage and containment that moves an alert from open to owned without losing the evidence.",
      tags: ["Triage", "Forensics", "Playbooks"],
    },
    {
      title: "Cloud & identity",
      description:
        "Least privilege, posture checks, and guardrails that protect the control plane without slowing delivery.",
      tags: ["IAM", "CSPM", "Zero trust"],
    },
    {
      title: "Security automation",
      description:
        "Repeatable runbooks and integrations that take the repetitive work out of response and leave judgment to people.",
      tags: ["SOAR", "Python", "CI/CD"],
    },
  ],
  projects: {
    eyebrow: "03 / Projects",
    titleLines: ["Classified system", "dossiers"],
    intro:
      "A working archive of systems built end to end — academic libraries, coding practice, and digital gifts. Clearance is public; hover a dossier to inspect it.",
    dossiers: [
      {
        id: "noteshub",
        fileNo: "01",
        ref: "NSH-01",
        name: "NotesHub",
        classification: "Academic notes library",
        summary:
          "A moderated academic notes library. Students and professors upload slides, PDFs, and past papers; admins review every submission before it goes live.",
        tagLabel: "Stack",
        tags: ["Next.js", "Firebase", "Cloudinary"],
        repo: {
          label: "github.com/CodesWithAmir/NotesHub",
          href: "https://github.com/CodesWithAmir/NotesHub",
        },
      },
      {
        id: "syntax-universe",
        fileNo: "02",
        ref: "SYN-02",
        name: "Syntax Universe",
        classification: "Coding practice platform",
        summary:
          "A coding practice platform built to make problem-solving a daily habit — a focused workspace for working through challenges and sharpening fundamentals.",
        tagLabel: "Focus",
        tags: ["Coding practice", "Problem solving", "Fundamentals"],
        repo: null,
      },
      {
        id: "softling",
        fileNo: "03",
        ref: "SFT-03",
        name: "Softling",
        classification: "Digital gifts platform",
        summary:
          "Interactive, full-screen digital gifts for people who are far apart — pick a template, add photos and a note, and share a link that expires in seven days.",
        tagLabel: "Stack",
        tags: ["Next.js", "Supabase", "Cloudinary"],
        repo: {
          label: "github.com/CodesWithAmir/Softling",
          href: "https://github.com/CodesWithAmir/Softling",
        },
      },
    ],
  },
  socials: [
    {
      label: "Email",
      handle: "muhammadamir191491@gmail.com",
      href: "mailto:muhammadamir191491@gmail.com",
    },
    {
      label: "GitHub",
      handle: "github.com/CodesWithAmir",
      href: "https://github.com/CodesWithAmir",
    },
    {
      label: "LinkedIn",
      handle: "linkedin.com/in/muhammad-amir-pk",
      href: "https://linkedin.com/in/muhammad-amir-pk",
    },
    {
      label: "X",
      handle: "x.com/MuhammadAamirPK",
      href: "https://x.com/MuhammadAamirPK",
    },
    {
      label: "Instagram",
      handle: "instagram.com/codeswithamir",
      href: "https://instagram.com/codeswithamir",
    },
    {
      label: "YouTube",
      handle: "youtube.com/@codeswithamir",
      href: "https://youtube.com/@codeswithamir",
    },
  ],
  contact: {
    eyebrow: "04 / Contact",
    title: "Good security starts with a conversation.",
    body: "I’m open to security operations, detection engineering, and incident response roles and projects. Tell me what you’re protecting, and where it hurts.",
    cardLabel: "Direct line",
    cardNote: "No forms. Just email.",
  },
  footerNote: "Built with Next.js, Tailwind CSS, Lenis, R3F & GSAP",
  year: "2026",
} as const;
