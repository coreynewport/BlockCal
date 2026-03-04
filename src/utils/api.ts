import type { CalendarEntry } from '../types';

const BASE = '/api/entries';

export async function fetchEntries(): Promise<CalendarEntry[]> {
  const res = await fetch(BASE);
  if (!res.ok) throw new Error('Failed to fetch entries');
  return res.json();
}

export async function createEntry(entry: Omit<CalendarEntry, 'id'>): Promise<CalendarEntry> {
  const res = await fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entry),
  });
  if (!res.ok) throw new Error('Failed to create entry');
  return res.json();
}

export async function updateEntryApi(entry: CalendarEntry): Promise<CalendarEntry> {
  const res = await fetch(`${BASE}/${entry.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entry),
  });
  if (!res.ok) throw new Error('Failed to update entry');
  return res.json();
}

export async function deleteEntryApi(id: string): Promise<void> {
  const res = await fetch(`${BASE}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete entry');
}
