import { createEvents, EventAttributes } from "ics";
import { CalendarEvent } from "@/types";

export function generateICS(events: CalendarEvent[]): Promise<string> {
  return new Promise((resolve, reject) => {
    const icsEvents: EventAttributes[] = events.map((event) => {
      const start = new Date(event.start);
      const end = new Date(event.end);

      const icsEvent: EventAttributes = {
        title: event.title,
        start: [
          start.getFullYear(),
          start.getMonth() + 1,
          start.getDate(),
          start.getHours(),
          start.getMinutes(),
        ],
        end: [
          end.getFullYear(),
          end.getMonth() + 1,
          end.getDate(),
          end.getHours(),
          end.getMinutes(),
        ],
        description: event.description || "",
        location: event.location || "",
        url: event.videoLink,
        status: "CONFIRMED" as const,
        busyStatus: "BUSY" as const,
        uid: event.id,
      };

      return icsEvent;
    });

    createEvents(icsEvents, (error, value) => {
      if (error) {
        reject(error);
      } else {
        resolve(value);
      }
    });
  });
}

// Format date for display
export function formatEventTime(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

// Calculate duration in minutes
export function getEventDuration(start: string, end: string): number {
  const startDate = new Date(start);
  const endDate = new Date(end);
  return Math.round((endDate.getTime() - startDate.getTime()) / (1000 * 60));
}
