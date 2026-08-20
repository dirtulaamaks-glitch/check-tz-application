import { createContext, useCallback, useContext, useMemo, useState } from 'react';

type BookingState = {
  open: boolean;
  format: string;
  openBooking: (format?: string) => void;
  closeBooking: () => void;
  setFormat: (format: string) => void;
};

const BookingContext = createContext<BookingState | null>(null);

export const BOOKING_FORMATS = [
  'Предновогодний вечер',
  'Корпоратив под ключ',
  'По Вашему сценарию',
] as const;

export const BookingProvider = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);
  const [format, setFormat] = useState<string>(BOOKING_FORMATS[0]);

  const openBooking = useCallback((nextFormat?: string) => {
    if (nextFormat) setFormat(nextFormat);
    setOpen(true);
  }, []);

  const closeBooking = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ open, format, openBooking, closeBooking, setFormat }),
    [open, format, openBooking, closeBooking],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
};

export const useBooking = () => {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
};
