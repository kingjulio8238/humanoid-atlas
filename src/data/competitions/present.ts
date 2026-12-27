import { companies } from '../companies';
import type { Company, CompetitionEvent, CompetitionResult, Discipline, SourceRef } from '../types';
import { competitionCopy, type CompetitionCategoryId } from './copy';

const FEATURED_DISCIPLINE_IDS = [
  'half-marathon',
  'adult-allround',
  'overall',
  'hackathon',
  'reasoning-to-action',
  'champions-cup',
  'soccer',
  'kidsize',
  'small',
  'hl-kidsize',
  'football-3v3',
  'football-5v5',
  'main-event',
  'main-card',
  'event-winner',
  'final',
  'tournament',
  'tour',
  'athletics-100m-large',
  'athletics-100m',
];

export function noteParagraphs(text: string): string[] {
  return text.split(/\s*\|\|\s*|\n+/).map((line) => line.trim()).filter(Boolean);
}

export function officialSite(event: CompetitionEvent): SourceRef | null {
  if (event.url) return { label: 'Official site', url: event.url };
  const labeled = event.sources.find((source) => /official/i.test(source.label));
  if (labeled) return { label: 'Official site', url: labeled.url };
  return event.sources[0] ? { label: 'Primary source', url: event.sources[0].url } : null;
}

export function extraSources(event: CompetitionEvent): SourceRef[] {
  const official = officialSite(event);
  const seen = new Set(official ? [normalizeUrl(official.url)] : []);
  const extras: SourceRef[] = [];
  for (const source of event.sources) {
    const key = normalizeUrl(source.url);
    if (seen.has(key)) continue;
    seen.add(key);
    extras.push(source);
  }
  return extras;
}

function normalizeUrl(url: string): string {
  return url.replace(/\/+$/, '').toLowerCase();
}

export function atlasRobot(robotId: string | undefined): Company | undefined {
  if (!robotId) return undefined;
  return companies.find((company) => company.id === robotId && company.type === 'oem');
}

export function verifiedRobotImage(result: CompetitionResult | null | undefined): string | undefined {
  if (!result?.robotId) return undefined;
  return atlasRobot(result.robotId)?.robotImage;
}

function ranked(rows: CompetitionResult[]): CompetitionResult[] {
  return [...rows].sort((a, b) => (a.rank ?? 99) - (b.rank ?? 99) || a.id.localeCompare(b.id));
}

export function featuredDiscipline(event: CompetitionEvent): Discipline {
  for (const id of FEATURED_DISCIPLINE_IDS) {
    const match = event.disciplines.find((discipline) => discipline.id === id);
    if (match) return match;
  }
  return event.disciplines[0];
}

export function disciplineWinner(event: CompetitionEvent, disciplineId: string): CompetitionResult | null {
  const rows = ranked(event.results.filter((result) => result.disciplineId === disciplineId));
  return rows.find((row) => row.rank === 1) ?? rows[0] ?? null;
}

export function featuredWinner(event: CompetitionEvent): CompetitionResult | null {
  if (event.disciplines.length === 0) return null;
  return disciplineWinner(event, featuredDiscipline(event).id);
}

/** True when the event has not finished and no results are recorded yet. */
export function isUpcomingEvent(event: CompetitionEvent, today = new Date().toISOString().slice(0, 10)): boolean {
  if (event.results.length > 0) return false;
  return event.startDate > today || event.endDate >= today;
}

export function podiumFor(event: CompetitionEvent, disciplineId: string): CompetitionResult[] {
  return ranked(event.results.filter((result) => result.disciplineId === disciplineId))
    .filter((row) => row.rank != null && row.rank <= 3)
    .slice(0, 3);
}

export function winnerLabel(result: CompetitionResult | null): string {
  if (!result) return 'Winner not published';
  return result.robotName;
}

export function teamLabel(result: CompetitionResult | null): string {
  if (!result) return '';
  if (result.teamName && result.teamName !== result.robotName) return result.teamName;
  return result.oemName || '';
}

export function englishDisciplineName(name: string): string {
  return name
    .replace(/最優秀賞/g, 'top prize')
    .replace(/\s+/g, ' ')
    .trim();
}

export function matchesCategory(event: CompetitionEvent, category: CompetitionCategoryId | 'all'): boolean {
  if (category === 'all') return true;
  return competitionCopy(event).categories.includes(category);
}
