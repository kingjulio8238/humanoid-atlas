import type { CompetitionEvent, Discipline, DisciplineCategory } from '../types';

export type CompetitionCategoryId =
  | 'race'
  | 'fight'
  | 'sports'
  | 'tools'
  | 'hackathon';

export const COMPETITION_CATEGORIES: { id: CompetitionCategoryId; label: string }[] = [
  { id: 'race', label: 'Race / Locomotion' },
  { id: 'fight', label: 'Fight / Combat' },
  { id: 'sports', label: 'Sports / Soccer' },
  { id: 'tools', label: 'Tools & Real-World Tasks' },
  { id: 'hackathon', label: 'Hackathon / Open Challenge' },
];

export const COMPETITION_CATEGORY_LABEL: Record<CompetitionCategoryId, string> = {
  race: 'Race / Locomotion',
  fight: 'Fight / Combat',
  sports: 'Sports / Soccer',
  tools: 'Tools & Real-World Tasks',
  hackathon: 'Hackathon / Open Challenge',
};

export interface CompetitionCopy {
  title: string;
  originalTitle?: string;
  summary: string;
  subDiscipline: string;
  categories: CompetitionCategoryId[];
}

const HACKATHON_IDS = new Set([
  'agibot-world-challenge-2026',
  'eth-hack-2026',
  'humanoid-hack-tokyo-2-2026',
  'kitakyushu-physical-ai-hackathon-2026',
]);

