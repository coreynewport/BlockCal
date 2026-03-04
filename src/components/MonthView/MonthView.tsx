import { useCalendar } from '../../context/CalendarContext';
import { getMonthWeeks } from '../../utils/dateUtils';
import { DayCell } from '../DayCell/DayCell';
import styles from './MonthView.module.css';

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function MonthView() {
  const { currentDate } = useCalendar();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const weeks = getMonthWeeks(year, month);

  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        {DAY_LABELS.map(label => (
          <div key={label} className={styles.dayLabel}>{label}</div>
        ))}
      </div>
      <div className={styles.weeks}>
        {weeks.map((week, wi) => (
          <div key={wi} className={styles.weekRow}>
            {week.map(date => {
              const dateMonth = parseInt(date.split('-')[1], 10) - 1;
              return (
                <DayCell
                  key={date}
                  date={date}
                  compact
                  isCurrentMonth={dateMonth === month}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
