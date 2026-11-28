"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { NotesFilter } from "./NotesFilter";
import { NotesSlider } from "./NotesSlider";
import type { Note, NoteFileType } from "@/lib/types";
import { searchNotes, getSubjectColors } from "@/lib/utils";
import {
  FileQuestion,
  Download,
  BookOpen,
  ArrowRight,
  Clock,
  Sparkles,
  PanelLeft,
  GalleryHorizontal,
  FileText,
  CheckCircle2,
} from "lucide-react";

interface NotesClientProps {
  initialNotes: Note[];
  initialSubject?: string;
}

export function NotesClient({ initialNotes, initialSubject = "All" }: NotesClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState(initialSubject);
  const [selectedFileType, setSelectedFileType] = useState("All");
  const [sortBy, setSortBy] = useState<"recent" | "title" | "subject">("recent");
  const [viewMode, setViewMode] = useState<"slider" | "workspace">("slider");

  // Extract unique subjects and file types
  const subjects = useMemo(() => {
    const list = Array.from(new Set(initialNotes.map((n) => n.subject)));
    return ["All", ...list];
  }, [initialNotes]);

  const fileTypes: (NoteFileType | "All")[] = useMemo(() => {
    const types = Array.from(new Set(initialNotes.map((n) => n.fileType)));
    return ["All", ...types];
  }, [initialNotes]);

  // Filter and sort notes
  const filteredNotes = useMemo(() => {
    let result = [...initialNotes];

    if (searchQuery.trim()) {
      result = searchNotes(result, searchQuery);
    }

    if (selectedSubject !== "All") {
      result = result.filter(
        (n) => n.subject.toLowerCase() === selectedSubject.toLowerCase()
      );
    }

    if (selectedFileType !== "All") {
      result = result.filter((n) => n.fileType === selectedFileType);
    }

    if (sortBy === "title") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "subject") {
      result.sort((a, b) => a.subject.localeCompare(b.subject));
    } else {
      result.sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );
    }

    return result;
  }, [initialNotes, searchQuery, selectedSubject, selectedFileType, sortBy]);

  const [activeNoteId, setActiveNoteId] = useState<string>(
    () => filteredNotes[0]?.id ?? initialNotes[0]?.id ?? ""
  );

  // Keep activeNoteId valid when filters change
  useEffect(() => {
    if (
      filteredNotes.length > 0 &&
      !filteredNotes.some((n) => n.id === activeNoteId)
    ) {
      setActiveNoteId(filteredNotes[0].id);
    }
  }, [filteredNotes, activeNoteId]);

  const activeNote =
    filteredNotes.find((n) => n.id === activeNoteId) ?? filteredNotes[0];

  const handleReset = () => {
    setSearchQuery("");
    setSelectedSubject("All");
    setSelectedFileType("All");
    setSortBy("recent");
  };

  return (
    <div className="space-y-6">
      {/* Interactive Filter Control */}
      <NotesFilter
        allNotes={initialNotes}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedSubject={selectedSubject}
        setSelectedSubject={setSelectedSubject}
        selectedFileType={selectedFileType}
        setSelectedFileType={setSelectedFileType}
        sortBy={sortBy}
        setSortBy={setSortBy}
        subjects={subjects}
        fileTypes={fileTypes}
        totalCount={initialNotes.length}
        filteredCount={filteredNotes.length}
        onReset={handleReset}
      />

      {/* Compact View Switcher */}
      {filteredNotes.length > 0 && (
        <div className="flex items-center justify-between px-1">
          <p className="text-xs text-zinc-500 font-medium">
            Select any note to preview syllabus &amp; download instantly
          </p>
          <div className="inline-flex items-center gap-1 bg-white/80 backdrop-blur-md border border-white/90 p-1 rounded-full shadow-xs">
            <button
              type="button"
              onClick={() => setViewMode("workspace")}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                viewMode === "workspace"
                  ? "bg-[#1d1d1f] text-white shadow-xs"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              <PanelLeft size={13} />
              <span>Split Reader</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("slider")}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                viewMode === "slider"
                  ? "bg-[#1d1d1f] text-white shadow-xs"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              <GalleryHorizontal size={13} />
              <span>Sliding Deck</span>
            </button>
          </div>
        </div>
      )}

      {/* Workspace Split-View (Compact, Zero Long Page Bloat) */}
      {filteredNotes.length > 0 ? (
        viewMode === "workspace" && activeNote ? (
          <div className="ios-glass-card rounded-[30px] overflow-hidden border border-white/90 shadow-xl grid grid-cols-1 lg:grid-cols-12">
            {/* Left Pane: Compact Scrollable Notes Index */}
            <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-black/[0.06] bg-white/40 flex flex-col max-h-[340px] lg:max-h-[560px]">
              <div className="px-5 py-3.5 border-b border-black/[0.05] flex items-center justify-between bg-white/60">
                <span className="text-[0.72rem] font-bold uppercase tracking-wider text-zinc-500">
                  Study Index ({filteredNotes.length})
                </span>
                <span className="text-[0.7rem] text-zinc-400">
                  Click to preview
                </span>
              </div>

              <div className="overflow-y-auto divide-y divide-black/[0.04] p-2 space-y-1">
                {filteredNotes.map((note) => {
                  const isSelected = note.id === activeNote.id;
                  const colors = getSubjectColors(note.subject);
                  const pdfHref =
                    note.downloadUrl || note.fileUrl || `/notes/${note.slug}.pdf`;

                  return (
                    <div
                      key={note.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => setActiveNoteId(note.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveNoteId(note.id);
                        }
                      }}
                      className={`group flex items-center justify-between gap-3 p-3.5 rounded-2xl cursor-pointer transition-all duration-200 ${
                        isSelected
                          ? "bg-white shadow-md border border-indigo-100 ring-1 ring-indigo-500/15"
                          : "hover:bg-white/70 border border-transparent"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span
                            className={`text-[0.62rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${colors.bg} ${colors.text} ${colors.border}`}
                          >
                            {note.subject}
                          </span>
                          <span className="text-[0.68rem] text-zinc-400 font-medium truncate">
                            {note.unit}
                          </span>
                        </div>
                        <h3
                          className={`text-xs sm:text-sm font-bold leading-snug line-clamp-1 ${
                            isSelected
                              ? "text-indigo-950"
                              : "text-zinc-800 group-hover:text-zinc-950"
                          }`}
                        >
                          {note.title}
                        </h3>
                      </div>

                      <a
                        href={pdfHref}
                        download
                        onClick={(e) => e.stopPropagation()}
                        title={`Download ${note.title} PDF`}
                        aria-label={`Download ${note.title} PDF`}
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? "bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white"
                            : "bg-black/[0.04] text-zinc-500 hover:bg-zinc-900 hover:text-white"
                        }`}
                      >
                        <Download size={13} />
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Pane: Instant Preview, Syllabus & Download */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-white/65">
              <div className="space-y-5">
                {/* Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  {(() => {
                    const colors = getSubjectColors(activeNote.subject);
                    return (
                      <span
                        className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${colors.bg} ${colors.text} ${colors.border}`}
                      >
                        {activeNote.subject}
                      </span>
                    );
                  })()}
                  <span className="text-xs font-semibold text-zinc-600 bg-white border border-black/[0.06] px-3 py-1 rounded-full">
                    {activeNote.unit}
                  </span>
                  <span className="text-xs text-zinc-500 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/[0.03]">
                    <Clock size={12} />
                    {activeNote.readingTime}
                  </span>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-full inline-flex items-center gap-1">
                    <FileText size={12} />
                    {activeNote.fileType}
                  </span>
                </div>

                {/* Title & Topic */}
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-950 tracking-tight leading-snug">
                    {activeNote.title}
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-indigo-600 mt-1">
                    {activeNote.topic}
                  </p>
                </div>

                {/* Description */}
                <p className="text-sm text-zinc-600 leading-relaxed">
                  {activeNote.description}
                </p>

                {/* Syllabus Outline & Key Takeaways */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  {activeNote.outline && activeNote.outline.length > 0 && (
                    <div className="p-4 rounded-2xl bg-white/80 border border-black/[0.05] space-y-2">
                      <h4 className="text-[0.7rem] font-bold uppercase tracking-wider text-zinc-400">
                        Modules Covered
                      </h4>
                      <ul className="space-y-1.5">
                        {activeNote.outline.slice(0, 4).map((item, idx) => (
                          <li
                            key={idx}
                            className="text-xs text-zinc-700 flex items-start gap-2 leading-snug"
                          >
                            <span className="text-[0.65rem] font-bold text-indigo-600 bg-indigo-50 w-4 h-4 rounded-md flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <span className="line-clamp-2">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {activeNote.keyPoints && activeNote.keyPoints.length > 0 && (
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-50/70 to-blue-50/50 border border-indigo-100/80 space-y-2">
                      <h4 className="text-[0.7rem] font-bold uppercase tracking-wider text-indigo-700 flex items-center gap-1">
                        <Sparkles size={11} />
                        Key Takeaways
                      </h4>
                      <ul className="space-y-1.5">
                        {activeNote.keyPoints.slice(0, 3).map((pt, idx) => (
                          <li
                            key={idx}
                            className="text-xs text-indigo-950/80 flex items-start gap-1.5 leading-snug"
                          >
                            <CheckCircle2
                              size={12}
                              className="text-indigo-600 shrink-0 mt-0.5"
                            />
                            <span className="line-clamp-2">{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom CTA Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-6 mt-6 border-t border-black/[0.06]">
                <div className="flex flex-wrap gap-1.5">
                  {activeNote.keywords.slice(0, 4).map((kw) => (
                    <span
                      key={kw}
                      className="text-[0.68rem] font-medium text-zinc-500 bg-black/[0.03] px-2.5 py-0.5 rounded-full"
                    >
                      #{kw}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2.5 ml-auto">
                  <a
                    href={
                      activeNote.downloadUrl ||
                      activeNote.fileUrl ||
                      `/notes/${activeNote.slug}.pdf`
                    }
                    download
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-[#1d1d1f] hover:bg-black px-4 py-2.5 rounded-full shadow-md active:scale-95 transition-all"
                  >
                    <Download size={13} />
                    <span>Download PDF</span>
                  </a>

                  <Link
                    href={`/notes/${activeNote.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-full shadow-md active:scale-95 transition-all"
                  >
                    <BookOpen size={13} />
                    <span>Open Full Study Guide</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <NotesSlider notes={filteredNotes} hideSubjectTabs />
        )
      ) : (
        <div className="bg-white rounded-[24px] border border-zinc-200/80 p-12 text-center shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-zinc-50 border border-zinc-200/60 flex items-center justify-center mx-auto mb-4 text-zinc-400">
            <FileQuestion size={26} />
          </div>
          <h3 className="text-lg font-bold text-zinc-900 mb-1">
            No Study Materials Found
          </h3>
          <p className="text-zinc-500 text-sm max-w-sm mx-auto mb-5">
            No notes matched your query or filter parameters. Try clearing the search or choosing a different subject.
          </p>
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-zinc-900 text-white text-xs font-semibold rounded-xl hover:bg-zinc-800 transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
}
