import { useCalendar } from '../../context/CalendarContext';
import { getWeekDays } from '../../utils/dateUtils';
import { DayCell } from '../DayCell/DayCell';
import styles from './WeekView.module.css';

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function WeekView() {
  const { currentDate } = useCalendar();
  const days = getWeekDays(currentDate);

  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        {DAY_LABELS.map(label => (
          <div key={label} className={styles.dayLabel}>{label}</div>
        ))}
      </div>
      <div className={styles.grid}>
        {days.map(date => (
          <DayCell key={date} date={date} />
        ))}
      </div>
    </div>
  );
}