const COPY: Record<string, CompetitionCopy> = {
  'agibot-world-challenge-2026': {
    title: 'AGIBOT World Challenge 2026',
    summary: 'ICRA reasoning-to-action challenge with a real-robot final in Vienna.',
    subDiscipline: 'Open challenge',
    categories: ['hackathon', 'tools'],
  },
  'beijing-humanoid-half-marathon-2025': {
    title: 'Beijing Humanoid Robot Half Marathon 2025',
    originalTitle: '2025北京亦庄人形机器人半程马拉松',
    summary: 'First human-and-robot half marathon, raced through Beijing E-Town.',
    subDiscipline: 'Half marathon',
    categories: ['race'],
  },
  'beijing-humanoid-half-marathon-2026': {
    title: 'Beijing Humanoid Robot Half Marathon 2026',
    originalTitle: '2026北京亦庄半程马拉松暨人形机器人半程马拉松',
    summary: 'Second Beijing humanoid half marathon, with autonomous and remote robots ranked together.',
    subDiscipline: 'Half marathon',
    categories: ['race'],
  },
  'cmg-mecha-fighting-2025': {
    title: 'CMG Mecha Fighting Arena 2025',
    originalTitle: '机甲格斗擂台赛',
    summary: 'Televised Unitree G1 knockout billed as the first humanoid robot fighting contest.',
    subDiscipline: 'Robot combat',
    categories: ['fight'],
  },
  'eth-hack-2026': {
    title: 'ETH Robotics Club HACK 2026',
    summary: '48-hour humanoid hackathon in Zurich, closing with a G1 boxing exhibition.',
    subDiscipline: 'Hackathon',
    categories: ['hackathon'],
  },
  'fira-hurocup-2025': {
    title: 'FIRA HuroCup 2025',
    summary: 'Autonomous humanoid decathlon covering mobility, manipulation, and hybrid events.',
    subDiscipline: 'Humanoid decathlon',
    categories: ['race', 'tools'],
  },
  'fira-hurocup-2026': {
    title: 'FIRA HuroCup 2026',
    summary: 'HuroCup decathlon in Markham, with adult, kid, and junior all-round titles.',
    subDiscipline: 'Humanoid decathlon',
    categories: ['race', 'tools'],
  },
  'humanoid-hack-tokyo-2-2026': {
    title: 'Humanoid Hack Tokyo 2',
    summary: 'Tokyo hackathon final with shared Unitree G1 EDU robots and a disaster-rescue prize.',
    subDiscipline: 'Hackathon',
    categories: ['hackathon'],
  },
  'irc-2026-mart-humanoid': {
    title: 'International Robot Contest 2026: Mart Humanoid',
    originalTitle: '국제로봇콘테스트',
    summary: 'Humanoid store challenge covering delivery, shelving, and checkout in Daegu.',
    subDiscipline: 'Retail tasks',
    categories: ['tools'],
  },
  'kitakyushu-physical-ai-hackathon-2026': {
    title: 'Kitakyushu Physical AI Hackathon 2026',
    originalTitle: '北九州フィジカルAIハッカソン2026',
    summary: 'Six teams demo Unitree G1 tasks, including assembly changeover.',
    subDiscipline: 'Hackathon',
    categories: ['hackathon'],
  },
  'rek-0-2025': {
    title: 'REK 0',
    summary: 'Opening night of the San Francisco piloted humanoid fighting league.',
    subDiscipline: 'Piloted combat',
    categories: ['fight'],
  },
  'rek-1-2026': {
    title: 'REK 1',
    summary: 'Second REK card with modified, remotely piloted Unitree G1 fighters.',
    subDiscipline: 'Piloted combat',
    categories: ['fight'],
  },
  'rek-2-2026': {
    title: 'REK 2',
    summary: 'REK final won by a piloted EngineAI T800 in San Francisco.',
    subDiscipline: 'Piloted combat',
    categories: ['fight'],
  },
  'rek-2-1-2026': {
    title: 'REK 2.1',
    summary: 'Four-robot, three-bout REK card at REK Arena in San Francisco.',
    subDiscipline: 'Piloted combat',
    categories: ['fight'],
  },
  'rek-america-2025': {
    title: 'REK America 2025',
    summary: 'Four-city US tour of the piloted humanoid fighting league.',
    subDiscipline: 'Piloted combat',
    categories: ['fight'],
  },
  'rek-deathmatch-2026': {
    title: 'REK Deathmatch 2026',
    summary: 'REK deathmatch night at the San Francisco arena.',
    subDiscipline: 'Piloted combat',
    categories: ['fight'],
  },
  'rek-human-vs-robot-2026': {
    title: 'REK Human vs Robot 2026',
    summary: 'Exhibition card pairing a human fighter against a piloted humanoid.',
    subDiscipline: 'Exhibition combat',
    categories: ['fight'],
  },
  'rek-tokyo-2026': {
    title: 'REK Tokyo 2026',
    summary: 'Tokyo edition of the piloted humanoid fighting league.',
    subDiscipline: 'Piloted combat',
    categories: ['fight'],
  },
  'robo-one-43-2024': {
    title: '43rd ROBO-ONE',
    originalTitle: '第43回ROBO-ONE',
    summary: 'Japan’s long-running bipedal robot fighting contest, held in Yokohama.',
    subDiscipline: 'Biped combat',
    categories: ['fight'],
  },
  'robo-one-44-2025': {
    title: '44th ROBO-ONE',
    originalTitle: '第44回ROBO-ONE',
    summary: '2025 ROBO-ONE bipedal fighting tournament in Yokohama.',
    subDiscipline: 'Biped combat',
    categories: ['fight'],
  },
  'robo-one-45-2026': {
    title: '45th ROBO-ONE',
    originalTitle: '第45回ROBO-ONE',
    summary: '2026 ROBO-ONE bipedal fighting tournament in Yokohama.',
    subDiscipline: 'Biped combat',
    categories: ['fight'],
  },
  'robocup-german-open-2025': {
    title: 'RoboCup German Open 2025',
    summary: 'Humanoid and standard-platform soccer titles at the German Open in Nuremberg.',
    subDiscipline: 'Humanoid soccer',
    categories: ['sports'],
  },
  'robocup-german-open-2026': {
    title: 'RoboCup German Open 2026',
    summary: 'First German Open of the merged Humanoid Soccer League, in Cologne.',
    subDiscipline: 'Humanoid soccer',
    categories: ['sports'],
  },
  'robocup-hsl-2026': {
    title: 'RoboCup 2026 Humanoid Soccer League',
    summary: 'First Humanoid Soccer League world championship, with small, middle, and large divisions.',
    subDiscipline: 'Humanoid soccer',
    categories: ['sports'],
  },
  'robocup-humanoid-2024': {
    title: 'RoboCup 2024 Humanoid League',
    summary: 'KidSize and AdultSize humanoid soccer plus technical challenges in Eindhoven.',
    subDiscipline: 'Humanoid soccer',
    categories: ['sports'],
  },
  'robocup-humanoid-2025': {
    title: 'RoboCup 2025 Humanoid League',
    summary: 'Humanoid League soccer in Salvador, including the KidSize title won on a Booster K1.',
    subDiscipline: 'Humanoid soccer',
    categories: ['sports'],
  },
  'robocup-spl-2024': {
    title: 'RoboCup 2024 Standard Platform League',
    summary: 'Autonomous soccer on identical NAO humanoids, with Champions Cup and Challenge Shield.',
    subDiscipline: 'NAO soccer',
    categories: ['sports'],
  },
  'robocup-spl-2025': {
    title: 'RoboCup 2025 Standard Platform League',
    summary: 'Last Standard Platform League before the 2026 merger into humanoid soccer.',
    subDiscipline: 'NAO soccer',
    categories: ['sports'],
  },
  'roboleague-2025': {
    title: 'RoBoLeague Football Final 2025',
    originalTitle: '机超',
    summary: 'China’s first 3v3 AI humanoid football final and a World Humanoid Robot Games test event.',
    subDiscipline: '3v3 soccer',
    categories: ['sports'],
  },
  'ufb-1-automata-2025': {
    title: 'UFB 1: Automata',
    summary: 'Opening night of Ultimate Fighting Bots, with piloted Booster T1 and Unitree G1 robots.',
    subDiscipline: 'Piloted combat',
    categories: ['fight'],
  },
  'ufb-season-1-actuate-2026': {
    title: 'Ultimate Bots Season 1: Actuate',
    summary: 'UFB season final with company teams piloting humanoids in San Francisco.',
    subDiscipline: 'Piloted combat',
    categories: ['fight'],
  },
  'whrg-2025': {
    title: '1st World Humanoid Robot Games',
    originalTitle: '首届世界人形机器人运动会',
    summary: 'Beijing’s first World Humanoid Robot Games, spanning athletics, soccer, combat, and scenario tasks.',
    subDiscipline: 'Multi-event games',
    categories: ['race', 'fight', 'sports', 'tools'],
  },
  'whrg-2026': {
    title: '2nd World Humanoid Robot Games',
    originalTitle: '第二届世界人形机器人运动会',
    summary: 'Second World Humanoid Robot Games in Beijing, covering athletics, soccer, combat, and real-world tasks.',
    subDiscipline: 'Multi-event games',
    categories: ['race', 'fight', 'sports', 'tools'],
  },
  'ufb-season-2-ieee-humanoids-2026': {
    title: 'Ultimate Bots Season 2: IEEE Humanoids',
    summary: 'UFB Season 2 stop in Santa Clara. The event is complete, and no winner has been published.',
    subDiscipline: 'Piloted combat',
    categories: ['fight'],
  },
  'maanshan-real-world-skills-2026': {
    title: '2026 Humanoid Real-World Skills Challenge',
    summary: 'Ma’anshan challenge with more than 100 teams across 13 real-world humanoid disciplines.',
    subDiscipline: 'Real-world tasks',
    categories: ['tools'],
  },
  'rcap-changsha-invitational-2026': {
    title: 'RoboCup Asia-Pacific Changsha Invitational 2026',
    summary: 'Changsha invitational covering humanoid football plus industrial and household tasks.',
    subDiscipline: 'Humanoid soccer',
    categories: ['sports', 'tools'],
  },
  'arc-robot-fight-night-2026': {
    title: 'ARC Robot Fight Night 2026',
    summary: 'New York fight night where combat athletes piloted humanoids with full-body motion capture.',
    subDiscipline: 'Piloted combat',
    categories: ['fight'],
  },
  'ufb-season-2-ces-2027': {
    title: 'Ultimate Bots Season 2: CES Las Vegas 2027',
    summary: 'Invite-only UFB Season 2 stop in Las Vegas, scheduled for January 2027.',
    subDiscipline: 'Piloted combat',
    categories: ['fight'],
  },
  'arc-ninjatrader-cup-final-2027': {
    title: 'ARC NinjaTrader Cup Final 2027',
    summary: 'New York final weekend for the ARC NinjaTrader Cup, with semi-finals and the final in January.',
    subDiscipline: 'Piloted combat',
    categories: ['fight'],
  },
  'ufb-season-2-big-game-2027': {
    title: 'Ultimate Bots Season 2: Big Game Weekend',
    summary: 'UFB Season 2 stop in Los Angeles in February 2027. Tickets are not yet on sale.',
    subDiscipline: 'Piloted combat',
    categories: ['fight'],
  },
  'ufb-season-2-gtc-2027': {
    title: 'Ultimate Bots Season 2: Nvidia GTC',
    summary: 'UFB Season 2 stop in San Jose in March 2027. Tickets are not yet on sale.',
    subDiscipline: 'Piloted combat',
    categories: ['fight'],
  },
  'beijing-humanoid-half-marathon-2027': {
    title: 'Beijing Humanoid Robot Half Marathon 2027',
    originalTitle: '北京亦庄半程马拉松暨人形机器人半程马拉松',
    summary: '2027 Beijing humanoid half marathon, with registration open and new height and no-swap rules.',
    subDiscipline: 'Half marathon',
    categories: ['race'],
  },
  'robocup-2027': {
    title: 'RoboCup 2027',
    summary: 'RoboCup world championship in Nuremberg, including the humanoid soccer leagues.',
    subDiscipline: 'Humanoid soccer',
    categories: ['sports'],
  },
};

