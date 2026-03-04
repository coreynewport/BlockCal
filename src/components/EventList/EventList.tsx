import { useCalendar } from '../../context/CalendarContext';
import { getWeekDays, getTwoWeekDays, getMonthWeeks, parseDate, formatHour } from '../../utils/dateUtils';
import type { CalendarEntry } from '../../types';
import styles from './EventList.module.css';

function getVisibleDays(currentDate: Date, viewMode: string): string[] {
  if (viewMode === 'week') return getWeekDays(currentDate);
  if (viewMode === 'twoWeek') return getTwoWeekDays(currentDate);
  const weeks = getMonthWeeks(currentDate.getFullYear(), currentDate.getMonth());
  return weeks.flat();
}

function getEntriesStartingOnDay(entries: CalendarEntry[], day: string): CalendarEntry[] {
  return entries
    .filter((e) => e.startDate === day)
    .sort((a, b) => a.startHour - b.startHour);
}

function formatDayHeading(dateStr: string): string {
  const date = parseDate(dateStr);
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${dayNames[date.getDay()]}, ${monthNames[date.getMonth()]} ${date.getDate()}`;
}

function formatShortDate(dateStr: string): string {
  const date = parseDate(dateStr);
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${monthNames[date.getMonth()]} ${date.getDate()}`;
}

export function EventList() {
  const { entries, currentDate, viewMode, openModalForEdit } = useCalendar();
  const days = getVisibleDays(currentDate, viewMode);

  const daysWithEntries = days
    .map((day) => ({ day, entries: getEntriesStartingOnDay(entries, day) }))
    .filter((group) => group.entries.length > 0);

  if (daysWithEntries.length === 0) {
    return <div className={styles.container}><p className={styles.empty}>No events in this view.</p></div>;
  }

  return (
    <div className={styles.container}>
      {daysWithEntries.map(({ day, entries: dayEntries }) => (
        <div key={day} className={styles.dayGroup}>
          <h3 className={styles.dayHeading}>{formatDayHeading(day)}</h3>
          <ul className={styles.list}>
            {dayEntries.map((entry) => (
              <li
                key={`${entry.id}-${day}`}
                className={styles.item}
                onClick={() => openModalForEdit(entry)}
              >
                <span className={styles.dot} style={{ backgroundColor: entry.color }} />
                <span className={styles.time}>{formatHour(entry.startHour)}</span>
                <span className={styles.title}>{entry.title}</span>
                <span className={styles.endTime}>
                  {entry.endDate !== entry.startDate
                    ? `${formatShortDate(entry.endDate)} ${formatHour(entry.endHour)}`
                    : formatHour(entry.endHour)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
