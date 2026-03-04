import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { CalendarEntry, ViewMode } from '../types';
import { calendarReducer, type CalendarState } from './calendarReducer';
import { fetchEntries, createEntry, updateEntryApi, deleteEntryApi } from '../utils/api';

interface CalendarContextValue {
  entries: CalendarEntry[];
  viewMode: ViewMode;
  currentDate: Date;
  modalOpen: boolean;
  editingEntry: CalendarEntry | null;
  modalDate: string | null;
  addEntry: (entry: Omit<CalendarEntry, 'id'>) => void;
  updateEntry: (entry: CalendarEntry) => void;
  deleteEntry: (id: string) => void;
  setViewMode: (mode: ViewMode) => void;
  navigatePrev: () => void;
  navigateNext: () => void;
  goToToday: () => void;
  openModalForNew: (date?: string) => void;
  openModalForEdit: (entry: CalendarEntry) => void;
  closeModal: () => void;
}

const CalendarContext = createContext<CalendarContextValue | null>(null);

const initialState: CalendarState = {
  entries: [],
  viewMode: 'week',
  currentDate: new Date(),
  modalOpen: false,
  editingEntry: null,
  modalDate: null,
};

export function CalendarProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(calendarReducer, initialState);

  useEffect(() => {
    fetchEntries().then((entries) => {
      dispatch({ type: 'SET_ENTRIES', entries });
    });
  }, []);

  const value: CalendarContextValue = {
    entries: state.entries,
    viewMode: state.viewMode,
    currentDate: state.currentDate,
    modalOpen: state.modalOpen,
    editingEntry: state.editingEntry,
    modalDate: state.modalDate,
    addEntry: (entry) => {
      createEntry(entry).then((created) => {
        dispatch({ type: 'ADD_ENTRY', entry: created });
      });
    },
    updateEntry: (entry) => {
      updateEntryApi(entry).then((updated) => {
        dispatch({ type: 'UPDATE_ENTRY', entry: updated });
      });
    },
    deleteEntry: (id) => {
      deleteEntryApi(id).then(() => {
        dispatch({ type: 'DELETE_ENTRY', id });
      });
    },
    setViewMode: (mode) => {
      dispatch({ type: 'SET_VIEW_MODE', mode });
    },
    navigatePrev: () => dispatch({ type: 'NAVIGATE_PREV' }),
    navigateNext: () => dispatch({ type: 'NAVIGATE_NEXT' }),
    goToToday: () => dispatch({ type: 'GO_TO_TODAY' }),
    openModalForNew: (date?) => {
      dispatch({ type: 'OPEN_MODAL', date });
    },
    openModalForEdit: (entry) => {
      dispatch({ type: 'OPEN_MODAL', entry });
    },
    closeModal: () => dispatch({ type: 'CLOSE_MODAL' }),
  };

  return (
    <CalendarContext.Provider value={value}>
      {children}
    </CalendarContext.Provider>
  );
}

export function useCalendar(): CalendarContextValue {
  const ctx = useContext(CalendarContext);
  if (!ctx) throw new Error('useCalendar must be used within CalendarProvider');
  return ctx;
}
