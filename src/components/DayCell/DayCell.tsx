import { useCalendar } from '../../context/CalendarContext';
import { getSlicesForDay, computePositions } from '../../utils/overlapUtils';
import { EntryBar } from '../EntryBar/EntryBar';
import { formatDate } from '../../utils/dateUtils';
import styles from './DayCell.module.css';

interface DayCellProps {
  date: string;
  compact?: boolean;
  isCurrentMonth?: boolean;
}

const TICK_HOURS = [0, 6, 12, 18, 24];
const TICK_LABELS = ['0', '6', '12', '18', '24'];
const COMPACT_TICKS = [0, 12, 24];
const COMPACT_LABELS = ['0', '12', '24'];

export function DayCell({ date, compact = false, isCurrentMonth = true }: DayCellProps) {
  const { entries, openModalForNew, openModalForEdit } = useCalendar();
  const slices = getSlicesForDay(entries, date);
  const positioned = computePositions(slices);
  const dayNum = parseInt(date.split('-')[2], 10);
  const isToday = date === formatDate(new Date());
  const ticks = compact ? COMPACT_TICKS : TICK_HOURS;
  const labels = compact ? COMPACT_LABELS : TICK_LABELS;

  return (
    <div
      className={`${styles.cell} ${compact ? styles.compact : ''} ${!isCurrentMonth ? styles.dimmed : ''} ${isToday ? styles.today : ''}`}
      onClick={() => openModalForNew(date)}
    >
      <div className={styles.dayNumber}>{dayNum}</div>
      <div className={styles.timeArea}>
        {ticks.map((h, i) => (
          <div
            key={h}
            className={styles.tick}
            style={{ left: `${(h / 24) * 100}%` }}
          >
            <div className={styles.tickLine} />
            <span className={styles.tickLabel}>{labels[i]}</span>
          </div>
        ))}
        {positioned.map(p => (
          <EntryBar
            key={p.slice.entry.id}
            positioned={p}
            onClick={openModalForEdit}
          />
        ))}
      </div>
    </div>
  );
}
