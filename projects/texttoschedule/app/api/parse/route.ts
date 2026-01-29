import { NextRequest, NextResponse } from "next/server";
import { extractEvents } from "@/lib/ai";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text, timezone = "America/Los_Angeles" } = body;

    // Validate input
    if (!text || typeof text !== "string") {
      return NextResponse.json(
        { error: "Text is required" },
        { status: 400 }
      );
    }

    // Check text length (roughly 2000 tokens ~ 8000 characters)
    if (text.length > 10000) {
      return NextResponse.json(
        { error: "Text is too long. Please limit to ~8000 characters." },
        { status: 400 }
      );
    }

    // Extract events using AI
    const events = await extractEvents(text, timezone);

    return NextResponse.json({ events });
  } catch (error) {
    console.error("Parse error:", error);
    
    // Handle specific errors
    if (error instanceof Error) {
      if (error.message.includes("rate limit")) {
        return NextResponse.json(
          { error: "Rate limit exceeded. Please try again in a moment." },
          { status: 429 }
        );
      }
      if (error.message.includes("JSON")) {
        return NextResponse.json(
          { error: "Failed to parse events. The AI had trouble understanding the text." },
          { status: 422 }
        );
      }
    }

    return NextResponse.json(
      { error: "Failed to parse text. Please try again." },
      { status: 500 }
    );
  }
}
