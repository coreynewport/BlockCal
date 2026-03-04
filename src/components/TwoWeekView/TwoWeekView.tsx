import { useCalendar } from '../../context/CalendarContext';
import { getTwoWeekDays } from '../../utils/dateUtils';
import { DayCell } from '../DayCell/DayCell';
import styles from './TwoWeekView.module.css';

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function TwoWeekView() {
  const { currentDate } = useCalendar();
  const days = getTwoWeekDays(currentDate);
  const week1 = days.slice(0, 7);
  const week2 = days.slice(7, 14);

  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        {DAY_LABELS.map(label => (
          <div key={label} className={styles.dayLabel}>{label}</div>
        ))}
      </div>
      <div className={styles.weeks}>
        <div className={styles.weekRow}>
          {week1.map(date => (
            <DayCell key={date} date={date} />
          ))}
        </div>
        <div className={styles.weekRow}>
          {week2.map(date => (
            <DayCell key={date} date={date} />
          ))}
        </div>
      </div>
    </div>
  );
}
