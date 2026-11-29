import type { ExperienceEntry } from '../types';

export const experience: ExperienceEntry[] = [
  {
    period: 'Sept 2024 — Nov 2024',
    role: 'LFX Mentee',
    organisation: 'Linux Foundation Mentorship · CNCF Kyverno',
    location: 'Remote · San Jose, USA',
    description:
      'Worked inside Kyverno, a CNCF Kubernetes policy engine, on resource lifecycle management and controller behaviour.',
    highlights: [
      'Implemented DeletionPropagationPolicy support in Kyverno cleanup controllers.',
      'Extended reconciliation workflows to propagate Kubernetes DeleteOptions through cleanup operations.',
      'Added controller-level tests for TTL cleanup and deletion propagation.',
      'Shipped upstream changes through maintainer review in a production CNCF project.',
    ],
    stack: ['Go', 'Kubernetes', 'client-go', 'Controllers'],
    href: 'https://github.com/kyverno/kyverno/pull/11368',
  },
  {
    period: 'Feb 2025 — Jun 2025',
    role: 'DevOps Intern',
    organisation: 'CoreShield Technologies',
    location: 'Hybrid · New Delhi, India',
    description:
      'Worked across CI/CD, cloud infrastructure, and delivery automation — turning manual release steps into repeatable, secure pipelines.',
    highlights: [
      'Built and refined GitHub Actions pipelines covering builds, validation, security scans, and deployment.',
      'Developed reusable Terraform modules for provisioning AWS infrastructure consistently.',
      'Integrated Trivy container scanning and SonarQube quality gates into delivery workflows.',
      'Automated infrastructure tasks with Python and Bash, and debugged Kubernetes workloads.',
    ],
    stack: ['GitHub Actions', 'Terraform', 'AWS', 'Kubernetes', 'Trivy', 'SonarQube'],
  },
  {
    period: '2024 — Present',
    role: 'Open Source Contributor',
    organisation: 'CNCF ecosystem · Kyverno, Project Contour, Meshery',
    location: 'Remote',
    description:
      'Contributing upstream to cloud-native projects across policy, ingress, and platform tooling.',
    highlights: [
      'Kyverno: cleanup controller behaviour, deletion propagation, and lifecycle tests.',
      'Project Contour: CEL validation rules, CRD schema cleanup, and cert-manager test refactoring.',
      'Meshery / Layer5: community contributions across the platform ecosystem.',
    ],
    stack: ['Go', 'Kubernetes', 'CEL', 'Envoy', 'YAML'],
    href: 'https://github.com/shivamx64',
  },
  {
    period: '2023 — 2025',
    role: 'Technical Lead',
    organisation: 'College engineering community',
    location: 'New Delhi, India',
    description:
      'Led technical initiatives and hands-on workshops for a student engineering community.',
    highlights: [
      'Mentored 100+ students through workshops in DevOps, cloud, and full-stack development.',
      'Organised technical sessions and helped newer contributors find their footing in open source.',
    ],
    stack: ['DevOps', 'Cloud', 'Full-stack', 'Community'],
  },
];
