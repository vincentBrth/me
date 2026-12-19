import type { Lang } from '../i18n/ui';

/** A tool name reads the same in both languages; anything else is translated. */
type Item = string | Record<Lang, string>;
type Group = { title: Record<Lang, string>; items: Item[] };

/** "Toolbox" of the home page, kept in line with the skills listed in the resume. */
export const skills: Group[] = [
  {
    title: { en: 'Systems & monitoring', fr: 'Systèmes & supervision' },
    items: [
      'Linux',
      { en: 'IP networking', fr: 'Réseaux IP' },
      { en: 'Monitoring / HMI', fr: 'Supervision / IHM' },
      'Grafana',
      'Docker',
      'SQL / PostgreSQL',
      'Cloud',
    ],
  },
  {
    title: { en: 'Expertise', fr: 'Expertise' },
    items: [
      { en: 'Sensors & instrumentation', fr: 'Mesure et instrumentation' },
      { en: 'Troubleshooting', fr: 'Diagnostic et dépannage' },
      { en: 'Energy', fr: 'Énergie' },
      { en: 'Embedded systems', fr: 'Systèmes embarqués' },
      { en: 'Electronics', fr: 'Électronique' },
      { en: 'On-site interventions', fr: 'Interventions sur site' },
      { en: 'Solution architecture', fr: 'Architecture de solution' },
    ],
  },
  {
    title: { en: 'Development', fr: 'Développement' },
    items: ['C/C++17', 'Python', 'Web / TypeScript', 'Qt', 'Go', 'Rust', { en: 'LLM / AI agents', fr: 'LLM / agents IA' }],
  },
  {
    title: { en: 'Imaging, 3D & games', fr: 'Imagerie, 3D & jeux' },
    items: [
      { en: 'Computer vision', fr: 'Vision par ordinateur' },
      'OpenCV',
      { en: 'Augmented reality', fr: 'Réalité augmentée' },
      { en: 'Point clouds / ICP', fr: 'Nuages de points / ICP' },
      'OpenGL',
      'Unity / C#',
    ],
  },
];
