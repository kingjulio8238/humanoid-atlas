import type { CompetitionResult, ResultStatus } from '../types';

const STATUS_LABEL: Record<ResultStatus, string> = {
  finished: 'Finished',
  dnf: 'DNF',
  dq: 'DQ',
  dns: 'DNS',
  preliminary: 'Preliminary',
  exhibition: 'Exhibition',
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;

/**
 * Format a time stored in seconds.
 * 394.4 → "6:34.40", 88.03 → "1:28.03", 33.71 → "33.71", 9642 → "2:40:42.00".
 */
export function formatSeconds(seconds: number): string {
  const sign = seconds < 0 ? '-' : '';
  const totalCs = Math.round((Math.abs(seconds) + Number.EPSILON) * 100);
  const cs = totalCs % 100;
  let rest = Math.floor(totalCs / 100);
  const secs = rest % 60;
  rest = Math.floor(rest / 60);
  const mins = rest % 60;
  const hours = Math.floor(rest / 60);
  const frac = cs.toString().padStart(2, '0');
  const ss = secs.toString().padStart(2, '0');
  if (hours > 0) {
    return `${sign}${hours}:${mins.toString().padStart(2, '0')}:${ss}.${frac}`;
  }
  if (mins > 0) {
    return `${sign}${mins}:${ss}.${frac}`;
  }
  return `${sign}${secs}.${frac}`;
}

/** Up to two decimal places, without trailing zeros. */
export function formatQuantity(value: number): string {
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  return rounded.toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
}

/** displayMark when the source published one; otherwise a formatted value. */
export function formatResultMark(result: Pick<CompetitionResult, 'displayMark' | 'value' | 'unit' | 'valueKind' | 'status'>): string {
  const published = result.displayMark?.trim();
  if (published) return published;
  if (typeof result.value === 'number' && Number.isFinite(result.value)) {
    if (result.valueKind === 'time' || (!result.valueKind && result.unit === 's')) {
      return formatSeconds(result.value);
    }
    const quantity = formatQuantity(result.value);
    return result.unit ? `${quantity} ${result.unit}` : quantity;
  }
  if (result.status && result.status !== 'finished') return STATUS_LABEL[result.status];
  return '—';
}

export function formatIsoDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  const month = MONTHS[Number(match[2]) - 1];
  if (!month) return iso;
  return `${Number(match[3])} ${month} ${match[1]}`;
}

export function formatDateRange(start: string, end: string): string {
  if (start === end) return formatIsoDate(start);
  const a = /^(\d{4})-(\d{2})-(\d{2})$/.exec(start);
  const b = /^(\d{4})-(\d{2})-(\d{2})$/.exec(end);
  if (!a || !b) return `${start} – ${end}`;
  if (a[1] === b[1] && a[2] === b[2]) {
    const month = MONTHS[Number(a[2]) - 1];
    return `${Number(a[3])}–${Number(b[3])} ${month} ${a[1]}`;
  }
  return `${formatIsoDate(start)} – ${formatIsoDate(end)}`;
}
