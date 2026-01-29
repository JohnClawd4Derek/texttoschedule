import { NextRequest, NextResponse } from "next/server";
import { generateICS } from "@/lib/calendar";
import { CalendarEvent } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { events } = body as { events: CalendarEvent[] };

    // Validate input
    if (!events || !Array.isArray(events) || events.length === 0) {
      return NextResponse.json(
        { error: "Events array is required" },
        { status: 400 }
      );
    }

    // Validate each event has required fields
    for (const event of events) {
      if (!event.title || !event.start || !event.end) {
        return NextResponse.json(
          { error: "Each event must have title, start, and end" },
          { status: 400 }
        );
      }
    }

    // Generate ICS content
    const icsContent = await generateICS(events);

    // Return as downloadable file
    return new NextResponse(icsContent, {
      status: 200,
      headers: {
        "Content-Type": "text/calendar; charset=utf-8",
        "Content-Disposition": `attachment; filename="events.ics"`,
      },
    });
  } catch (error) {
    console.error("ICS generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate ICS file" },
      { status: 500 }
    );
  }
}
