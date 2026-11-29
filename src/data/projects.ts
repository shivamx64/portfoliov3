import type { Project } from '../types';

export const projects: Project[] = [
  {
    slug: 'streamix',
    title: 'StreamiX',
    shortTitle: 'StreamiX',
    category: 'Distributed media systems',
    year: '2025 — Present',
    role: 'Design & engineering',
    timeline: '2025 — Present',
    status: 'Active development',
    description:
      'An asynchronous video processing and streaming platform. Uploads move through a queued transcoding pipeline that produces adaptive HLS streams without making people wait.',
    stack: ['Go', 'Redis Streams', 'FFmpeg', 'PostgreSQL', 'HLS', 'Next.js'],
    links: [
      { label: 'GitHub', href: 'https://github.com/shivamx64/streamix', external: true },
      { label: 'Live site', href: 'https://streami-x-lilac.vercel.app/', external: true },
    ],
    visual: 'streamix',
    index: '01',
    featured: true,
  },
  {
    slug: 'secure-delivery',
    title: 'Secure Software Delivery Platform',
    shortTitle: 'Secure Delivery',
    category: 'DevSecOps & cloud infrastructure',
    year: '2025',
    role: 'Design & engineering',
    timeline: '2025',
    status: 'Case study',
    description:
      'A DevSecOps platform for secure software delivery: automated scanning, artifact signing, policy checks, and cloud-native deployment built into one delivery path.',
    stack: ['Python', 'Docker', 'Kubernetes', 'Terraform', 'Trivy', 'Semgrep', 'Cosign'],
    links: [],
    visual: 'secure',
    index: '02',
    featured: true,
  },
  {
    slug: 'open-source',
    title: 'Open Source',
    shortTitle: 'Open Source',
    category: 'CNCF ecosystem',
    year: '2024 — Present',
    role: 'Contributor',
    timeline: '2024 — Present',
    status: 'Ongoing',
    description:
      'Upstream contributions to cloud-native projects, including Kyverno and Project Contour — controller behaviour, policy lifecycle, CRD validation, and test infrastructure.',
    stack: ['Go', 'Kubernetes', 'Kyverno', 'Project Contour', 'CEL', 'client-go'],
    links: [
      { label: 'GitHub', href: 'https://github.com/shivamx64', external: true },
      { label: 'Kyverno', href: 'https://github.com/kyverno/kyverno', external: true },
      { label: 'Contour', href: 'https://github.com/projectcontour/contour', external: true },
    ],
    visual: 'open-source',
    index: '03',
    featured: true,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const current = projects.findIndex((project) => project.slug === slug);
  return projects[(current + 1) % projects.length];
}
