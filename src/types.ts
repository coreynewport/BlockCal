export interface CalendarEntry {
  id: string;
  title: string;
  startDate: string;      // "YYYY-MM-DD"
  startHour: number;      // 0-24 decimal (e.g. 9.5 = 9:30 AM)
  startTimezone: string;  // IANA timezone (e.g. "America/New_York")
  endDate: string;        // "YYYY-MM-DD", >= startDate in source timezone
  endHour: number;        // 0-24 decimal
  endTimezone: string;    // IANA timezone
  color: string;          // hex color
}

export type ViewMode = 'week' | 'twoWeek' | 'month';

/** An entry's time slice clipped to a single day, in display timezone */
export interface DaySlice {
  entry: CalendarEntry;
  startHour: number;  // effective start hour on this day (0 if entry started earlier)
  endHour: number;    // effective end hour on this day (24 if entry continues)
}
