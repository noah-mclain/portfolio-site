export interface Profile {
  firstName: string;
  lastName: string;
  fullName: string;
  title: string;
  tagline: string;
  bio: string;
  availability: string;
  location: string;
  resumeUrl: string;
  email: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle?: string;
  icon: 'github' | 'linkedin' | 'mail' | 'phone' | 'codeforces' | 'twitter';
}

export type SkillTag =
  | 'Programming Languages'
  | 'Machine Learning & AI'
  | 'Frameworks & Libraries'
  | 'Backend'
  | 'Frontend'
  | 'Database'
  | 'Cloud & DevOps'
  | 'Professional Skills';

export interface Skill {
  name: string;
  tags: SkillTag[];
}

export interface Project {
  name: string;
  tagline: string;
  /** One-line hook for the home page card. Falls back to the tagline. */
  hook?: string;
  description: string;
  highlights: string[];
  /** Two short lines for the home page; **double asterisks** bold a term. */
  keyPoints: string[];
  tech: string[];
  /** Skill names from `skills.ts` the project shows off; the skill filter ranks projects by them. */
  skills: string[];
  status?: 'ongoing' | 'on-hold' | 'shipped';
  featured?: boolean;
  /** Shown on the home page's selected-work grid. */
  spotlight?: boolean;
  /** Human-readable timeframe, e.g. "Nov 2024 – Feb 2025". */
  period?: string;
  /** Preview screenshot URL (links to the repo when clicked). */
  image?: string;
  video?: string;
  link?: string;
  repo?: string;
  /** Public project website. */
  site?: string;
  /** Additional figures shown in the project write-up. */
  gallery?: { src: string; caption: string }[];
  /** The write-up post. A project without sections has no post page or link. */
  writeup?: PostSection[];
}

export interface PostSection {
  heading?: string;
  paragraphs: string[];
  /** Figures shown after this section's paragraphs. */
  figures?: { src: string; caption: string }[];
}

export interface ExperienceEntry {
  role: string;
  organization: string;
  url?: string;
  logo?: string;
  /** Key points, one line each; **double asterisks** bold a term. */
  takeaways: string[];
  context?: string;
  location: string;
  startDate: string;
  endDate: string;
}

export interface EducationEntry {
  degree: string;
  /** Awarding schools, each drawn as a logo node that links to its site. */
  schools: { name: string; url: string; logo: string }[];
  location: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  major?: string;
  honors?: boolean;
}

export interface Award {
  name: string;
  /** Finishing place, shown as a medal. */
  place: number;
  /** Organizers, then the date last when known: "FinTech Egypt · Central Bank of Egypt · Sept 2026". */
  issuer: string;
  description: string;
  source: string;
  /** The project this award was won with; awards sharing one feed a single node. */
  via?: string;
}

export interface NavLink {
  label: string;
  href: string;
}
