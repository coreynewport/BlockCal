import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from './db.js';

const router = Router();

interface EntryRow {
  id: string;
  title: string;
  start_date: string;
  start_hour: number;
  start_timezone: string;
  end_date: string;
  end_hour: number;
  end_timezone: string;
  color: string;
}

function rowToEntry(row: EntryRow) {
  return {
    id: row.id,
    title: row.title,
    startDate: row.start_date,
    startHour: row.start_hour,
    startTimezone: row.start_timezone,
    endDate: row.end_date,
    endHour: row.end_hour,
    endTimezone: row.end_timezone,
    color: row.color,
  };
}

// GET /api/entries
router.get('/entries', (_req, res) => {
  const rows = db.prepare('SELECT * FROM entries').all() as EntryRow[];
  res.json(rows.map(rowToEntry));
});

// POST /api/entries
router.post('/entries', (req, res) => {
  const { title, startDate, startHour, startTimezone, endDate, endHour, endTimezone, color } = req.body;
  const id = uuidv4();

  db.prepare(`
    INSERT INTO entries (id, title, start_date, start_hour, start_timezone, end_date, end_hour, end_timezone, color)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(id, title, startDate, startHour, startTimezone, endDate, endHour, endTimezone, color);

  res.status(201).json({
    id, title, startDate, startHour, startTimezone, endDate, endHour, endTimezone, color,
  });
});

// PUT /api/entries/:id
router.put('/entries/:id', (req, res) => {
  const { id } = req.params;
  const { title, startDate, startHour, startTimezone, endDate, endHour, endTimezone, color } = req.body;

  const result = db.prepare(`
    UPDATE entries
    SET title = ?, start_date = ?, start_hour = ?, start_timezone = ?, end_date = ?, end_hour = ?, end_timezone = ?, color = ?
    WHERE id = ?
  `).run(title, startDate, startHour, startTimezone, endDate, endHour, endTimezone, color, id);

  if (result.changes === 0) {
    res.status(404).json({ error: 'Entry not found' });
    return;
  }

  res.json({ id, title, startDate, startHour, startTimezone, endDate, endHour, endTimezone, color });
});

// DELETE /api/entries/:id
router.delete('/entries/:id', (req, res) => {
  const { id } = req.params;
  db.prepare('DELETE FROM entries WHERE id = ?').run(id);
  res.status(204).end();
});

export default router;
