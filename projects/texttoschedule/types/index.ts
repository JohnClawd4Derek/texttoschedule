export interface CalendarEvent {
  id: string;
  title: string;
  start: string; // ISO datetime
  end: string; // ISO datetime
  location?: string;
  description?: string;
  isOnline: boolean;
  videoLink?: string;
  allDay?: boolean;
}

export interface ParseRequest {
  text: string;
  timezone: string;
  defaultDuration?: number; // minutes
}

export interface ParseResponse {
  events: CalendarEvent[];
  error?: string;
}

export interface User {
  id: string;
  email: string;
  freeParsesRemaining: number;
  stripeCustomerId?: string;
  createdAt: string;
}
