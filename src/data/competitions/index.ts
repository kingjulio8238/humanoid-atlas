import type { CompetitionEvent, CompetitionResult, Discipline } from '../types';

function asEvent(data: unknown): CompetitionEvent {
  return data as CompetitionEvent;
}

const eventModules = import.meta.glob('./*.json', {
  eager: true,
  import: 'default',
}) as Record<string, CompetitionEvent>;

/** Curated events, newest start date first. Result rows stay in source order. */
export const competitions: CompetitionEvent[] = Object.values(eventModules)
  .map((event) => asEvent(event))
  .sort((a, b) => b.startDate.localeCompare(a.startDate) || a.name.localeCompare(b.name));

export interface CompetitionAppearance {
  event: CompetitionEvent;
  discipline: Discipline;
  result: CompetitionResult;
}

export { competitionCopy, eventCategories, COMPETITION_CATEGORIES, COMPETITION_CATEGORY_LABEL } from './copy';
export type { CompetitionCategoryId, CompetitionCopy } from './copy';

/** Results whose robotId is this Company.id. oemKey is not a match. */
export function competitionRecordForRobot(robotId: string): CompetitionAppearance[] {
  const rows: CompetitionAppearance[] = [];
  for (const event of competitions) {
    const disciplines = new Map(event.disciplines.map((discipline) => [discipline.id, discipline]));
    for (const result of event.results) {
      if (result.robotId !== robotId) continue;
      const discipline = disciplines.get(result.disciplineId);
      if (!discipline) continue;
      rows.push({ event, discipline, result });
    }
  }
  return rows;
}
