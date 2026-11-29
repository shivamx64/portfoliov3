import type { Experiment } from '../types';

export const experiments: Experiment[] = [
  {
    slug: 'field',
    index: '01',
    title: 'Field',
    subtitle: 'A grid that notices you',
    description:
      'A canvas study in proximity, distortion, and restraint. Points move away from the cursor, then settle back into the system.',
    year: '2026',
    tags: ['Canvas', 'Pointer', 'Grid'],
    preview: 'field',
    live: true,
  },
  {
    slug: 'kinetic',
    index: '02',
    title: 'Kinetic',
    subtitle: 'Typography with a pulse',
    description:
      'Two typographic layers drifting in opposite directions. A small test of how far a word can move before it stops being a word.',
    year: '2026',
    tags: ['Motion', 'Type', 'Interaction'],
    preview: 'kinetic',
    live: true,
  },
  {
    slug: 'orbit',
    index: '03',
    title: 'Orbit',
    subtitle: 'A system in rotation',
    description:
      'An orbital diagram built from circles, ticks, and a single moving point. A quiet animation study about rhythm and scale.',
    year: '2026',
    tags: ['SVG', 'CSS', 'Motion'],
    preview: 'orbit',
    live: true,
  },
  {
    slug: 'modules',
    index: '04',
    title: 'Modules',
    subtitle: 'Compose with the grid',
    description:
      'A modular playground where a sixteen-square grid becomes a composition tool. Hover, shift, and watch the balance change.',
    year: '2026',
    tags: ['Grid', 'CSS', 'Play'],
    preview: 'modules',
    live: true,
  },
];

export function getExperiment(slug: string): Experiment | undefined {
  return experiments.find((experiment) => experiment.slug === slug);
}
