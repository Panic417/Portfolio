import { IconProps } from '@/Components/UI/Icon';
import { ComponentType } from 'react';

export type IconComponent = ComponentType<IconProps>;

export interface NavSection {
  id: string;
  contentTitle: string;
  contentText: string;
}

export interface Highlight {
  icon: IconComponent;
  title: string;
  description: string;
}

export interface Stat {
  number: string;
  lines: string[];
}

export interface Achievement {
  title?: string;
  text: string;
}

export interface RoleStep {
  title: string;
  period: string;
}

export interface Role {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  progression?: RoleStep[];
  description: string[];
  achievements: Achievement[];
  technologies: string[];
}

export interface Project {
  imageUrl?: string;
  title: string;
  subtitle?: string;
  status?: string;
  text: string;
  hyperlink?: string;
  hyperlinkLabel?: string;
  demoUrl?: string;
  demoLabel?: string;
  repoUrl?: string;
  tags?: string[];
}

export interface SkillGroup {
  label: string;
  skills: string[];
}

export interface Principle {
  title: string;
  text: string;
}

export interface PipelineStep {
  label: string;
  detail: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  modules: string;
}
