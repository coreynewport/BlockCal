import type { CalendarEntry } from '../../types';
import type { PositionedSlice } from '../../utils/overlapUtils';
import styles from './EntryBar.module.css';

interface EntryBarProps {
  positioned: PositionedSlice;
  onClick: (entry: CalendarEntry) => void;
}

export function EntryBar({ positioned, onClick }: EntryBarProps) {
  const { slice, slot, totalSlots } = positioned;

  const style: React.CSSProperties = {
    left: `${(slice.startHour / 24) * 100}%`,
    width: `${((slice.endHour - slice.startHour) / 24) * 100}%`,
    top: `${(slot / totalSlots) * 100}%`,
    height: `${(1 / totalSlots) * 100}%`,
    backgroundColor: slice.entry.color,
  };

  return (
    <div
      className={styles.bar}
      style={style}
      title={slice.entry.title}
      onClick={(e) => {
        e.stopPropagation();
        onClick(slice.entry);
      }}
    >
      <span className={styles.title}>{slice.entry.title}</span>
    </div>
  );
}
