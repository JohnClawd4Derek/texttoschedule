"use client";

import { CalendarEvent } from "@/types";
import { useState } from "react";

interface EventCardProps {
  event: CalendarEvent;
  selected: boolean;
  onToggle: () => void;
  onUpdate: (event: CalendarEvent) => void;
  onDelete: () => void;
}

export function EventCard({ event, selected, onToggle, onUpdate, onDelete }: EventCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedEvent, setEditedEvent] = useState(event);

  const handleSave = () => {
    onUpdate(editedEvent);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedEvent(event);
    setIsEditing(false);
  };

  const formatDateTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  if (isEditing) {
    return (
      <div className="border border-blue-500 rounded-lg p-4 bg-blue-50 dark:bg-blue-950/20">
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input
              type="text"
              value={editedEvent.title}
              onChange={(e) => setEditedEvent({ ...editedEvent, title: e.target.value })}
              className="w-full px-3 py-2 border rounded-md dark:bg-gray-800 dark:border-gray-700"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Start</label>
              <input
                type="datetime-local"
                value={editedEvent.start.slice(0, 16)}
                onChange={(e) => setEditedEvent({ ...editedEvent, start: e.target.value })}
                className="w-full px-3 py-2 border rounded-md dark:bg-gray-800 dark:border-gray-700"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">End</label>
              <input
                type="datetime-local"
                value={editedEvent.end.slice(0, 16)}
                onChange={(e) => setEditedEvent({ ...editedEvent, end: e.target.value })}
                className="w-full px-3 py-2 border rounded-md dark:bg-gray-800 dark:border-gray-700"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Location (optional)</label>
            <input
              type="text"
              value={editedEvent.location || ""}
              onChange={(e) => setEditedEvent({ ...editedEvent, location: e.target.value })}
              className="w-full px-3 py-2 border rounded-md dark:bg-gray-800 dark:border-gray-700"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description (optional)</label>
            <textarea
              value={editedEvent.description || ""}
              onChange={(e) => setEditedEvent({ ...editedEvent, description: e.target.value })}
              rows={2}
              className="w-full px-3 py-2 border rounded-md dark:bg-gray-800 dark:border-gray-700"
            />
          </div>

          {editedEvent.videoLink && (
            <div>
              <label className="block text-sm font-medium mb-1">Video Link</label>
              <input
                type="url"
                value={editedEvent.videoLink}
                onChange={(e) => setEditedEvent({ ...editedEvent, videoLink: e.target.value })}
                className="w-full px-3 py-2 border rounded-md dark:bg-gray-800 dark:border-gray-700"
              />
            </div>
          )}

          <div className="flex gap-2 pt-2">
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`border rounded-lg p-4 cursor-pointer transition-all ${
        selected
          ? "border-blue-500 bg-blue-50 dark:bg-blue-950/20"
          : "border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700"
      }`}
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={selected}
          onChange={onToggle}
          className="mt-1 h-5 w-5 rounded border-gray-300 dark:border-gray-700"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg mb-1 truncate">{event.title}</h3>
          
          <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <span>📅</span>
              <span>{formatDateTime(event.start)}</span>
            </div>
            <div className="flex items-center gap-2">
              <span>⏰</span>
              <span>{formatDateTime(event.end)}</span>
            </div>
            
            {event.location && (
              <div className="flex items-center gap-2">
                <span>📍</span>
                <span className="truncate">{event.location}</span>
              </div>
            )}
            
            {event.isOnline && event.videoLink && (
              <div className="flex items-center gap-2">
                <span>🔗</span>
                <a
                  href={event.videoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline truncate"
                  onClick={(e) => e.stopPropagation()}
                >
                  Join meeting
                </a>
              </div>
            )}

            {event.description && (
              <div className="flex items-start gap-2 mt-2">
                <span>📝</span>
                <p className="text-sm line-clamp-2">{event.description}</p>
              </div>
            )}
          </div>

          <div className="flex gap-3 mt-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsEditing(true);
              }}
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              Edit event
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (confirm("Delete this event?")) {
                  onDelete();
                }
              }}
              className="text-sm text-red-600 dark:text-red-400 hover:underline"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
