import { useCalendar } from '../../context/CalendarContext';
import { WeekView } from '../WeekView/WeekView';
import { TwoWeekView } from '../TwoWeekView/TwoWeekView';
import { MonthView } from '../MonthView/MonthView';
import { EventList } from '../EventList/EventList';
import styles from './CalendarGrid.module.css';

export function CalendarGrid() {
  const { viewMode } = useCalendar();

  return (
    <div className={styles.container}>
      {viewMode === 'week' && <WeekView />}
      {viewMode === 'twoWeek' && <TwoWeekView />}
      {viewMode === 'month' && <MonthView />}
      <EventList />
    </div>
  );
}
