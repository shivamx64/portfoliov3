import type { Service } from '../types';

export const services: Service[] = [
  {
    index: '01',
    title: 'Design',
    subtitle: 'Interfaces with a point of view',
    description:
      'I design digital products that feel considered before they feel clever. Clear hierarchy, deliberate typography, and interaction that earns its place.',
    capabilities: [
      'UI/UX design',
      'Landing pages',
      'Design systems',
      'Responsive interfaces',
      'Prototyping',
    ],
  },
  {
    index: '02',
    title: 'Development',
    subtitle: 'Frontends that hold up',
    description:
      'From a first sketch to a production build: fast, accessible interfaces with the engineering underneath them thought through, not bolted on later.',
    capabilities: [
      'Frontend development',
      'Full-stack applications',
      'API integration',
      'Interactive web experiences',
      'Performance & accessibility',
    ],
  },
  {
    index: '03',
    title: 'Engineering',
    subtitle: 'Systems behind the screen',
    description:
      'The backend, infrastructure, and delivery paths that let a product grow. I like the parts that are invisible when they work and obvious when they do not.',
    capabilities: [
      'Backend systems',
      'Cloud infrastructure',
      'Docker & Kubernetes',
      'CI/CD',
      'System architecture',
    ],
  },
];
