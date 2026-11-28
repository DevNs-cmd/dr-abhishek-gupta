"use client";

import { useRef, useState, useEffect, useCallback, useMemo } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { NoteCard } from "./NoteCard";
import type { Note } from "@/lib/types";

interface NotesSliderProps {
  notes: Note[];
  hideSubjectTabs?: boolean;
}

export function NotesSlider({ notes, hideSubjectTabs = false }: NotesSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const currentIndexRef = useRef(0);
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isManualPaused, setIsManualPaused] = useState(false);

  const subjects = useMemo(() => {
    const counts = new Map<string, number>();
    for (const n of notes) {
      counts.set(n.subject, (counts.get(n.subject) ?? 0) + 1);
    }
    return [
      { label: "All", count: notes.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({ label, count })),
    ];
  }, [notes]);

  const visibleNotes = useMemo(() => {
    if (selectedSubject === "All") return notes;
    return notes.filter((n) => n.subject === selectedSubject);
  }, [notes, selectedSubject]);

  const getCards = useCallback((): HTMLElement[] => {
    const el = trackRef.current;
    if (!el) return [];
    return Array.from(el.children) as HTMLElement[];
  }, []);

  const syncActiveIndex = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const cards = getCards();
    if (!cards.length) return;

    const scrollLeft = el.scrollLeft;
    let closestIdx = 0;
    let minDiff = Infinity;
    cards.forEach((card, idx) => {
      const diff = Math.abs(card.offsetLeft - scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    currentIndexRef.current = closestIdx;
    setActiveIndex(closestIdx);
  }, [getCards]);

  const scrollToIndex = useCallback(
    (index: number) => {
      const el = trackRef.current;
      const cards = getCards();
      if (!el || !cards.length) return;

      const wrapped = ((index % cards.length) + cards.length) % cards.length;
      const targetCard = cards[wrapped];
      const maxScroll = el.scrollWidth - el.clientWidth;

      const targetLeft =
        wrapped > currentIndexRef.current && targetCard.offsetLeft > maxScroll + 16
          ? 0
          : Math.min(targetCard.offsetLeft, maxScroll);

      const nextIndex = targetLeft === 0 && wrapped > 0 ? 0 : wrapped;
      currentIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);

      el.scrollTo({
        left: targetLeft,
        behavior: "smooth",
      });
    },
    [getCards]
  );

  const scrollByStep = useCallback(
    (direction: "left" | "right") => {
      const el = trackRef.current;
      const cards = getCards();
      if (!el || !cards.length) return;

      if (direction === "right") {
        const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 16;
        scrollToIndex(atEnd ? 0 : currentIndexRef.current + 1);
      } else {
        const atStart = el.scrollLeft <= 16;
        scrollToIndex(atStart ? cards.length - 1 : currentIndexRef.current - 1);
      }
    },
    [getCards, scrollToIndex]
  );

  // Reset scroll to start when subject tab changes
  useEffect(() => {
    currentIndexRef.current = 0;
    setActiveIndex(0);
    trackRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  }, [selectedSubject]);

  // Automatic sliding every 2.8s
  const isPaused = isHoverPaused || isManualPaused;
  useEffect(() => {
    if (isPaused || visibleNotes.length <= 1) return;

    let intervalId: ReturnType<typeof setInterval> | undefined;
    const initialTimer = setTimeout(() => {
      scrollByStep("right");
      intervalId = setInterval(() => {
        scrollByStep("right");
      }, 2800);
    }, 1800);

    return () => {
      clearTimeout(initialTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [isPaused, visibleNotes.length, scrollByStep]);

  const progressPct =
    visibleNotes.length > 1
      ? Math.min(100, Math.round(((activeIndex + 1) / visibleNotes.length) * 100))
      : 100;

  return (
    <div
      className="space-y-5"
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      onTouchStart={() => setIsHoverPaused(true)}
      onTouchEnd={() => setIsHoverPaused(false)}
      onFocusCapture={() => setIsHoverPaused(true)}
      onBlurCapture={() => setIsHoverPaused(false)}
    >
      {/* Top Subject Tabs + Playback Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {!hideSubjectTabs ? (
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
            {subjects.map((sub) => {
              const isActive = selectedSubject === sub.label;
              return (
                <button
                  key={sub.label}
                  type="button"
                  onClick={() => setSelectedSubject(sub.label)}
                  className={`text-xs font-semibold px-3.5 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? "bg-[#1d1d1f] text-white shadow-sm"
                      : "bg-white/75 text-zinc-600 hover:bg-white hover:text-zinc-950 border border-white/90 shadow-xs"
                  }`}
                >
                  {sub.label}{" "}
                  <span className={isActive ? "text-zinc-300" : "text-zinc-400"}>
                    ({sub.count})
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <span className="text-xs text-zinc-500 font-medium">
            Auto-sliding &bull; Hover or tap any card to pause &amp; download
          </span>
        )}

        {/* Navigation & Auto-Slide Controls */}
        <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setIsManualPaused((p) => !p)}
            aria-label={isManualPaused ? "Resume auto-slide" : "Pause auto-slide"}
            className="inline-flex items-center gap-1.5 text-[0.72rem] font-semibold text-zinc-600 hover:text-zinc-950 bg-white/80 hover:bg-white border border-white/90 px-3 py-1.5 rounded-full shadow-xs transition-colors cursor-pointer"
          >
            {isManualPaused ? <Play size={12} /> : <Pause size={12} />}
            <span>{isManualPaused ? "Play" : "Auto"}</span>
          </button>

          <button
            type="button"
            onClick={() => scrollByStep("left")}
            aria-label="Slide notes left"
            className="w-8 h-8 rounded-full bg-white/85 hover:bg-white border border-white/90 shadow-xs flex items-center justify-center text-zinc-700 hover:text-zinc-950 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>

          <button
            type="button"
            onClick={() => scrollByStep("right")}
            aria-label="Slide notes right"
            className="w-8 h-8 rounded-full bg-white/85 hover:bg-white border border-white/90 shadow-xs flex items-center justify-center text-zinc-700 hover:text-zinc-950 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Horizontal Sliding Track */}
      <div
        ref={trackRef}
        onScroll={syncActiveIndex}
        className="flex gap-6 overflow-x-auto snap-x snap-proximity scroll-smooth scrollbar-none py-2 -mx-1 px-1"
      >
        {visibleNotes.map((note) => (
          <div
            key={note.id}
            className="shrink-0 snap-start w-[86vw] sm:w-[340px] md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex [&>*]:w-full"
          >
            <NoteCard note={note} />
          </div>
        ))}
      </div>

      {/* Sleek Progress Bar & Counter */}
      <div className="flex items-center gap-4 px-1">
        <div className="flex-1 h-1.5 rounded-full bg-black/[0.06] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <span className="text-[0.72rem] text-zinc-500 font-semibold tabular-nums shrink-0">
          {activeIndex + 1} / {visibleNotes.length}
        </span>
      </div>
    </div>
  );
}
