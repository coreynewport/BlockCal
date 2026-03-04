import { useCalendar } from '../../context/CalendarContext';
import { getViewLabel } from '../../utils/dateUtils';
import styles from './Header.module.css';

export function Header() {
  const { viewMode, currentDate, setViewMode, navigatePrev, navigateNext, goToToday, openModalForNew } = useCalendar();

  return (
    <header className={styles.header}>
      <div className={styles.nav}>
        <button className={styles.navBtn} onClick={navigatePrev}>&larr;</button>
        <button className={styles.todayBtn} onClick={goToToday}>Today</button>
        <button className={styles.navBtn} onClick={navigateNext}>&rarr;</button>
        <span className={styles.label}>{getViewLabel(currentDate, viewMode)}</span>
      </div>
      <div className={styles.actions}>
        <div className={styles.viewToggle}>
          <button
            className={`${styles.toggleBtn} ${viewMode === 'week' ? styles.active : ''}`}
            onClick={() => setViewMode('week')}
          >
            Week
          </button>
          <button
            className={`${styles.toggleBtn} ${viewMode === 'twoWeek' ? styles.active : ''}`}
            onClick={() => setViewMode('twoWeek')}
          >
            2 Week
          </button>
          <button
            className={`${styles.toggleBtn} ${viewMode === 'month' ? styles.active : ''}`}
            onClick={() => setViewMode('month')}
          >
            Month
          </button>
        </div>
        <button className={styles.addBtn} onClick={() => openModalForNew()}>+ Add Entry</button>
      </div>
    </header>
  );
}
