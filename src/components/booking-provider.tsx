import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import type { DemoBooking } from "@/data/types";
import { BookingContext, type BookingContextValue } from "@/lib/booking-context";
import { cancelBooking, loadBookings, saveBooking } from "@/lib/storage";

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<DemoBooking[]>([]);
  const [ready, setReady] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setBookings(loadBookings(window.localStorage));
    setReady(true);
  }, []);

  const save = useCallback((booking: DemoBooking) => {
    setBookings(saveBooking(window.localStorage, booking));
  }, []);

  const cancel = useCallback((id: string) => {
    setBookings(cancelBooking(window.localStorage, id));
  }, []);

  const value = useMemo<BookingContextValue>(
    () => ({ bookings, ready, drawerOpen, setDrawerOpen, save, cancel }),
    [bookings, ready, drawerOpen, save, cancel],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}
