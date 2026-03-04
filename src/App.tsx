import { useCalendar } from './context/CalendarContext';
import { Header } from './components/Header/Header';
import { CalendarGrid } from './components/CalendarGrid/CalendarGrid';
import { EntryModal } from './components/EntryModal/EntryModal';
import styles from './App.module.css';

function App() {
  const { modalOpen } = useCalendar();

  return (
    <div className={styles.app}>
      <Header />
      <CalendarGrid />
      {modalOpen && <EntryModal />}
    </div>
  );
}

export default App;
