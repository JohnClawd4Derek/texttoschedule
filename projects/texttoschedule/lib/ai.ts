import { GoogleGenerativeAI } from "@google/generative-ai";
import { CalendarEvent } from "@/types";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

function getExtractionPrompt(text: string, timezone: string, today: string): string {
  return `You are an expert at extracting calendar events from unstructured text.

Given the following text, extract ALL calendar events mentioned. Return a JSON array of events.

Rules:
1. Each event must have: title, start (ISO datetime), end (ISO datetime)
2. Optional fields: location, description, isOnline, videoLink
3. If year is missing, use the current year (${today.split("-")[0]})
4. If time is missing, default to 09:00
5. If duration is missing, default to 1 hour
6. Detect video links (Zoom, Google Meet, Microsoft Teams, Webex) and set isOnline: true
7. Extract location from phrases like "at", "in", "location:", "room", etc.
8. For recurring events, only extract the next occurrence
9. All times should be in the user's timezone: ${timezone}

Today's date: ${today}

Text to parse:
"""
${text}
"""

Return ONLY a valid JSON array. No explanation, no markdown, just the JSON array.
If no events are found, return an empty array: []

Example output format:
[
  {
    "title": "Team Meeting",
    "start": "2026-01-29T14:00:00",
    "end": "2026-01-29T15:00:00",
    "location": "Conference Room A",
    "description": "Weekly sync",
    "isOnline": false
  },
  {
    "title": "Call with Client",
    "start": "2026-01-30T10:00:00",
    "end": "2026-01-30T10:30:00",
    "isOnline": true,
    "videoLink": "https://zoom.us/j/123456789"
  }
]`;
}

export async function extractEvents(
  text: string,
  timezone: string
): Promise<CalendarEvent[]> {
  const today = new Date().toISOString().split("T")[0];

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    
    const result = await model.generateContent(
      getExtractionPrompt(text, timezone, today)
    );

    const response = await result.response;
    const responseText = response.text();

    // Parse the JSON response
    let jsonStr = responseText.trim();
    
    // Remove markdown code blocks if present
    if (jsonStr.startsWith("```")) {
      jsonStr = jsonStr.replace(/```json?\n?/g, "").replace(/```$/g, "").trim();
    }

    const events = JSON.parse(jsonStr);

    // Add unique IDs to each event and ensure defaults
    return events.map((event: Partial<CalendarEvent>, index: number) => ({
      id: `event-${Date.now()}-${index}`,
      title: event.title || "Untitled Event",
      start: event.start || new Date().toISOString(),
      end: event.end || new Date().toISOString(),
      isOnline: event.isOnline ?? false,
      location: event.location,
      description: event.description,
      videoLink: event.videoLink,
    }));
  } catch (error) {
    console.error("Error extracting events:", error);
    throw error;
  }
}
