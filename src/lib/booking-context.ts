import { createContext } from "react";
import type { DemoBooking } from "../data/types";

export interface BookingContextValue {
  bookings: DemoBooking[];
  ready: boolean;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  save: (booking: DemoBooking) => void;
  cancel: (id: string) => void;
}

export const BookingContext = createContext<BookingContextValue | null>(null);
