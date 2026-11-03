import type { NavLink, Profile, SocialLink } from "@/types";

export const profile: Profile = {
  firstName: "Nada",
  lastName: "Ahmed",
  fullName: "Nada Ahmed",
  title: "AI/ML Engineer",
  tagline:
    "I build intelligent agents, fine-tune LLMs, and ship systems, from blockchain payroll rails to autonomous tooling.",
  bio: "I work mostly on agents and LLM systems, from the data pipeline through evaluation to deployment.",
  availability: "Open to AI/ML roles",
  location: "Cairo, Egypt",
  resumeUrl: "Nada-Ahmed-CV.pdf",
  email: "nadamo.cs@gmail.com",
};

export const socials: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/noah-mclain",
    handle: "noah-mclain",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/nada-ahmed-300305ma/",
    handle: "nada-ahmed",
    icon: "linkedin",
  },
];

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
