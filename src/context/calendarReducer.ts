import type { CalendarEntry, ViewMode } from '../types';

export interface CalendarState {
  entries: CalendarEntry[];
  viewMode: ViewMode;
  currentDate: Date;
  modalOpen: boolean;
  editingEntry: CalendarEntry | null;
  modalDate: string | null;
}

export type CalendarAction =
  | { type: 'SET_ENTRIES'; entries: CalendarEntry[] }
  | { type: 'ADD_ENTRY'; entry: CalendarEntry }
  | { type: 'UPDATE_ENTRY'; entry: CalendarEntry }
  | { type: 'DELETE_ENTRY'; id: string }
  | { type: 'SET_VIEW_MODE'; mode: ViewMode }
  | { type: 'NAVIGATE_PREV' }
  | { type: 'NAVIGATE_NEXT' }
  | { type: 'GO_TO_TODAY' }
  | { type: 'OPEN_MODAL'; entry?: CalendarEntry; date?: string }
  | { type: 'CLOSE_MODAL' };

function shiftDate(date: Date, viewMode: ViewMode, direction: number): Date {
  const d = new Date(date);
  if (viewMode === 'week') {
    d.setDate(d.getDate() + direction * 7);
  } else if (viewMode === 'twoWeek') {
    d.setDate(d.getDate() + direction * 14);
  } else {
    d.setMonth(d.getMonth() + direction);
  }
  return d;
}

export function calendarReducer(state: CalendarState, action: CalendarAction): CalendarState {
  switch (action.type) {
    case 'SET_ENTRIES':
      return { ...state, entries: action.entries };
    case 'ADD_ENTRY':
      return { ...state, entries: [...state.entries, action.entry], modalOpen: false, editingEntry: null, modalDate: null };
    case 'UPDATE_ENTRY':
      return {
        ...state,
        entries: state.entries.map(e => e.id === action.entry.id ? action.entry : e),
        modalOpen: false,
        editingEntry: null,
        modalDate: null,
      };
    case 'DELETE_ENTRY':
      return {
        ...state,
        entries: state.entries.filter(e => e.id !== action.id),
        modalOpen: false,
        editingEntry: null,
        modalDate: null,
      };
    case 'SET_VIEW_MODE':
      return { ...state, viewMode: action.mode };
    case 'NAVIGATE_PREV':
      return { ...state, currentDate: shiftDate(state.currentDate, state.viewMode, -1) };
    case 'NAVIGATE_NEXT':
      return { ...state, currentDate: shiftDate(state.currentDate, state.viewMode, 1) };
    case 'GO_TO_TODAY':
      return { ...state, currentDate: new Date() };
    case 'OPEN_MODAL':
      return {
        ...state,
        modalOpen: true,
        editingEntry: action.entry ?? null,
        modalDate: action.date ?? null,
      };
    case 'CLOSE_MODAL':
      return { ...state, modalOpen: false, editingEntry: null, modalDate: null };
    default:
      return state;
  }
}
