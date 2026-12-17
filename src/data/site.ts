// All site content lives here, so wording changes don't touch layout code.
// Privacy: no phone, address, date of birth, diplomas or Arbeitszeugnisse. Jabil is name-only (NDA).

export const site = {
  name: 'Sébastien Bagdasarianz',
  description: 'Data Science & AI student at FHNW. Dashboards, ML projects and SipSensei, an iPhone hydration app.',
  github: 'https://github.com/NotSchebs',
  linkedin: 'https://www.linkedin.com/in/sebastien-bagdasarianz-905103301/',
};

export type Belt = { color: string; border: string; stripes: number; year: string; title: string; line: string };
export const belts: Belt[] = [
  { color: '#FFFFFF', border: '#D6D3D1', stripes: 0, year: '2020', title: 'Matura', line: 'Matura project: built an Arduino robotic arm from scratch' },
  { color: '#FFFFFF', border: '#D6D3D1', stripes: 2, year: '2021', title: 'Sergeant, Swiss Army', line: 'Scout · team leadership, discipline and decision-making under pressure' },
  { color: '#1D4ED8', border: '#1D4ED8', stripes: 0, year: '2021–24', title: 'ETH Zurich', line: 'Electrical engineering, then computer science. Learned the fundamentals: algorithms, data structures, Java. Then switched to a more applied path.' },
  { color: '#1D4ED8', border: '#1D4ED8', stripes: 4, year: '2024–now', title: 'FHNW · Data Science & AI', line: 'The applied next step: ML, statistics and real industry projects (CKW, Jabil)' },
  { color: '#7E22CE', border: '#7E22CE', stripes: 0, year: '2026', title: 'armasuisse · CYD Campus', line: 'Technology monitoring and dashboards, Cyber-Defence' },
];

// logo: optional file in /public/img/logos/. Without one, the initials badge is shown.
export type Job = { title: string; org: string; dates: string; points: string[]; mark: string; logo?: string };
export const relevant: Job[] = [
  {
    title: 'Technology Monitoring Intern · armasuisse', org: 'Zurich / Lausanne · 80%', dates: '04.2026 – 09.2026', mark: 'ar',
    points: [
      'Technology monitoring on cybersecurity, computing and emerging tech (OpenAlex, patent and Crunchbase data)',
      'Built dashboards in Power BI and Python, incl. a GDELT media-monitoring dashboard',
      'Cybersecurity market analyses for internal clients',
      'IT project assistant on a monitoring platform, HERMES certified',
    ],
  },
];
export const other: Job[] = [
  { title: 'Student Assistant, Reception · FHNW', org: 'Brugg-Windisch · part-time', dates: '08.2026 – today', mark: 'FHNW', logo: '/img/logos/fhnw.svg', points: ['Customer service and front-desk support for students, staff and visitors'] },
  { title: 'Vacation Temp · Coop', org: 'Zurich · full-time', dates: '06.2022 – 10.2022', mark: 'Coop', points: ['Customer service and inventory management'] },
  { title: 'Sergeant · Swiss Armed Forces', org: 'Bière / Hongrin · full-time', dates: '01.2021 – 10.2021', mark: 'CH', points: ['Scout · team leadership, discipline and decision-making under pressure'] },
];
export const education = [
  { title: 'BSc Data Science & AI', org: 'FHNW', dates: 'since 2024' },
  { title: 'Computer Science', org: 'ETH Zürich', dates: '2022 – 2024' },
  { title: 'Electrical Engineering', org: 'ETH Zürich', dates: '2021 – 2022' },
];

export type Project = { kicker: string; title: string; text: string; tags: string[]; href?: string; note?: string; concept?: boolean; img?: { src: string; alt: string } };
export const inTraining: Project[] = [
  { kicker: 'In development', title: 'Reading tracker', text: 'Gamified reading tracker with spoiler-free book recaps, so you can pick a book back up without rereading.', tags: ['nextjs', 'ai'] },
];
// School-GitLab projects (Jabil, CKW, Miami) get no repo links.
export const finished: Project[] = [
  { kicker: 'Industry · FHNW', title: 'Automation project · Jabil', text: 'University industry project in automation.', tags: ['automation'], note: 'Under NDA' },
  { kicker: 'Industry · FHNW', title: 'Smart-meter analytics · CKW', text: 'Clustering and forecasting of household energy data to find consumption patterns.', tags: ['python', 'sklearn'], note: 'Private university project' },
  { kicker: 'Research · FHNW', title: 'Research · University of Miami', text: 'Research collaboration: Python and ML on clinical data to detect cognitive decline.', tags: ['python', 'ml'], note: 'Private university project' },
  { kicker: 'Statistics', title: 'Super League title odds', text: 'Monte Carlo simulation of who wins the Swiss Super League, built on 20 seasons of results.', tags: ['r', 'montecarlo'], href: 'https://github.com/NotSchebs/PrrChallenge', img: { src: '/img/superleague-sim.webp', alt: 'Histogram of simulated future Super League seasons' } },
  { kicker: 'Data story', title: 'Bird migration & climate', text: 'Streamlit dashboard linking bird arrival times with CH2018 climate scenarios.', tags: ['python', 'streamlit'], href: 'https://github.com/NotSchebs/CDK1_Klimadaten_Challenge_FHNW', img: { src: '/img/bird-storks.webp', alt: 'Bar chart: white storks staying in Switzerland over winter, 2017 to 2025' } },
  { kicker: 'Experiment', title: 'GDELT trend tool', text: 'Desktop tool for exploring media trends in GDELT. The API answers about one call in ten, so it stays an experiment.', tags: ['python', 'tkinter'], href: 'https://github.com/NotSchebs/gdelt_implementation', img: { src: '/img/gdelt-volume.webp', alt: 'GDELT trend tool showing media coverage volume over time' } },
];
export const whiteboard: Project[] = [
  { kicker: 'Concept', title: 'Lightweight Baby', text: 'Recovery-aware BJJ training planner: reads your calendar and wearable, tells you when to train or rest.', tags: ['wearables'], concept: true },
  { kicker: 'Concept', title: 'Cooking app', text: "Suggests recipes so you don't eat the same thing every week, and builds the shopping list.", tags: ['ios'], concept: true },
  { kicker: 'Early idea', title: 'You Shall Not Spend', text: 'Gamified budgeting app where a stern wizard guards your spending. Maybe investments later.', tags: ['ios', 'finance'], concept: true },
];

export const skills = [
  { group: 'Code', items: ['Python', 'R', 'Java', 'Swift', 'SQL', 'HTML/CSS'] },
  { group: 'Data & ML', items: ['pandas', 'scikit-learn', 'Power BI', 'Streamlit'] },
  { group: 'Tools', items: ['Git', 'Docker', 'Xcode', 'Django', 'LaTeX'] },
];
export const softSkills = [
  { group: 'Research & presenting', text: 'Turning research into clear, convincing presentations.' },
  { group: 'Communication', text: 'Four languages, translation, intercultural understanding.' },
  { group: 'Leadership & resilience', text: 'Team lead as a sergeant; disciplined, adaptable, calm under pressure.' },
];
export const certs = ['HERMES 2022 Foundation · TÜV SÜD, 2026', 'Cambridge English C1'];
export const languages = [
  ['German, Swiss German', 'native'],
  ['French', 'native'],
  ['Spanish', 'native'],
  ['English', 'C1 (Cambridge)'],
];
