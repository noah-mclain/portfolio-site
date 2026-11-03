import { projects, spotlightProjects } from '@/data/projects';
import { skills } from '@/data/skills';
import type { Project, SkillTag } from '@/types';

/** Skill names in one category, in `skills.ts` order. */
export const skillsIn = (cat: SkillTag): string[] => skills.filter((s) => s.tags.includes(cat)).map((s) => s.name);

// A skill most projects share (Python) says little about fit, so each skill counts by how rare it is.
const usedBy = (s: string) => projects.filter((p) => p.skills.includes(s)).length;
const rarity = (s: string) => Math.log((projects.length + 1) / usedBy(s));

/** A project's skills that fall in a category, most telling (rarest) first. */
export const matchedSkills = (p: Project, cat: SkillTag): string[] => {
  const wanted = new Set(skillsIn(cat));
  return p.skills.filter((s) => wanted.has(s)).sort((a, b) => rarity(b) - rarity(a));
};

/** The (at most 3) projects that best show off a skill category, best first. Projects with no match are left out. */
export function rankProjects(cat: SkillTag): Project[] {
  return projects
    // Dividing by √(skill count) favors focused projects without burying broad ones
    .map((p, i) => ({ p, i, score: matchedSkills(p, cat).reduce((a, s) => a + rarity(s), 0) / Math.sqrt(p.skills.length) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.i - b.i) // ties keep newest first
    .slice(0, 3)
    .map((x) => x.p);
}

/** What the home page's Projects section shows for a skill filter (or none). */
export const picksFor = (cat: SkillTag | null): Project[] => (cat ? rankProjects(cat) : spotlightProjects);

/** The row id a project gets on the home page, e.g. "payramid". */
export const projectId = (name: string) => name.toLowerCase().replace(/\W+/g, '-');
