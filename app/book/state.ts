export interface BookingState {
  status: "idle" | "error";
  message?: string;
  errors?: Record<string, string>;
  values?: Record<string, string | boolean>;
}

export const initialBookingState: BookingState = { status: "idle" };
