import { useState, useEffect, useMemo } from 'react';
import { useCalendar } from '../../context/CalendarContext';
import { formatDate } from '../../utils/dateUtils';
import { getLocalTimezone, getAllTimezones, getTimezoneOffset, formatTimezoneName } from '../../utils/timezoneUtils';
import styles from './EntryModal.module.css';

const COLORS = ['#4A90D9', '#50B86C', '#E74C3C', '#F39C12', '#9B59B6', '#1ABC9C', '#E91E90', '#F1C40F'];

function decimalToTime(decimal: number): string {
  const hours = Math.floor(decimal);
  const minutes = Math.round((decimal - hours) * 60);
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

function timeToDecimal(timeStr: string): number {
  const [h, m] = timeStr.split(':').map(Number);
  return h + m / 60;
}

export function EntryModal() {
  const { editingEntry, modalDate, addEntry, updateEntry, deleteEntry, closeModal } = useCalendar();

  const isEditing = editingEntry !== null;
  const today = formatDate(new Date());
  const localTz = useMemo(() => getLocalTimezone(), []);
  const timezones = useMemo(() => getAllTimezones(), []);

  const [title, setTitle] = useState('');
  const [startDate, setStartDate] = useState(today);
  const [startTime, setStartTime] = useState('09:00');
  const [startTimezone, setStartTimezone] = useState(localTz);
  const [endDate, setEndDate] = useState(today);
  const [endTime, setEndTime] = useState('10:00');
  const [endTimezone, setEndTimezone] = useState(localTz);
  const [color, setColor] = useState(COLORS[0]);

  useEffect(() => {
    if (isEditing && editingEntry) {
      setTitle(editingEntry.title);
      setStartDate(editingEntry.startDate);
      setStartTime(decimalToTime(editingEntry.startHour));
      setStartTimezone(editingEntry.startTimezone);
      setEndDate(editingEntry.endDate);
      setEndTime(decimalToTime(editingEntry.endHour));
      setEndTimezone(editingEntry.endTimezone);
      setColor(editingEntry.color);
    } else if (modalDate) {
      setStartDate(modalDate);
      setEndDate(modalDate);
    }
  }, [editingEntry, modalDate, isEditing]);

  const handleSave = () => {
    if (!title.trim()) return;

    const startHour = timeToDecimal(startTime);
    const endHour = timeToDecimal(endTime);

    if (startDate === endDate && startTimezone === endTimezone && endHour <= startHour) return;
    if (endDate < startDate) return;

    if (isEditing && editingEntry) {
      updateEntry({ ...editingEntry, title: title.trim(), startDate, startHour, startTimezone, endDate, endHour, endTimezone, color });
    } else {
      addEntry({ title: title.trim(), startDate, startHour, startTimezone, endDate, endHour, endTimezone, color });
    }
    closeModal();
  };

  const handleDelete = () => {
    if (editingEntry) {
      deleteEntry(editingEntry.id);
    }
  };

  const startHour = timeToDecimal(startTime);
  const endHour = timeToDecimal(endTime);
  const isValid =
    title.trim().length > 0 &&
    endDate >= startDate &&
    (endDate > startDate || startTimezone !== endTimezone || endHour > startHour);

  return (
    <div className={styles.overlay} onClick={closeModal}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <h2 className={styles.heading}>{isEditing ? 'Edit Entry' : 'Add Entry'}</h2>

        <label className={styles.label}>
          Title
          <input
            type="text"
            className={styles.input}
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Event title"
            autoFocus
          />
        </label>

        <div className={styles.timeRow}>
          <label className={styles.label}>
            Start Date
            <input
              type="date"
              className={styles.input}
              value={startDate}
              onChange={e => {
                setStartDate(e.target.value);
                if (e.target.value > endDate) setEndDate(e.target.value);
              }}
            />
          </label>
          <label className={styles.label}>
            Start Time
            <input
              type="time"
              className={styles.input}
              value={startTime}
              onChange={e => setStartTime(e.target.value)}
            />
          </label>
        </div>
        <label className={styles.label}>
          Start Timezone
          <select
            className={styles.input}
            value={startTimezone}
            onChange={e => setStartTimezone(e.target.value)}
          >
            {timezones.map(tz => (
              <option key={tz} value={tz}>
                {formatTimezoneName(tz)} ({getTimezoneOffset(tz)})
              </option>
            ))}
          </select>
        </label>

        <div className={styles.timeRow}>
          <label className={styles.label}>
            End Date
            <input
              type="date"
              className={styles.input}
              value={endDate}
              min={startDate}
              onChange={e => setEndDate(e.target.value)}
            />
          </label>
          <label className={styles.label}>
            End Time
            <input
              type="time"
              className={styles.input}
              value={endTime}
              onChange={e => setEndTime(e.target.value)}
            />
          </label>
        </div>
        <label className={styles.label}>
          End Timezone
          <select
            className={styles.input}
            value={endTimezone}
            onChange={e => setEndTimezone(e.target.value)}
          >
            {timezones.map(tz => (
              <option key={tz} value={tz}>
                {formatTimezoneName(tz)} ({getTimezoneOffset(tz)})
              </option>
            ))}
          </select>
        </label>

        <div className={styles.label}>
          Color
          <div className={styles.colorPicker}>
            {COLORS.map(c => (
              <button
                key={c}
                className={`${styles.colorSwatch} ${c === color ? styles.selectedColor : ''}`}
                style={{ backgroundColor: c }}
                onClick={() => setColor(c)}
                type="button"
              />
            ))}
          </div>
        </div>

        <div className={styles.actions}>
          {isEditing && (
            <button className={styles.deleteBtn} onClick={handleDelete} type="button">
              Delete
            </button>
          )}
          <div className={styles.rightActions}>
            <button className={styles.cancelBtn} onClick={closeModal} type="button">
              Cancel
            </button>
            <button className={styles.saveBtn} onClick={handleSave} disabled={!isValid} type="button">
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
