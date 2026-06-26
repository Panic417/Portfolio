import { IconProps } from '@/Components/UI/Icon';
import { ComponentType } from 'react';

export type IconComponent = ComponentType<IconProps>;

export interface NavSection {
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

export interface Role {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface Project {
  imageUrl: string;
  title: string;
  subtitle?: string;
  text: string;
  hyperlink?: string;
  demoUrl?: string;
  demoLabel?: string;
  repoUrl?: string;
  tags?: string[];
}

export interface Technology {
  icon: IconComponent;
  name: string;
  colour: string;
}

export interface SkillGroup {
  label: string;
  skills: string[];
}

export interface Service {
  icon: IconComponent;
  title: string;
  text: string;
}

export interface Principle {
  title: string;
  text: string;
}

export interface PipelineStep {
  label: string;
  detail: string;
}
