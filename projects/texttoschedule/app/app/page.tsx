"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Calendar, 
  Sparkles, 
  Download, 
  Loader2, 
  ArrowLeft,
  MapPin,
  Video,
  Clock,
  Check,
  X,
  ChevronDown
} from "lucide-react";
import { CalendarEvent } from "@/types";
import { cn, TIMEZONES, getUserTimezone } from "@/lib/utils";

export default function AppPage() {
  const [text, setText] = useState("");
  const [timezone, setTimezone] = useState("America/Los_Angeles");
  const [loading, setLoading] = useState(false);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selectedEvents, setSelectedEvents] = useState<Set<string>>(new Set());
  const [error, setError] = useState<string | null>(null);
  const [showTimezoneDropdown, setShowTimezoneDropdown] = useState(false);

  // Get user's timezone on mount
  useEffect(() => {
    setTimezone(getUserTimezone());
  }, []);

  // Auto-select all events when they load
  useEffect(() => {
    if (events.length > 0) {
      setSelectedEvents(new Set(events.map(e => e.id)));
    }
  }, [events]);

  const handleParse = async () => {
    if (!text.trim()) {
      setError("Please enter some text to parse");
      return;
    }

    setLoading(true);
    setError(null);
    setEvents([]);

    try {
      const response = await fetch("/api/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, timezone }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to parse text");
      }

      if (data.events.length === 0) {
        setError("No events found in the text. Try adding more details like dates and times.");
      } else {
        setEvents(data.events);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const toggleEvent = (id: string) => {
    const newSelected = new Set(selectedEvents);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedEvents(newSelected);
  };

  const selectAll = () => {
    setSelectedEvents(new Set(events.map(e => e.id)));
  };

  const deselectAll = () => {
    setSelectedEvents(new Set());
  };

  const downloadICS = async () => {
    const selected = events.filter(e => selectedEvents.has(e.id));
    if (selected.length === 0) {
      setError("Please select at least one event");
      return;
    }

    try {
      const response = await fetch("/api/calendar/ics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ events: selected }),
      });

      if (!response.ok) throw new Error("Failed to generate ICS");

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "events.ics";
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError("Failed to download ICS file");
    }
  };

  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const getDuration = (start: string, end: string) => {
    const mins = Math.round((new Date(end).getTime() - new Date(start).getTime()) / 60000);
    if (mins < 60) return `${mins}m`;
    const hrs = Math.floor(mins / 60);
    const remainMins = mins % 60;
    return remainMins > 0 ? `${hrs}h ${remainMins}m` : `${hrs}h`;
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Link>
          <div className="flex items-center gap-2">
            <Calendar className="w-6 h-6 text-blue-500" />
            <span className="font-bold text-xl">TextToSchedule</span>
          </div>
        </div>

        {/* Input Section */}
        <div className="bg-gray-800/50 rounded-2xl border border-gray-700 p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <h1 className="text-xl font-semibold">Paste Your Text</h1>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste any text containing event information...

Example:
- Let's meet tomorrow at 2pm for coffee at Blue Bottle
- Team standup every Monday at 10am via Zoom
- Dinner with Sarah on Friday at 7:30pm at Nobu"
            className="w-full h-48 bg-gray-900/50 rounded-xl p-4 text-gray-100 placeholder-gray-500 border border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none transition-colors"
          />

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            {/* Timezone Selector */}
            <div className="relative flex-1">
              <button
                onClick={() => setShowTimezoneDropdown(!showTimezoneDropdown)}
                className="w-full flex items-center justify-between gap-2 bg-gray-900/50 rounded-lg px-4 py-3 border border-gray-700 hover:border-gray-600 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-sm">
                    {TIMEZONES.find(tz => tz.value === timezone)?.label || timezone}
                  </span>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>
              
              {showTimezoneDropdown && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-gray-800 rounded-lg border border-gray-700 shadow-xl z-10 max-h-64 overflow-y-auto">
                  {TIMEZONES.map((tz) => (
                    <button
                      key={tz.value}
                      onClick={() => {
                        setTimezone(tz.value);
                        setShowTimezoneDropdown(false);
                      }}
                      className={cn(
                        "w-full text-left px-4 py-2 text-sm hover:bg-gray-700 transition-colors",
                        timezone === tz.value && "bg-blue-500/20 text-blue-400"
                      )}
                    >
                      {tz.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Parse Button */}
            <button
              onClick={handleParse}
              disabled={loading || !text.trim()}
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed px-6 py-3 rounded-lg font-semibold transition-colors min-w-[140px]"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Parsing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Parse Text
                </>
              )}
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6 flex items-center gap-3">
            <X className="w-5 h-5 text-red-400 flex-shrink-0" />
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {/* Events List */}
        {events.length > 0 && (
          <div className="bg-gray-800/50 rounded-2xl border border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">
                {events.length} Event{events.length !== 1 && "s"} Found
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={selectAll}
                  className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                >
                  Select All
                </button>
                <span className="text-gray-600">|</span>
                <button
                  onClick={deselectAll}
                  className="text-sm text-gray-400 hover:text-gray-300 transition-colors"
                >
                  Deselect All
                </button>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              {events.map((event, index) => (
                <div
                  key={event.id}
                  onClick={() => toggleEvent(event.id)}
                  className={cn(
                    "p-4 rounded-xl border cursor-pointer transition-all animate-fade-in",
                    selectedEvents.has(event.id)
                      ? "bg-blue-500/10 border-blue-500/30"
                      : "bg-gray-900/30 border-gray-700 hover:border-gray-600"
                  )}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={cn(
                        "w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors",
                        selectedEvents.has(event.id)
                          ? "bg-blue-500 border-blue-500"
                          : "border-gray-600"
                      )}
                    >
                      {selectedEvents.has(event.id) && (
                        <Check className="w-3 h-3 text-white" />
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-lg truncate">{event.title}</h3>
                      
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm text-gray-400">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {formatTime(event.start)}
                        </span>
                        <span className="text-gray-600">•</span>
                        <span>{getDuration(event.start, event.end)}</span>
                      </div>
                      
                      {event.location && (
                        <div className="flex items-center gap-1 mt-2 text-sm text-gray-400">
                          <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                          <span className="truncate">{event.location}</span>
                        </div>
                      )}
                      
                      {event.isOnline && event.videoLink && (
                        <div className="flex items-center gap-1 mt-2 text-sm text-blue-400">
                          <Video className="w-3.5 h-3.5 flex-shrink-0" />
                          <span className="truncate">{event.videoLink}</span>
                        </div>
                      )}
                      
                      {event.description && (
                        <p className="mt-2 text-sm text-gray-500 line-clamp-2">
                          {event.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Export Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={downloadICS}
                disabled={selectedEvents.size === 0}
                className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-700 disabled:cursor-not-allowed px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                <Download className="w-4 h-4" />
                Download ICS File
              </button>
              
              <button
                disabled={selectedEvents.size === 0}
                className="flex-1 flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:cursor-not-allowed px-6 py-3 rounded-lg font-semibold transition-colors"
                onClick={() => alert("Google Calendar integration coming soon!")}
              >
                <Calendar className="w-4 h-4" />
                Add to Google Calendar
              </button>
            </div>
            
            <p className="text-center text-sm text-gray-500 mt-4">
              {selectedEvents.size} of {events.length} events selected
            </p>
          </div>
        )}

        {/* Empty State */}
        {!loading && events.length === 0 && !error && (
          <div className="text-center py-12 text-gray-500">
            <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Paste some text above and click &quot;Parse Text&quot; to extract events</p>
          </div>
        )}
      </div>
    </div>
  );
}
