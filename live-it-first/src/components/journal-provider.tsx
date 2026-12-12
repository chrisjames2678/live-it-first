'use client';

import { createContext, useContext, useMemo, useState } from 'react';
import { formats, type FormatId } from '@/lib/config';
import { coverColours } from '@/lib/theme';

interface JournalContextValue {
  colourIndex: number;
  formatId: FormatId;
  setColourIndex: (index: number) => void;
  setFormatId: (formatId: FormatId) => void;
}

const JournalContext = createContext<JournalContextValue | null>(null);

export function JournalProvider({ children }: { children: React.ReactNode }) {
  const [colourIndex, setColourIndex] = useState(0);
  const [formatId, setFormatId] = useState<FormatId>(formats[0].id);

  const value = useMemo(
    () => ({ colourIndex, formatId, setColourIndex, setFormatId }),
    [colourIndex, formatId],
  );

  return <JournalContext.Provider value={value}>{children}</JournalContext.Provider>;
}

export function useJournal() {
  const value = useContext(JournalContext);
  if (!value) {
    throw new Error('useJournal must be used within JournalProvider');
  }
  return value;
}

export function useSelectedColour() {
  const { colourIndex } = useJournal();
  return coverColours[colourIndex] ?? coverColours[0];
}
