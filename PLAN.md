# BlockCal Implementation Plan

## Overview
A calendar web app that displays entries as horizontal time bars within a day grid. Users can add/edit/delete entries, toggle between week and month views, with data persisted to localStorage.

**Tech stack**: React + Vite + TypeScript, CSS Modules, no external calendar libraries.

---

## Data Model

```typescript
// src/types.ts
interface CalendarEntry {
  id: string;              // crypto.randomUUID()
  title: string;
  date: string;            // "YYYY-MM-DD"
  startHour: number;       // 0-24 decimal (9.5 = 9:30 AM)
  endHour: number;         // 0-24 decimal, must be > startHour
  color: string;           // hex color from preset palette
}
type ViewMode = 'week' | 'month';
```

---

## Component Architecture

```
App
 +-- CalendarProvider (React Context + useReducer)
      +-- Header            (nav arrows, week/month toggle, today btn, add entry btn)
      +-- CalendarGrid       (renders WeekView or MonthView based on viewMode)
      |    +-- WeekView      (7 DayCells in a row)
      |    +-- MonthView     (4-6 rows of 7 DayCells, compact)
      |         +-- DayCell  (day number, time axis, positioned EntryBars)
      |              +-- EntryBar (colored horizontal bar, absolutely positioned)
      +-- EntryModal         (add/edit/delete form overlay)
```

---

## File Structure

```
src/
  main.tsx, App.tsx, App.module.css, types.ts
  context/
    CalendarContext.tsx      -- Provider, useCalendar hook, localStorage sync
    calendarReducer.ts       -- Pure reducer for state transitions
  components/
    Header/Header.tsx + .module.css
    CalendarGrid/CalendarGrid.tsx + .module.css
    WeekView/WeekView.tsx + .module.css
    MonthView/MonthView.tsx + .module.css
    DayCell/DayCell.tsx + .module.css
    EntryBar/EntryBar.tsx + .module.css
    EntryModal/EntryModal.tsx + .module.css
  utils/
    dateUtils.ts             -- getMonday, getWeekDays, getMonthWeeks, formatDate, etc.
    overlapUtils.ts          -- computePositions (overlap group detection + slot assignment)
    storage.ts               -- loadEntries/saveEntries to localStorage
```

---

## Implementation Steps

### Step 1: Scaffold project
- Run `npm create vite@latest . -- --template react-ts` and `npm install`
- Remove boilerplate (demo counter, assets/react.svg, App.css content)
- Verify `npm run dev` works

### Step 2: Types and utilities
- Create `src/types.ts` with CalendarEntry, ViewMode interfaces
- Create `src/utils/dateUtils.ts` — getMonday, getWeekDays, getMonthWeeks, formatDate, parseDate, getViewLabel, formatHour, toDecimalHour
- Create `src/utils/storage.ts` — loadEntries/saveEntries (localStorage)
- Create `src/utils/overlapUtils.ts` — computePositions algorithm:
  - Sort entries by startHour
  - Build overlap groups (connected components where A.start < B.end && B.start < A.end)
  - Assign slot index within each group; totalSlots = group size

### Step 3: State management (CalendarContext)
- Create `src/context/calendarReducer.ts` — actions: ADD/UPDATE/DELETE_ENTRY, SET_VIEW_MODE, NAVIGATE, OPEN/CLOSE_MODAL
- Create `src/context/CalendarContext.tsx` — CalendarProvider with useReducer, useCalendar hook, useEffect to sync entries to localStorage
- Wrap App in CalendarProvider in main.tsx

### Step 4: Header component
- Navigation arrows (prev/next week or month), Today button
- Week/Month toggle
- "Add Entry" button opens modal
- Display current view label (e.g. "Feb 10 - 16, 2026" or "February 2026")

### Step 5: DayCell + EntryBar components
- **EntryBar**: Absolutely positioned bar. Horizontal: `left = startHour/24 * 100%`, `width = (endHour-startHour)/24 * 100%`. Vertical: `top = slot/totalSlots * 100%`, `height = 1/totalSlots * 100%`. Click opens edit modal.
- **DayCell**: Shows day number, time axis tick marks (0h, 6h, 12h, 18h, 24h). Calls computePositions on its entries. Renders EntryBars. Click on empty area opens add modal for that date. Accepts `compact` prop for month view.

### Step 6: WeekView
- Compute 7 days (Mon-Sun) from currentDate via getWeekDays
- Render day-of-week headers + 7 DayCells in a CSS grid row
- Filter context entries by date for each cell

### Step 7: MonthView
- Compute all week rows via getMonthWeeks
- Render day-of-week headers + rows of 7 compact DayCells
- Dim out-of-month days

### Step 8: CalendarGrid + wiring
- Conditionally render WeekView or MonthView based on viewMode
- Add Header + CalendarGrid to App.tsx
- Calendar should now render and navigate (without entries)

### Step 9: EntryModal (CRUD)
- Form: title (text), date (date input), start/end time (hour+minute selects or time inputs), color (preset palette picker)
- Add mode (editingEntry is null) vs Edit mode (pre-filled form, shows Delete button)
- Validation: title non-empty, endHour > startHour
- Save calls addEntry or updateEntry; Delete calls deleteEntry; Cancel/overlay click calls closeModal

### Step 10: Polish
- Highlight today's DayCell
- Hover states on EntryBar
- Modal open/close transitions
- Color contrast (white text with text-shadow on colored bars)
- Month view compact: only show noon tick mark, smaller text, title on hover

---

## Key Technical Details

- **EntryBar positioning** is 100% CSS with inline styles computed from time and slot values
- **Overlap algorithm** groups overlapping entries into connected components; each entry gets `1/N` vertical space where N = group size
- **localStorage** synced via useEffect watching the entries array
- **No timezone issues**: dates stored as plain "YYYY-MM-DD" strings

---

## Verification

1. `npm run dev` — app runs without errors
2. `npm run build` — production build succeeds with no TypeScript errors
3. Manual testing:
   - Toggle between week and month views
   - Navigate forward/back, click Today
   - Add an entry via the modal, verify it appears as a bar in the correct day/time position
   - Edit an entry, verify changes persist
   - Delete an entry, verify it disappears
   - Add two overlapping entries to the same day, verify each takes 50% vertical space
   - Refresh the page, verify entries persist from localStorage
   - Month view: verify out-of-month days are dimmed, compact layout works
