import raw from "./content.json";

export type Project = {
  slug: string;
  name: string;
  status: "En producción" | "Completado" | "Académico";
  role: string;
  description: string;
  highlights: string[];
  stack: string[];
  links?: { label: string; href: string }[];
  featured?: boolean;
};

export type EducationItem = {
  period: string;
  title: string;
  place: string;
  description: string;
};

export type SkillGroup = {
  group: string;
  items: string[];
};

export const profile = raw.profile;
export const projects: Project[] = raw.projects as Project[];
export const education: EducationItem[] = raw.education;
export const skills: SkillGroup[] = raw.skills;