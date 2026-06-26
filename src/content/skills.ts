import Colours, { IconColours } from '@/Design/Colours';
import CodeIcon from '@/Design/Icons/Code';
import GameIcon from '@/Design/Icons/Game';
import MonitorIcon from '@/Design/Icons/Monitor';
import UserIcon from '@/Design/Icons/User';
import BlenderIcon from '@/Design/SkillIcons/Blender';
import CssIcon from '@/Design/SkillIcons/Css';
import GqlIcon from '@/Design/SkillIcons/Gql';
import HtmlIcon from '@/Design/SkillIcons/Html';
import JsIcon from '@/Design/SkillIcons/Js';
import NodeIcon from '@/Design/SkillIcons/Node';
import ReactIcon from '@/Design/SkillIcons/React';
import TsIcon from '@/Design/SkillIcons/Ts';
import UnityIcon from '@/Design/SkillIcons/Unity';
import { Service, SkillGroup, Technology } from './types';

/**
 * The full skill set, grouped — the single source of truth, mirrored from the
 * CV. The hero tags and the icon grid below are curated highlights drawn from
 * this list, so nothing in one contradicts the other.
 */
export const skillGroups: SkillGroup[] = [
  {
    label: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'SQL', 'C#', 'PHP', 'Python', 'Java', 'C++']
  },
  {
    label: 'Frontend',
    skills: ['React', 'Next.js', 'HTML', 'CSS', 'Responsive Design', 'Material-UI']
  },
  {
    label: 'Backend & APIs',
    skills: [
      'Node.js',
      'NestJS',
      'GraphQL',
      'Postgraphile',
      'REST',
      'Microservices',
      'Webhooks',
      'OAuth'
    ]
  },
  {
    label: 'Databases',
    skills: ['PostgreSQL', 'MySQL', 'Data modelling']
  },
  {
    label: 'DevOps & Infra',
    skills: [
      'Docker',
      'Git',
      'GitHub',
      'GitLab',
      'CI/CD',
      'DigitalOcean',
      'Signed-URL delivery',
      'KMS encryption'
    ]
  },
  {
    label: 'Specialised',
    skills: ['Unity', 'VR/AR', 'BLE/HTTP', 'IoT integration', 'Blender', '3D graphics']
  }
];

/** Core technologies shown in the skills grid. */
export const technologies: Technology[] = [
  { icon: ReactIcon, name: 'React', colour: IconColours.react },
  { icon: TsIcon, name: 'TypeScript', colour: IconColours.ts },
  { icon: JsIcon, name: 'JavaScript', colour: IconColours.js },
  { icon: UnityIcon, name: 'Unity', colour: IconColours.unity },
  { icon: HtmlIcon, name: 'HTML', colour: IconColours.html },
  { icon: CssIcon, name: 'CSS', colour: IconColours.css },
  { icon: NodeIcon, name: 'Node.js', colour: IconColours.node },
  { icon: GqlIcon, name: 'GraphQL', colour: IconColours.gql },
  { icon: CodeIcon, name: 'VR/AR', colour: Colours.brandSecondary },
  { icon: BlenderIcon, name: 'Blender', colour: IconColours.blender }
];

/** Capability cards shown alongside the skills grid. */
export const services: Service[] = [
  {
    icon: CodeIcon,
    title: 'Full-Stack Development',
    text: 'End-to-end web apps with React, TypeScript, Node.js and GraphQL APIs, backed by PostgreSQL/MySQL and deployed to the cloud.'
  },
  {
    icon: GameIcon,
    title: 'VR/AR Development',
    text: 'Immersive apps in Unity and C#, including camera/IoT integration over BLE/HTTP and 3D modelling in Blender.'
  },
  {
    icon: MonitorIcon,
    title: 'SaaS Solutions',
    text: 'Subscription platforms with real-time data, third-party integrations (OAuth, webhooks) and secure media delivery.'
  },
  {
    icon: UserIcon,
    title: 'System Modernisation',
    text: 'Upgrading and tuning existing systems: PostgreSQL query optimisation, 4K+ display scaling and feature work in inherited codebases.'
  }
];
