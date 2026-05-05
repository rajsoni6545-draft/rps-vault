/**
 * useActivityTimeline — Visual timeline of vault events.
 * Stores up to 500 events in localStorage under 'rps-vault-timeline'.
 * ISOLATED: failure never affects vault or other features.
 */

import { useCallback, useEffect, useState } from "react";

const TIMELINE_KEY = "rps-vault-timeline";
const MAX_EVENTS = 500;

export type TimelineEventType =
  | "file_uploaded"
  | "note_created"
  | "revision_started"
  | "quiz_taken"
  | "settings_changed"
  | "item_deleted"
  | "item_restored"
  | "note_edited"
  | "file_downloaded"
  | "subject_assigned";

export interface TimelineEvent {
  id: string;
  type: TimelineEventType;
  label: string;
  itemId?: string;
  itemName?: string;
  timestamp: number;
}

function readEvents(): TimelineEvent[] {
  try {
    const raw = localStorage.getItem(TIMELINE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as TimelineEvent[];
  } catch {
    return [];
  }
}

function writeEvents(events: TimelineEvent[]): void {
  try {
    localStorage.setItem(TIMELINE_KEY, JSON.stringify(events));
  } catch {
    // non-blocking
  }
}

function makeEventLabel(type: TimelineEventType, itemName?: string): string {
  const name = itemName ? ` "${itemName}"` : "";
  const labels: Record<TimelineEventType, string> = {
    file_uploaded: `File${name} uploaded`,
    note_created: `Note${name} created`,
    revision_started: "Revision session started",
    quiz_taken: "Quiz completed",
    settings_changed: "Settings updated",
    item_deleted: `Item${name} moved to trash`,
    item_restored: `Item${name} restored from trash`,
    note_edited: `Note${name} edited`,
    file_downloaded: `File${name} downloaded`,
    subject_assigned: `Subject assigned to${name}`,
  };
  return labels[type] ?? type;
}

export function useActivityTimeline() {
  const [events, setEvents] = useState<TimelineEvent[]>(() => readEvents());
  const [filterType, setFilterType] = useState<TimelineEventType | "all">(
    "all",
  );

  // Sync from localStorage on mount (in case another tab added events)
  useEffect(() => {
    try {
      setEvents(readEvents());
    } catch {
      // isolated
    }
  }, []);

  const addEvent = useCallback(
    (
      type: TimelineEventType,
      opts?: { itemId?: string; itemName?: string; label?: string },
    ) => {
      try {
        const event: TimelineEvent = {
          id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          type,
          label: opts?.label ?? makeEventLabel(type, opts?.itemName),
          itemId: opts?.itemId,
          itemName: opts?.itemName,
          timestamp: Date.now(),
        };
        const current = readEvents();
        // Prepend new event, keep max 500
        const updated = [event, ...current].slice(0, MAX_EVENTS);
        writeEvents(updated);
        setEvents(updated);
      } catch {
        // isolated
      }
    },
    [],
  );

  const clearTimeline = useCallback(() => {
    try {
      writeEvents([]);
      setEvents([]);
    } catch {
      // isolated
    }
  }, []);

  const filtered =
    filterType === "all" ? events : events.filter((e) => e.type === filterType);

  return {
    events: filtered,
    allEvents: events,
    filterByType: setFilterType,
    currentFilter: filterType,
    addEvent,
    clearTimeline,
  };
}
