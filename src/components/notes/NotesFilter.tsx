"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  X,
  SlidersHorizontal,
  ArrowUpDown,
  Sparkles,
  Download,
  ArrowUpRight,
} from "lucide-react";
import type { Note, NoteFileType } from "@/lib/types";
import { searchNotes, getSubjectColors } from "@/lib/utils";

interface NotesFilterProps {
  allNotes: Note[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedSubject: string;
  setSelectedSubject: (s: string) => void;
  selectedFileType: string;
  setSelectedFileType: (t: string) => void;
  sortBy: "recent" | "title" | "subject";
  setSortBy: (s: "recent" | "title" | "subject") => void;
  subjects: string[];
  fileTypes: (NoteFileType | "All")[];
  totalCount: number;
  filteredCount: number;
  onReset: () => void;
}

const QUICK_TOPIC_SUGGESTIONS = [
  "Computer Networks",
  "NumPy",
  "File Handling",
  "Operating System",
  "Paging",
  "Matplotlib",
  "Modules",
];

export function NotesFilter({
  allNotes,
  searchQuery,
  setSearchQuery,
  selectedSubject,
  setSelectedSubject,
  selectedFileType,
  setSelectedFileType,
  sortBy,
  setSortBy,
  subjects,
  fileTypes,
  totalCount,
  filteredCount,
  onReset,
}: NotesFilterProps) {
  const [isFocused, setIsFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const suggestedNotes = useMemo(() => {
    if (searchQuery.trim()) {
      return searchNotes(allNotes, searchQuery).slice(0, 6);
    }
    return [...allNotes]
      .sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      )
      .slice(0, 5);
  }, [allNotes, searchQuery]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedSubject !== "All" ||
    selectedFileType !== "All" ||
    sortBy !== "recent";

  return (
    <div className="ios-glass-card rounded-[28px] p-5 sm:p-6 shadow-md space-y-4 relative z-20">
      {/* Top Search and Controls */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        {/* Apple Spotlight Style Search with Live Suggestions */}
        <div className="relative flex-1" ref={searchContainerRef}>
          <Search
            size={17}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none"
          />
          <input
            type="text"
            value={searchQuery}
            onFocus={() => setIsFocused(true)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setIsFocused(false);
            }}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setIsFocused(true);
            }}
            placeholder="Search notes by title, topic, unit, keywords..."
            className="w-full pl-11 pr-10 py-2.5 bg-black/[0.03] border border-black/[0.05] rounded-full text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white/90 transition-all"
            aria-label="Search study notes"
            aria-expanded={isFocused}
            autoComplete="off"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 p-1"
              aria-label="Clear search query"
            >
              <X size={15} />
            </button>
          )}

          {/* Live Suggestions Dropdown */}
          {isFocused && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white/95 backdrop-blur-2xl border border-zinc-200/80 rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.16)] overflow-hidden z-50">
              <div className="px-4 py-2.5 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/70">
                <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-wider text-zinc-500">
                  <Sparkles size={12} className="text-indigo-500" />
                  {searchQuery.trim()
                    ? `Matching Notes (${suggestedNotes.length})`
                    : "Suggested & Recent Notes"}
                </span>
                <span className="text-[0.68rem] text-zinc-400">
                  Click to open or download PDF
                </span>
              </div>

              {suggestedNotes.length > 0 ? (
                <ul className="divide-y divide-zinc-100 max-h-80 overflow-y-auto">
                  {suggestedNotes.map((note) => {
                    const colors = getSubjectColors(note.subject);
                    const pdfHref =
                      note.downloadUrl || note.fileUrl || `/notes/${note.slug}.pdf`;
                    return (
                      <li
                        key={note.id}
                        className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-indigo-50/50 transition-colors"
                      >
                        <Link
                          href={`/notes/${note.slug}`}
                          onClick={() => setIsFocused(false)}
                          className="flex-1 min-w-0 flex items-center gap-2.5 group"
                        >
                          <span
                            className={`text-[0.65rem] font-bold uppercase px-2 py-0.5 rounded-full border shrink-0 ${colors.bg} ${colors.text} ${colors.border}`}
                          >
                            {note.subject}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-semibold text-zinc-900 group-hover:text-indigo-700 truncate">
                              {note.title}
                            </p>
                            <p className="text-[0.7rem] text-zinc-400 truncate">
                              {note.unit} &bull; {note.topic}
                            </p>
                          </div>
                          <ArrowUpRight
                            size={14}
                            className="text-zinc-300 group-hover:text-indigo-500 shrink-0 ml-auto"
                          />
                        </Link>
                        <a
                          href={pdfHref}
                          download
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-[0.7rem] font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200/70 px-2.5 py-1 rounded-full shrink-0 transition-colors"
                          title={`Download ${note.title} PDF`}
                          aria-label={`Download ${note.title} PDF`}
                        >
                          <Download size={12} />
                          <span className="hidden sm:inline">PDF</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="px-4 py-5 text-center text-xs text-zinc-500">
                  No matching notes found for &ldquo;{searchQuery}&rdquo;.
                </div>
              )}

              {/* Quick Topic Suggestion Chips */}
              <div className="px-4 py-2.5 bg-zinc-50/70 border-t border-zinc-100 flex items-center gap-1.5 flex-wrap">
                <span className="text-[0.68rem] font-semibold text-zinc-400 mr-1">
                  Try:
                </span>
                {QUICK_TOPIC_SUGGESTIONS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => {
                      setSearchQuery(topic);
                      setIsFocused(false);
                    }}
                    className="text-[0.68rem] font-medium px-2.5 py-0.5 rounded-full bg-white border border-zinc-200 text-zinc-600 hover:border-indigo-300 hover:text-indigo-700 transition-colors cursor-pointer"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* File Format & Sort Segmented Controls */}
        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
          {/* File Format */}
          <div className="flex items-center gap-1.5 bg-black/[0.03] border border-black/[0.04] rounded-full px-3.5 py-1.5 text-xs text-zinc-600">
            <SlidersHorizontal size={13} className="text-zinc-400" />
            <span className="font-medium text-zinc-400">Format:</span>
            <select
              value={selectedFileType}
              onChange={(e) => setSelectedFileType(e.target.value)}
              className="bg-transparent text-zinc-800 font-semibold focus:outline-none cursor-pointer"
            >
              <option value="All">All Formats</option>
              {fileTypes
                .filter((t) => t !== "All")
                .map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
            </select>
          </div>

          {/* Sort By */}
          <div className="flex items-center gap-1.5 bg-black/[0.03] border border-black/[0.04] rounded-full px-3.5 py-1.5 text-xs text-zinc-600">
            <ArrowUpDown size={13} className="text-zinc-400" />
            <span className="font-medium text-zinc-400">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "recent" | "title" | "subject")
              }
              className="bg-transparent text-zinc-800 font-semibold focus:outline-none cursor-pointer"
            >
              <option value="recent">Newest First</option>
              <option value="title">Title (A-Z)</option>
              <option value="subject">Subject</option>
            </select>
          </div>
        </div>
      </div>

      {/* iOS Subject Filter Capsule Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none pt-1">
        <span className="text-xs font-semibold text-zinc-400 shrink-0 mr-1.5">
          Subjects:
        </span>
        {subjects.map((sub) => {
          const isSelected = selectedSubject === sub;
          return (
            <button
              key={sub}
              onClick={() => setSelectedSubject(sub)}
              className={`text-xs font-semibold px-3.5 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap shrink-0 ${
                isSelected
                  ? "bg-[#1d1d1f] text-white shadow-sm"
                  : "bg-black/[0.03] text-zinc-600 hover:bg-black/[0.06] hover:text-zinc-900 border border-black/[0.03]"
              }`}
            >
              {sub}
            </button>
          );
        })}
      </div>

      {/* Active Filter Bar & Results Count */}
      <div className="flex items-center justify-between pt-2.5 border-t border-black/[0.05] text-xs text-zinc-500">
        <div>
          Showing <span className="font-semibold text-zinc-900">{filteredCount}</span> of{" "}
          <span className="font-semibold text-zinc-900">{totalCount}</span> materials
          {selectedSubject !== "All" && (
            <span className="ml-1">
              in <span className="text-indigo-600 font-semibold">{selectedSubject}</span>
            </span>
          )}
        </div>

        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="text-xs text-blue-600 hover:text-blue-800 font-semibold hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>
    </div>
  );
}