function categoriesFromDisciplines(event: CompetitionEvent): CompetitionCategoryId[] {
  if (HACKATHON_IDS.has(event.id)) return ['hackathon'];
  const found = new Set<CompetitionCategoryId>();
  for (const discipline of event.disciplines) {
    found.add(categoryForDiscipline(event, discipline));
  }
  return COMPETITION_CATEGORIES.map((item) => item.id).filter((id) => found.has(id));
}

export function categoryForDiscipline(event: CompetitionEvent, discipline: Discipline): CompetitionCategoryId {
  if (HACKATHON_IDS.has(event.id)) return 'hackathon';
  const map: Record<DisciplineCategory, CompetitionCategoryId> = {
    track: 'race',
    field: 'race',
    combat: 'fight',
    football: 'sports',
    performance: 'sports',
    scenario: HACKATHON_IDS.has(event.id) ? 'hackathon' : 'tools',
    other: event.seriesId.startsWith('fira')
      ? 'race'
      : event.seriesId.startsWith('robo-one')
        ? 'fight'
        : event.seriesId.startsWith('robocup')
          ? 'sports'
          : 'tools',
  };
  if (discipline.category === 'field' && event.seriesId.startsWith('fira') && /manipulation/i.test(discipline.name)) {
    return 'tools';
  }
  return map[discipline.category];
}

export function competitionCopy(event: CompetitionEvent): CompetitionCopy {
  const curated = COPY[event.id];
  if (curated) return curated;
  return {
    title: event.name,
    summary: `${event.seriesName} in ${event.location.city}.`,
    subDiscipline: event.seriesName,
    categories: categoriesFromDisciplines(event),
  };
}

export function eventCategories(event: CompetitionEvent): CompetitionCategoryId[] {
  return competitionCopy(event).categories;
}
