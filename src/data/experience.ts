import type { Lang } from '../i18n/ui';

type Entry = {
  period: string;
  role: Record<Lang, string>;
  /** Company or school; translated when it is not a proper name. */
  org: string | Record<Lang, string>;
  url?: string;
  text: Record<Lang, string>;
  /** Related project page (slug), if any. */
  project?: string;
  /** Draft entries are not displayed. */
  draft?: boolean;
};

/** Most recent first. Kept in line with the resume (cv.html, cv.en.html). */
export const experience: Entry[] = [
  {
    period: '2026 — today',
    role: { en: 'Freelance developer', fr: 'Développeur indépendant' },
    org: { en: 'Self-employed', fr: 'Auto-entrepreneur' },
    text: {
      en: 'Founder of Ekko (non-profit): a community app to identify and record marine discoveries, supporting learning and ocean conservation. Website development, DevOps: Linux hosting, monitoring, maintenance.',
      fr: 'Fondateur d’Ekko (association) : application communautaire pour identifier et recenser les découvertes marines, au service de l’apprentissage et de la préservation des océans. Développement de sites, DevOps : hébergement Linux, supervision, maintenance.',
    },
    project: 'ekko',
  },
  {
    period: '2021 — 2026',
    role: { en: 'R&D engineer, OTT & cloud DVR', fr: 'Ingénieur R&D, OTT & cloud DVR' },
    org: 'ATEME',
    url: 'https://www.ateme.com/',
    project: 'ateme',
    text: {
      en: 'Development of a video delivery product used by France TV, Canal+, Arte, Netflix… Architecture of a microservices solution and quality oversight. Proxy manager: team workflow and onboarding of newcomers.',
      fr: 'Développement d’un produit de diffusion vidéo utilisé par France TV, Canal+, Arte, Netflix… Architecture d’une solution microservices, encadrement de la qualité. Proxy-manager : workflow d’équipe et encadrement des nouveaux arrivants.',
    },
  },
  {
    period: '2019 — 2020',
    role: {
      en: 'R&D engineer, sensors & integration (work-study)',
      fr: 'Ingénieur R&D, capteurs et intégration (alternance)',
    },
    org: 'IRT b<>com',
    url: 'https://b-com.com/',
    text: {
      en: 'Integration of sensors (depth, thermal) into SolAR, an open-source, real-time augmented reality framework in C++17: acquisition, configuration, reusable modules. On-site calibration and trade-show demonstrations for industrial customers.',
      fr: 'Intégration de capteurs (profondeur, thermique) pour SolAR, un framework open source temps réel de réalité augmentée en C++17 : acquisition, paramétrage, modules réutilisables. Calibration sur sites et démonstrations sur salon devant des clients industriels.',
    },
    project: 'bcom',
  },
  {
    period: '2019',
    role: { en: 'Software engineering intern', fr: 'Stagiaire ingénieur logiciel' },
    org: 'Askelys',
    url: 'http://askelys.com/',
    text: {
      en: '4-month internship in a semantic web startup. Built a Unity WebGL prototype on top of the company’s JavaScript library.',
      fr: 'Stage de 4 mois dans une startup du web sémantique. Développement d’un prototype WebGL sous Unity s’appuyant sur la librairie JavaScript de l’entreprise.',
    },
    project: 'askelys',
  },
  {
    period: '2017 — 2020',
    role: { en: 'Engineering degree, computing & imaging', fr: 'Diplôme d’ingénieur, informatique et imagerie' },
    org: 'ESIR, Université de Rennes',
    url: 'https://esir.univ-rennes.fr/',
    text: {
      en: 'Signal and image processing, computer vision, project and team management.',
      fr: 'Traitement du signal et des images, vision par ordinateur, gestion de projet, management.',
    },
  },
  {
    period: '2016 — 2017',
    role: { en: 'BSc Computer Games Development', fr: 'BSc Computer Games Development' },
    org: 'University of the West of Scotland',
    url: 'https://www.uws.ac.uk/',
    text: {
      en: 'One year in Glasgow on ERASMUS: first and foremost a wonderful human experience, and new skills learned in project management, game design, GUI design, level design and 3D development.',
      fr: 'Un an à Glasgow en ERASMUS : avant tout une fabuleuse expérience humaine, et de nouvelles compétences apprises en gestion de projet, game design, conception d’interfaces, level design et développement 3D.',
    },
  },
  {
    period: '2016',
    role: { en: 'Software developer & electronic testing intern', fr: 'Stagiaire développeur logiciel et test électronique' },
    org: 'Mu-Test',
    url: 'http://www.mu-test.com/',
    text: {
      en: '4-month internship on automated test equipment (ATE): validation procedures for electronic components, measurement and analysis of results. FPGA and embedded systems programming.',
      fr: 'Stage de 4 mois sur des bancs de test automatisés (ATE) : procédures de validation de composants électroniques, mesures et interprétation des résultats. Programmation de FPGA et de systèmes embarqués.',
    },
    project: 'mutest',
  },
  {
    period: '2014 — 2016',
    role: {
      en: 'Technical degree (DUT), electrical engineering & industrial computing',
      fr: 'DUT Génie Électrique et Informatique Industrielle',
    },
    org: 'IUT, Université Jean-Monnet',
    url: 'https://iut.univ-st-etienne.fr/',
    text: {
      en: 'Saint-Étienne: electrical engineering, automation, control systems, energy, microcontrollers, computing. DUT project: a web HMI for battery monitoring.',
      fr: 'Saint-Étienne : électrotechnique, automatisme, régulation, énergie, microcontrôleurs, informatique. Projet de DUT : une IHM web de supervision de batteries.',
    },
    project: 'monitoring',
  },
];
