import { Fragment, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { companies, competitions } from '../data';
import type { CompetitionAppearance, CompetitionEvent, CompetitionMedal, CompetitionResult, SourceRef } from '../data';
import {
  COMPETITION_CATEGORIES,
  COMPETITION_CATEGORY_LABEL,
  categoryForDiscipline,
  competitionCopy,
  type CompetitionCategoryId,
} from '../data/competitions/copy';
import { formatDateRange, formatResultMark } from '../data/competitions/format';
import {
  atlasRobot,
  disciplineWinner,
  englishDisciplineName,
  extraSources,
  featuredDiscipline,
  featuredWinner,
  isUpcomingEvent,
  matchesCategory,
  noteParagraphs,
  officialSite,
  podiumFor,
  teamLabel,
  verifiedRobotImage,
  winnerLabel,
} from '../data/competitions/present';
import Flag from './Flag';
import ScrollNav from './ScrollNav';

const MEDAL_LABEL: Record<CompetitionMedal, string> = {
  gold: 'Gold',
  silver: 'Silver',
  bronze: 'Bronze',
};

const AUTONOMY_LABEL = {
  autonomous: 'Autonomous',
  remote: 'Remote',
  mixed: 'Mixed',
  unknown: 'Unknown',
} as const;

function SourceLinks({ sources }: { sources: SourceRef[] }) {
  if (sources.length === 0) return null;
  return (
    <span className="comp-sources">
      {sources.map((source, index) => (
        <a key={`${source.url}-${index}`} href={source.url} target="_blank" rel="noopener noreferrer">
          {source.label}
        </a>
      ))}
    </span>
  );
}

function RobotName({ result }: { result: CompetitionResult }) {
  const linked = result.robotId
    ? companies.find((company) => company.id === result.robotId && company.type === 'oem')
    : undefined;
  if (linked && result.robotId) {
    return <Link to={`/oems?company=${result.robotId}`}>{result.robotName}</Link>;
  }
  return (
    <span title={result.unlistedRobot ? 'Not in the atlas' : undefined}>
      {result.robotName}
    </span>
  );
}

function initials(name: string): string {
  const parts = name.replace(/[^\p{L}\p{N}\s]/gu, ' ').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '—';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
}

function RobotThumb({
  result,
  size = 'card',
}: {
  result: CompetitionResult | null;
  size?: 'card' | 'podium' | 'hero';
}) {
  const src = verifiedRobotImage(result);
  const [failed, setFailed] = useState(false);
  const label = result ? winnerLabel(result) : 'Winner';
  if (src && !failed) {
    return (
      <img
        className={`comp-thumb comp-thumb--${size}`}
        src={src}
        alt=""
        onError={() => setFailed(true)}
      />
    );
  }
  return (
    <div className={`comp-thumb comp-thumb--${size} comp-thumb--fallback`} aria-hidden="true">
      <span>{initials(label)}</span>
    </div>
  );
}

function WinnerStrip({ event }: { event: CompetitionEvent }) {
  const upcoming = isUpcomingEvent(event);
  const winner = upcoming ? null : featuredWinner(event);
  const company = atlasRobot(winner?.robotId);
  return (
    <div className="comp-winner">
      {upcoming ? (
        <div className="comp-thumb comp-thumb--card comp-thumb--fallback" aria-hidden="true">
          <span>UP</span>
        </div>
      ) : (
        <RobotThumb result={winner} size="card" />
      )}
      <div className="comp-winner__meta">
        <span className="comp-winner__kicker">{upcoming ? 'Upcoming' : 'Winner'}</span>
        <span className="comp-winner__robot">
          {upcoming ? 'Results after the event' : winner ? winnerLabel(winner) : 'Winner not published'}
        </span>
        <span className="comp-winner__team">
          {upcoming ? 'Scheduled' : company?.name || teamLabel(winner) || 'Team not listed'}
        </span>
      </div>
    </div>
  );
}

function isMatchup(rows: CompetitionResult[]): boolean {
  return rows.length > 0 && rows.length <= 3 && rows.every((row) => !row.medal);
}

function ResultsTable({
  rows,
}: {
  rows: {
    key: string;
    result: CompetitionResult;
    event?: CompetitionEvent;
    disciplineName?: string;
    onOpenEvent?: (eventId: string) => void;
  }[];
}) {
  const showEvent = rows.some((row) => row.event);
  const showDiscipline = rows.some((row) => row.disciplineName);
  const columnCount = 7 + (showEvent ? 1 : 0) + (showDiscipline ? 1 : 0);
  return (
    <div className="cap-matrix cap-matrix--standards cap-matrix--results">
      <table className="cap-matrix__table">
        <thead>
          <tr>
            {showEvent && <th className="cap-matrix__tool-header">Event</th>}
            {showDiscipline && <th className="cap-matrix__cap-header"><span>Discipline</span></th>}
            <th className={showEvent ? 'cap-matrix__cap-header' : 'cap-matrix__tool-header'}>
              {showEvent ? <span>Rank</span> : 'Rank'}
            </th>
            <th className="cap-matrix__cap-header"><span>Medal</span></th>
            <th className="cap-matrix__cap-header"><span>Mark</span></th>
            <th className="cap-matrix__cap-header cap-matrix__person-header"><span>Robot</span></th>
            <th className="cap-matrix__cap-header cap-matrix__person-header"><span>Team</span></th>
            <th className="cap-matrix__cap-header"><span>Autonomy</span></th>
            <th className="cap-matrix__cap-header"><span>Sources</span></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const { result } = row;
            const notes = noteParagraphs(result.notes || '');
            return (
              <Fragment key={row.key}>
                <tr className="cap-matrix__row">
                  {showEvent && row.event && (
                    <td className="cap-matrix__tool-name" data-label="Event">
                      {row.onOpenEvent ? (
                        <a
                          href={`/competitions/${row.event.id}`}
                          onClick={(event) => {
                            event.preventDefault();
                            row.onOpenEvent?.(row.event!.id);
                          }}
                        >
                          {competitionCopy(row.event).title}
                        </a>
                      ) : (
                        <Link to={`/competitions/${row.event.id}`}>{competitionCopy(row.event).title}</Link>
                      )}
                    </td>
                  )}
                  {showDiscipline && (
                    <td className="cap-matrix__cell" data-label="Discipline"><span className="cap-matrix__text">{row.disciplineName}</span></td>
                  )}
                  <td className={showEvent ? 'cap-matrix__cell' : 'cap-matrix__tool-name'} data-label="Rank">
                    <span className="cap-matrix__text">{result.rank == null ? '—' : result.rank}</span>
                  </td>
                  <td className="cap-matrix__cell" data-label="Medal">
                    <span className="cap-matrix__text">{result.medal ? MEDAL_LABEL[result.medal] : '—'}</span>
                  </td>
                  <td className="cap-matrix__cell" data-label="Mark">
                    <span className="cap-matrix__text">{formatResultMark(result)}</span>
                  </td>
                  <td className="cap-matrix__cell cap-matrix__person" data-label="Robot">
                    <span className="cap-matrix__person-name"><RobotName result={result} /></span>
                  </td>
                  <td className="cap-matrix__cell cap-matrix__person" data-label="Team">
                    <span className="cap-matrix__person-name">{result.teamName || '—'}</span>
                  </td>
                  <td className="cap-matrix__cell" data-label="Autonomy">
                    <span className="cap-matrix__text">{result.autonomy ? AUTONOMY_LABEL[result.autonomy] : '—'}</span>
                  </td>
                  <td className="cap-matrix__cell" data-label="Sources">
                    <SourceLinks sources={result.sources} />
                  </td>
                </tr>
                {notes.length > 0 && (
                  <tr className="cap-matrix__note-row">
                    <td colSpan={columnCount}>
                      {notes.map((line, index) => (
                        <span key={index} className="cap-matrix__note">{line}</span>
                      ))}
                    </td>
                  </tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Matchup({ rows }: { rows: CompetitionResult[] }) {
  const ordered = [...rows].sort((a, b) => (a.rank ?? 99) - (b.rank ?? 99) || a.id.localeCompare(b.id));
  return (
    <div className="comp-matchup">
      {ordered.map((row) => (
        <article key={row.id} className="comp-matchup__side">
          <RobotThumb result={row} size="podium" />
          <div>
            <p className="comp-matchup__place">{row.rank === 1 ? 'Winner' : row.rank === 2 ? 'Runner-up' : 'Result'}</p>
            <p className="comp-matchup__name"><RobotName result={row} /></p>
            {row.teamName && row.teamName !== row.robotName && (
              <p className="comp-matchup__team">{row.teamName}</p>
            )}
            {row.displayMark && <p className="comp-matchup__mark">{row.displayMark}</p>}
            {noteParagraphs(row.notes || '').map((line, index) => (
              <p key={index} className="comp-note">{line}</p>
            ))}
            <SourceLinks sources={row.sources} />
          </div>
        </article>
      ))}
    </div>
  );
}

function Podium({ event, disciplineId }: { event: CompetitionEvent; disciplineId: string }) {
  const upcoming = isUpcomingEvent(event);
  const podium = podiumFor(event, disciplineId);
  const winner = disciplineWinner(event, disciplineId);
  const rows = podium.length > 0 ? podium : winner ? [winner] : [];
  if (upcoming) {
    return (
      <section className="comp-podium">
        <h2 className="comp-section-title">Upcoming</h2>
        <p className="comp-note">This event has not finished. Results will appear here after they are published.</p>
      </section>
    );
  }
  if (rows.length === 0) {
    return (
      <section className="comp-podium">
        <h2 className="comp-section-title">Winner spotlight</h2>
        <p className="comp-note">Winner not published.</p>
      </section>
    );
  }
  return (
    <section className="comp-podium">
      <h2 className="comp-section-title">Winner spotlight</h2>
      <div className={`comp-podium__grid comp-podium__grid--${Math.min(rows.length, 3)}`}>
        {rows.map((row) => {
          const company = atlasRobot(row.robotId);
          return (
            <article key={row.id} className={`comp-podium__card${row.rank === 1 ? ' comp-podium__card--gold' : ''}`}>
              <RobotThumb result={row} size="hero" />
              <p className="comp-podium__place">
                {row.medal ? MEDAL_LABEL[row.medal] : row.rank === 1 ? 'Winner' : `Place ${row.rank}`}
              </p>
              <h3 className="comp-podium__robot"><RobotName result={row} /></h3>
              <p className="comp-podium__team">{company?.name || teamLabel(row) || 'Team not listed'}</p>
              <p className="comp-podium__mark">{formatResultMark(row)}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function EventDetail({ event, disciplineId }: { event: CompetitionEvent; disciplineId: string | null }) {
  const copy = competitionCopy(event);
  const [params, setParams] = useSearchParams();
  const categories = copy.categories;
  const requested = params.get('category');
  const category: CompetitionCategoryId | 'all' = requested && categories.includes(requested as CompetitionCategoryId)
    ? requested as CompetitionCategoryId
    : 'all';
  const visible = event.disciplines.filter((discipline) => category === 'all' || categoryForDiscipline(event, discipline) === category);
  const featured = featuredDiscipline(event);
  const requestedTrack = params.get('track');
  const activeTrack = visible.some((discipline) => discipline.id === requestedTrack)
    ? requestedTrack!
    : visible.some((discipline) => discipline.id === disciplineId)
      ? disciplineId!
      : visible[0]?.id ?? featured.id;
  const place = [event.location.venue, event.location.city, event.location.country].filter(Boolean).join(' · ');
  const official = officialSite(event);
  const sources = extraSources(event);
  const noteLines = noteParagraphs(event.notes || '');
  const activeDiscipline = visible.find((discipline) => discipline.id === activeTrack) ?? visible[0];

  useEffect(() => {
    const targetId = disciplineId ?? (requestedTrack || null);
    if (!targetId) return;
    document.getElementById(`discipline-${targetId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [disciplineId, requestedTrack, event.id]);

  function selectCategory(next: CompetitionCategoryId | 'all') {
    const nextParams = new URLSearchParams(params);
    if (next === 'all') nextParams.delete('category');
    else nextParams.set('category', next);
    nextParams.delete('track');
    setParams(nextParams);
  }

  function selectTrack(next: string) {
    const nextParams = new URLSearchParams(params);
    nextParams.set('track', next);
    setParams(nextParams);
  }

  return (
    <div className="comp-page">
      <nav className="component-nav">
        <Link className="component-btn component-btn--back" to="/competitions">‹ Competitions</Link>
      </nav>
      <header className="comp-hero">
        <div className="comp-hero__badges">
          {copy.categories.map((id) => (
            <span key={id} className="comp-badge">{COMPETITION_CATEGORY_LABEL[id]}</span>
          ))}
          <span className="comp-badge comp-badge--sub">{copy.subDiscipline}</span>
          {isUpcomingEvent(event) && <span className="comp-badge comp-badge--upcoming">Upcoming</span>}
        </div>
        <h1 className="comp-hero__title">{copy.title}</h1>
        {copy.originalTitle && copy.originalTitle !== copy.title && (
          <p className="comp-hero__original">{copy.originalTitle}</p>
        )}
        <p className="comp-hero__summary">{copy.summary}</p>
        <p className="comp-hero__meta">
          {formatDateRange(event.startDate, event.endDate)}
          {' · '}
          {place} <Flag code={event.location.country} />
          {' · '}
          {event.disciplines.length} {event.disciplines.length === 1 ? 'track' : 'tracks'}
          {' · '}
          {event.results.length} {event.results.length === 1 ? 'result' : 'results'}
        </p>
        {official && (
          <p className="comp-hero__official">
            <a href={official.url} target="_blank" rel="noopener noreferrer">{official.label}</a>
          </p>
        )}
      </header>

      <Podium event={event} disciplineId={featured.id} />

      {categories.length > 1 && (
        <ScrollNav label="Category" wrap>
          <button type="button" className={`component-btn ${category === 'all' ? 'component-btn--active' : ''}`} onClick={() => selectCategory('all')}>All</button>
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={`component-btn ${category === item ? 'component-btn--active' : ''}`}
              onClick={() => selectCategory(item)}
            >
              {COMPETITION_CATEGORY_LABEL[item]}
            </button>
          ))}
        </ScrollNav>
      )}

      {visible.length > 8 && (
        <nav className="comp-jump" aria-label="Jump to track">
          <span className="comp-jump__label">Jump to track</span>
          {visible.map((discipline) => (
            <a
              key={discipline.id}
              href={`#discipline-${discipline.id}`}
              className={`comp-jump__link${activeTrack === discipline.id ? ' comp-jump__link--active' : ''}`}
              onClick={(click) => {
                click.preventDefault();
                selectTrack(discipline.id);
                document.getElementById(`discipline-${discipline.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              {englishDisciplineName(discipline.name)}
            </a>
          ))}
        </nav>
      )}

      {visible.length > 1 && visible.length <= 8 && (
        <div className="comp-tabs" role="tablist" aria-label="Result tracks">
          {visible.map((discipline) => (
            <button
              key={discipline.id}
              type="button"
              role="tab"
              aria-selected={activeTrack === discipline.id}
              className={`comp-tab${activeTrack === discipline.id ? ' comp-tab--active' : ''}`}
              onClick={() => selectTrack(discipline.id)}
            >
              {englishDisciplineName(discipline.name)}
            </button>
          ))}
        </div>
      )}

      {visible.length <= 8 && activeDiscipline && (
        <DisciplineResults
          event={event}
          discipline={activeDiscipline}
          focused={disciplineId === activeDiscipline.id}
        />
      )}

      {visible.length > 8 && (
        <div className="comp-accordion">
          {visible.map((discipline) => (
            <details
              key={discipline.id}
              id={`discipline-${discipline.id}`}
              className="comp-accordion__item"
              open={activeTrack === discipline.id}
            >
              <summary onClick={(click) => {
                click.preventDefault();
                selectTrack(discipline.id);
              }}
              >
                {englishDisciplineName(discipline.name)}
              </summary>
              <DisciplineResults event={event} discipline={discipline} focused={disciplineId === discipline.id} hideTitle />
            </details>
          ))}
        </div>
      )}

      {(noteLines.length > 0 || sources.length > 0) && (
        <section className="comp-notes">
          {noteLines.length > 0 && (
            <details>
              <summary>Event notes</summary>
              {noteLines.map((line, index) => (
                <p key={index} className="comp-note">{line}</p>
              ))}
              {event.officialDisciplineCount != null && event.officialDisciplineCount !== event.disciplines.length && (
                <p className="comp-note">
                  This dataset includes {event.disciplines.length} of {event.officialDisciplineCount} official disciplines.
                </p>
              )}
            </details>
          )}
          {sources.length > 0 && (
            <div className="comp-notes__sources">
              <h2 className="comp-section-title">Sources</h2>
              <SourceLinks sources={sources} />
            </div>
          )}
        </section>
      )}
    </div>
  );
}

function DisciplineResults({
  event,
  discipline,
  focused,
  hideTitle = false,
}: {
  event: CompetitionEvent;
  discipline: CompetitionEvent['disciplines'][number];
  focused: boolean;
  hideTitle?: boolean;
}) {
  const rows = event.results.filter((result) => result.disciplineId === discipline.id);
  return (
    <section id={`discipline-${discipline.id}`} className={`comp-track${focused ? ' comp-track--focused' : ''}`}>
      {!hideTitle && (
        <>
          <p className="comp-badge comp-badge--sub">{COMPETITION_CATEGORY_LABEL[categoryForDiscipline(event, discipline)]}</p>
          <h2 className="comp-section-title">{englishDisciplineName(discipline.name)}</h2>
        </>
      )}
      {noteParagraphs(discipline.scoringNotes || '').map((line, index) => (
        <p key={index} className="comp-note">{line}</p>
      ))}
      {rows.length === 0 ? (
        <p className="comp-note">
          {isUpcomingEvent(event) ? 'Results will be added after the event.' : 'No results recorded for this track.'}
        </p>
      ) : isMatchup(rows) ? (
        <Matchup rows={rows} />
      ) : (
        <ResultsTable rows={rows.map((result) => ({ key: result.id, result }))} />
      )}
    </section>
  );
}

function EventList() {
  const [params, setParams] = useSearchParams();
  const years = [...new Set(competitions.map((event) => event.year))].sort((a, b) => b - a);
  const countries = [...new Set(competitions.map((event) => event.location.country))].sort();
  const yearParam = params.get('year') ?? 'all';
  const countryParam = params.get('country') ?? 'all';
  const categoryParam = params.get('category') ?? 'all';
  const year = years.some((value) => String(value) === yearParam) ? Number(yearParam) : 'all';
  const country = countries.includes(countryParam as typeof countries[number]) ? countryParam : 'all';
  const category: CompetitionCategoryId | 'all' = COMPETITION_CATEGORIES.some((item) => item.id === categoryParam)
    ? categoryParam as CompetitionCategoryId
    : 'all';
  const resultCount = competitions.reduce((sum, event) => sum + event.results.length, 0);

  const categoryCounts = new Map<CompetitionCategoryId, number>();
  for (const item of COMPETITION_CATEGORIES) categoryCounts.set(item.id, 0);
  for (const event of competitions) {
    if (year !== 'all' && event.year !== year) continue;
    if (country !== 'all' && event.location.country !== country) continue;
    for (const id of competitionCopy(event).categories) {
      categoryCounts.set(id, (categoryCounts.get(id) ?? 0) + 1);
    }
  }

  function update(key: 'year' | 'country' | 'category', value: string) {
    const next = new URLSearchParams(params);
    if (value === 'all') next.delete(key);
    else next.set(key, value);
    setParams(next);
  }

  const filtered = competitions.filter((event) => {
    if (year !== 'all' && event.year !== year) return false;
    if (country !== 'all' && event.location.country !== country) return false;
    if (!matchesCategory(event, category)) return false;
    return true;
  });

  const filtersActive = year !== 'all' || country !== 'all' || category !== 'all';

  return (
    <div className="comp-page">
      <header className="comp-hero comp-hero--index">
        <p className="comp-badge">Competitions</p>
        <h1 className="comp-hero__title">Humanoid robot competitions</h1>
        <p className="comp-hero__summary">
          Race, combat, soccer, real-world tasks, and open challenges, with sourced results for every recorded event.
        </p>
        <p className="comp-hero__meta">
          {competitions.length} events · {resultCount} results · times in seconds
        </p>
      </header>

      <ScrollNav label="Category" wrap>
        <button type="button" className={`component-btn ${category === 'all' ? 'component-btn--active' : ''}`} onClick={() => update('category', 'all')}>
          All {competitions.filter((event) => (year === 'all' || event.year === year) && (country === 'all' || event.location.country === country)).length}
        </button>
        {COMPETITION_CATEGORIES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`component-btn ${category === item.id ? 'component-btn--active' : ''}`}
            onClick={() => update('category', category === item.id ? 'all' : item.id)}
          >
            {item.label} {categoryCounts.get(item.id) ?? 0}
          </button>
        ))}
      </ScrollNav>
      <ScrollNav label="Year">
        <button type="button" className={`component-btn ${year === 'all' ? 'component-btn--active' : ''}`} onClick={() => update('year', 'all')}>All</button>
        {years.map((value) => (
          <button
            key={value}
            type="button"
            className={`component-btn ${year === value ? 'component-btn--active' : ''}`}
            onClick={() => update('year', year === value ? 'all' : String(value))}
          >
            {value}
          </button>
        ))}
      </ScrollNav>
      <ScrollNav label="Country">
        <button type="button" className={`component-btn ${country === 'all' ? 'component-btn--active' : ''}`} onClick={() => update('country', 'all')}>All</button>
        {countries.map((code) => (
          <button
            key={code}
            type="button"
            className={`component-btn ${country === code ? 'component-btn--active' : ''}`}
            onClick={() => update('country', country === code ? 'all' : code)}
          >
            {code} <Flag code={code} />
          </button>
        ))}
        {filtersActive && (
          <button type="button" className="component-btn" onClick={() => setParams(new URLSearchParams())}>
            Clear
          </button>
        )}
      </ScrollNav>

      {filtered.length === 0 ? (
        <p className="comp-note">No events match these filters.</p>
      ) : (
        <div className="comp-grid">
          {filtered.map((event) => {
            const copy = competitionCopy(event);
            return (
              <Link key={event.id} className="comp-card" to={`/competitions/${event.id}`}>
                <div className="comp-card__badges">
                  {copy.categories.map((id) => (
                    <span key={id} className="comp-badge">{COMPETITION_CATEGORY_LABEL[id]}</span>
                  ))}
                  <span className="comp-badge comp-badge--sub">{copy.subDiscipline}</span>
                  {isUpcomingEvent(event) && <span className="comp-badge comp-badge--upcoming">Upcoming</span>}
                </div>
                <h2 className="comp-card__title">{copy.title}</h2>
                {copy.originalTitle && copy.originalTitle !== copy.title && (
                  <p className="comp-card__original">{copy.originalTitle}</p>
                )}
                <p className="comp-card__summary">{copy.summary}</p>
                <p className="comp-card__meta">
                  {formatDateRange(event.startDate, event.endDate)}
                  {' · '}
                  {event.location.city} <Flag code={event.location.country} />
                </p>
                <WinnerStrip event={event} />
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function Competitions({
  eventId,
  disciplineId,
}: {
  eventId: string | null;
  disciplineId: string | null;
}) {
  if (!eventId) return <EventList />;
  const event = competitions.find((item) => item.id === eventId);
  if (!event) {
    return (
      <div className="comp-page">
        <nav className="component-nav">
          <Link className="component-btn component-btn--back" to="/competitions">‹ Competitions</Link>
        </nav>
        <h1 className="comp-hero__title">Competition not found</h1>
        <p className="comp-note">No event with id “{eventId}”.</p>
      </div>
    );
  }
  return <EventDetail key={`${event.id}:${disciplineId ?? ''}`} event={event} disciplineId={disciplineId} />;
}

export function CompetitionRecord({
  rows,
  onOpenEvent,
}: {
  rows: CompetitionAppearance[];
  onOpenEvent: (eventId: string) => void;
}) {
  if (rows.length === 0) return null;
  return (
    <div className="company-section">
      <h3 className="section-title">Competition record ({rows.length})</h3>
      <ResultsTable
        rows={rows.map((row) => ({
          key: row.result.id,
          result: row.result,
          event: row.event,
          disciplineName: row.discipline.name,
          onOpenEvent,
        }))}
      />
    </div>
  );
}
