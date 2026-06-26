import { IconProps } from '@/Components/UI/Icon';
import { ComponentType } from 'react';

/** An SVG icon component (e.g. ReactIcon, CodeIcon) referenced by the content layer. */
export type IconComponent = ComponentType<IconProps>;

/** A navigable section, used by both the top bar and the section headers. */
export interface NavSection {
  contentTitle: string;
  contentText: string;
}

/** A short, icon-led highlight shown in the About grid. */
export interface Highlight {
  icon: IconComponent;
  title: string;
  description: string;
}

/** A single headline figure shown in the hero stats row. */
export interface Stat {
  number: string;
  lines: string[];
}

/** A role in the work history. */
export interface Role {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

/** A portfolio project / case study. */
export interface Project {
  imageUrl: string;
  title: string;
  subtitle?: string;
  text: string;
  /** Primary link — usually the live product. */
  hyperlink?: string;
  /** Optional demo video / walkthrough (may live on a third-party domain). */
  demoUrl?: string;
  demoLabel?: string;
  /** Optional public source link. */
  repoUrl?: string;
  tags?: string[];
}

/** A technology shown in the skills grid, with its brand colour. */
export interface Technology {
  icon: IconComponent;
  name: string;
  colour: string;
}

/** A grouped set of skills, used by the interactive skills explorer. */
export interface SkillGroup {
  label: string;
  skills: string[];
}

/** A service / capability card. */
export interface Service {
  icon: IconComponent;
  title: string;
  text: string;
}

/** A single principle in the "How I work" list. */
export interface Principle {
  title: string;
  text: string;
}

/** One node in a left-to-right pipeline / range diagram. */
export interface PipelineStep {
  label: string;
  detail: string;
}
