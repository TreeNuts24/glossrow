import { createContext } from "react";
import type { DemoBooking } from "../data/types";

export interface BookingContextValue {
  bookings: DemoBooking[];
  ready: boolean;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  save: (booking: DemoBooking) => void;
  cancel: (id: string) => void;
  /** Bumps when Reschedule is chosen so an already-open wizard reloads that visit. */
  rescheduleToken: number;
  beginReschedule: (id: string) => void;
}

export const BookingContext = createContext<BookingContextValue | null>(null);
