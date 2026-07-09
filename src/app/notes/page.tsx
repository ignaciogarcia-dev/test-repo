"use client";

import { useState, useEffect, useCallback } from "react";

interface Note {
  id: string;
  text: string;
  createdAt: number;
}

const STORAGE_KEY = "notes-app-notes";
const MAX_LENGTH = 200;

function loadNotes(): Note[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Note[];
  } catch {
    return [];
  }
}

function saveNotes(notes: Note[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch {
    // Storage full or unavailable — silently ignore
  }
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
}

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [input, setInput] = useState("");
  const [mounted, setMounted] = useState(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    setNotes(loadNotes());
    setMounted(true);
  }, []);

  // Persist to localStorage on change (skip initial mount)
  useEffect(() => {
    if (mounted) {
      saveNotes(notes);
    }
  }, [notes, mounted]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = input.trim();
      if (!trimmed) return;
      const note: Note = {
        id: generateId(),
        text: trimmed,
        createdAt: Date.now(),
      };
      setNotes((prev) => [note, ...prev]);
      setInput("");
    },
    [input],
  );

  const handleDelete = useCallback((id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col gap-8 py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          Notes
        </h1>

        {/* Add-note form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-full">
          <textarea
            rows={2}
            maxLength={MAX_LENGTH}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Write a short note…"
            className="w-full rounded-lg border border-solid border-black/[.08] dark:border-white/[.145] bg-transparent px-4 py-3 text-base text-black dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 resize-none focus:outline-none focus:ring-2 focus:ring-foreground/20"
          />
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              {input.length}/{MAX_LENGTH}
            </span>
            <button
              type="submit"
              disabled={!input.trim()}
              className="flex h-10 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Add Note
            </button>
          </div>
        </form>

        {/* Notes list */}
        <div className="w-full flex flex-col gap-3">
          {notes.length === 0 ? (
            <p className="text-center text-zinc-500 dark:text-zinc-400 py-12 text-base">
              No notes yet. Add one above.
            </p>
          ) : (
            notes.map((note) => (
              <div
                key={note.id}
                className="flex items-start justify-between gap-3 rounded-lg border border-solid border-black/[.08] dark:border-white/[.145] px-4 py-3"
              >
                <p className="text-base text-black dark:text-zinc-50 whitespace-pre-wrap break-words flex-1">
                  {note.text}
                </p>
                <button
                  onClick={() => handleDelete(note.id)}
                  aria-label="Delete note"
                  className="flex-shrink-0 text-sm font-medium text-zinc-500 hover:text-red-600 dark:text-zinc-400 dark:hover:text-red-400 transition-colors"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}