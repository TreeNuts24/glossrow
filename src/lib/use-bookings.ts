import { useContext } from "react";
import { BookingContext, type BookingContextValue } from "./booking-context";

export function useBookings(): BookingContextValue {
  const value = useContext(BookingContext);
  if (!value) throw new Error("useBookings must be used within BookingProvider");
  return value;
}
