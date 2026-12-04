export interface SocialLink {
  readonly label: string;
  readonly url: string;
}

export interface Experience {
  readonly organization: string;
  readonly role: string;
  readonly period: string;
  readonly context: string;
  readonly responsibilities: readonly string[];
  readonly transferableSkills: readonly string[];
}

export interface Education {
  readonly degree: string;
  readonly field: string;
  readonly graduationYear: number;
  readonly institution: string | null;
  readonly note?: string;
}

export interface Training {
  readonly program: string;
  readonly focus: string;
  readonly status: 'in-progress';
}

export interface Skill {
  readonly name: string;
  readonly note?: string;
}

export type SkillGroupIcon = 'frontend' | 'backend' | 'database' | 'mobile' | 'tools';

export interface SkillGroup {
  readonly title: string;
  readonly description: string;
  readonly icon: SkillGroupIcon;
  readonly skills: readonly Skill[];
}

export interface Strength {
  readonly label: string;
  readonly detail: string;
}

export interface Profile {
  readonly name: string;
  readonly role: string;
  readonly careerGoal: string;
  readonly tagline: string;
  readonly languages: readonly string[];
  readonly email: string;
  readonly photoUrl: string;
  readonly photoAlt: string;
  readonly introduction: string;
  readonly story: readonly string[];
  readonly aboutNarrative: readonly string[];
  readonly strengths: readonly Strength[];
  readonly socialLinks: readonly SocialLink[];
}

export type JourneyTrack = 'hospitality' | 'leadership' | 'technology';

export interface JourneyStep {
  readonly id: string;
  readonly title: string;
  readonly organization: string;
  readonly period: string;
  readonly track: JourneyTrack;
  readonly description: string;
  readonly status?: 'in-progress';
}
