import type { CalendarEntry, DaySlice } from '../types';
import { convertDateTime, getLocalTimezone } from './timezoneUtils';

export interface PositionedSlice {
  slice: DaySlice;
  slot: number;
  totalSlots: number;
}

/** Convert an entry's start/end to the display timezone */
function toDisplayTimezone(entry: CalendarEntry, displayTz: string) {
  const start = convertDateTime(entry.startDate, entry.startHour, entry.startTimezone, displayTz);
  const end = convertDateTime(entry.endDate, entry.endHour, entry.endTimezone, displayTz);
  return { startDate: start.date, startHour: start.hour, endDate: end.date, endHour: end.hour };
}

/** Get the clipped day slices for all entries that overlap a given day (converted to display timezone) */
export function getSlicesForDay(entries: CalendarEntry[], day: string, displayTz?: string): DaySlice[] {
  const tz = displayTz ?? getLocalTimezone();

  return entries
    .map(entry => ({ entry, ...toDisplayTimezone(entry, tz) }))
    .filter(e => e.startDate <= day && e.endDate >= day)
    .map(({ entry, startDate, startHour, endDate, endHour }) => ({
      entry,
      startHour: startDate === day ? startHour : 0,
      endHour: endDate === day ? endHour : 24,
    }))
    .filter(s => s.endHour > s.startHour);
}

function overlaps(a: DaySlice, b: DaySlice): boolean {
  return a.startHour < b.endHour && b.startHour < a.endHour;
}

export function computePositions(slices: DaySlice[]): PositionedSlice[] {
  if (slices.length === 0) return [];

  const sorted = [...slices].sort((a, b) => a.startHour - b.startHour || a.endHour - b.endHour);

  // Build overlap groups as connected components
  const groups: DaySlice[][] = [];
  const assigned = new Set<string>();

  for (const slice of sorted) {
    if (assigned.has(slice.entry.id)) continue;

    const group: DaySlice[] = [slice];
    assigned.add(slice.entry.id);

    let changed = true;
    while (changed) {
      changed = false;
      for (const other of sorted) {
        if (assigned.has(other.entry.id)) continue;
        if (group.some(g => overlaps(g, other))) {
          group.push(other);
          assigned.add(other.entry.id);
          changed = true;
        }
      }
    }

    groups.push(group);
  }

  return groups.flatMap(group => {
    group.sort((a, b) => a.startHour - b.startHour || a.endHour - b.endHour);
    const totalSlots = group.length;
    return group.map((slice, slot) => ({ slice, slot, totalSlots }));
  });
}
