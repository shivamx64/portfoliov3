export const site = {
  name: 'Shivam Jha',
  shortName: 'Shivam',
  role: 'Software engineer & creative developer',
  title: 'Shivam Jha — Software engineer & creative developer',
  description:
    'Shivam Jha is a software engineer and creative developer designing and building thoughtful digital experiences, interfaces, and products.',
  url: 'https://shivam-jha.dev',
  email: 'heyshivamjha.dev@gmail.com',
  location: 'Bengaluru, India',
  timezone: 'IST · UTC+5:30',
  availability: 'Available for select projects',
  availabilityShort: 'Available',
  github: 'https://github.com/shivamx64',
  linkedin: 'https://www.linkedin.com/in/shivamkj1/',
  x: 'https://x.com/shivamx64',
  resume: '/resume/shivam-jha-resume.pdf',
  ogImage: '/og/og-default.png',
} as const;

export const socialLinks = [
  { label: 'GitHub', href: site.github, handle: '@shivamx64', external: true },
  { label: 'LinkedIn', href: site.linkedin, handle: 'in/shivamkj1', external: true },
  { label: 'X / Twitter', href: site.x, handle: '@shivamx64', external: true },
  { label: 'Email', href: `mailto:${site.email}`, handle: site.email },
] as const;

export const interests = [
  'Software engineering',
  'Backend & distributed systems',
  'Cloud-native technologies',
  'Interface design',
  'Creative coding',
  'AI-powered products',
  'Open source',
] as const;

export const principles = [
  {
    index: '01',
    title: 'Start with the shape',
    description:
      'Understand the problem, the constraints, and the path a person will take before choosing a stack or drawing a screen.',
  },
  {
    index: '02',
    title: 'Make it legible',
    description:
      'Interfaces, systems, and code should be understandable under pressure. Clarity is part of the engineering, not decoration.',
  },
  {
    index: '03',
    title: 'Sweat the last mile',
    description:
      'The difference between a demo and a product is in the edge cases, the loading states, the deployment, and the details nobody asks for.',
  },
] as const;

export const toolbox = [
  {
    label: 'Languages',
    items: ['Go', 'Python', 'TypeScript', 'C++', 'SQL', 'Bash'],
  },
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'Astro', 'Tailwind CSS', 'Motion', 'Three.js'],
  },
  {
    label: 'Backend & data',
    items: ['PostgreSQL', 'Redis', 'Kafka', 'gRPC', 'REST', 'Gin'],
  },
  {
    label: 'Cloud & delivery',
    items: ['Docker', 'Kubernetes', 'Terraform', 'AWS', 'GitHub Actions', 'Helm'],
  },
  {
    label: 'Security & observability',
    items: ['Trivy', 'Semgrep', 'Cosign', 'Prometheus', 'Grafana', 'OpenTelemetry'],
  },
  {
    label: 'Open source',
    items: ['Kyverno', 'Project Contour', 'Meshery', 'CNCF'],
  },
] as const;
