import Link from "next/link";
import { FileText, ArrowRight, Download, Clock, BookOpen } from "lucide-react";
import type { Note } from "@/lib/types";
import { getSubjectColors } from "@/lib/utils";

interface NoteCardProps {
  note: Note;
  compact?: boolean;
}

const subjectAccents: Record<string, { bar: string; iconBg: string; iconText: string; glow: string }> = {
  Python: {
    bar: "from-emerald-500 via-teal-500 to-cyan-500",
    iconBg: "bg-emerald-500/10 border-emerald-500/20",
    iconText: "text-emerald-600",
    glow: "group-hover:border-emerald-200/80",
  },
  OS: {
    bar: "from-blue-600 via-indigo-500 to-sky-500",
    iconBg: "bg-blue-500/10 border-blue-500/20",
    iconText: "text-blue-600",
    glow: "group-hover:border-blue-200/80",
  },
  "Computer Science": {
    bar: "from-sky-500 via-blue-500 to-indigo-500",
    iconBg: "bg-sky-500/10 border-sky-500/20",
    iconText: "text-sky-600",
    glow: "group-hover:border-sky-200/80",
  },
  "Computer Networks": {
    bar: "from-cyan-500 via-teal-500 to-blue-500",
    iconBg: "bg-cyan-500/10 border-cyan-500/20",
    iconText: "text-cyan-600",
    glow: "group-hover:border-cyan-200/80",
  },
  DBMS: {
    bar: "from-amber-500 via-orange-500 to-rose-500",
    iconBg: "bg-amber-500/10 border-amber-500/20",
    iconText: "text-amber-600",
    glow: "group-hover:border-amber-200/80",
  },
  "Power BI": {
    bar: "from-yellow-500 via-amber-500 to-orange-500",
    iconBg: "bg-yellow-500/10 border-yellow-500/20",
    iconText: "text-yellow-700",
    glow: "group-hover:border-yellow-200/80",
  },
  IoT: {
    bar: "from-violet-500 via-purple-500 to-fuchsia-500",
    iconBg: "bg-violet-500/10 border-violet-500/20",
    iconText: "text-violet-600",
    glow: "group-hover:border-violet-200/80",
  },
};

export function NoteCard({ note, compact = false }: NoteCardProps) {
  const colors = getSubjectColors(note.subject);
  const accent = subjectAccents[note.subject] ?? {
    bar: "from-indigo-500 via-blue-500 to-cyan-500",
    iconBg: "bg-indigo-500/10 border-indigo-500/20",
    iconText: "text-indigo-600",
    glow: "group-hover:border-indigo-200/80",
  };
  const pdfHref = note.downloadUrl || note.fileUrl || `/notes/${note.slug}.pdf`;

  return (
    <article
      className={`group relative flex flex-col ios-glass-card rounded-[26px] overflow-hidden border border-white/90 ${accent.glow} hover:-translate-y-1 hover:shadow-[0_22px_45px_-14px_rgba(0,0,0,0.12)] transition-all duration-300`}
    >
      {/* Subject-themed Top Gradient Accent Bar */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${accent.bar}`} />

      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <Link
          href={`/notes/${note.slug}`}
          className="flex flex-col flex-1 active:scale-[0.99] transition-transform"
          aria-label={`View notes: ${note.title}`}
        >
          {/* Header Row: Document Icon + Subject & Unit Badges */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-10 h-10 rounded-2xl border flex items-center justify-center shrink-0 shadow-xs ${accent.iconBg} ${accent.iconText} group-hover:scale-105 transition-transform duration-300`}
              >
                <FileText size={18} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span
                    className={`text-[0.65rem] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${colors.bg} ${colors.text} ${colors.border}`}
                  >
                    {note.subject}
                  </span>
                  <span className="text-[0.65rem] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 rounded-full px-2 py-0.5 inline-flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {note.fileType}
                  </span>
                </div>
                <p className="text-[0.72rem] text-zinc-400 font-medium truncate mt-1">
                  {note.unit}
                </p>
              </div>
            </div>
          </div>

          {/* Title & Topic */}
          <h3 className="font-bold text-zinc-950 text-[1.06rem] leading-snug tracking-tight mb-1.5 group-hover:text-indigo-900 transition-colors line-clamp-2">
            {note.title}
          </h3>

          <p className="text-[0.76rem] font-semibold text-indigo-600/90 mb-2 line-clamp-1">
            {note.topic}
          </p>

          <p className="text-zinc-500 text-[0.83rem] leading-relaxed line-clamp-2 mb-4 flex-1">
            {note.description}
          </p>

          {/* Keyword Preview Pills */}
          {!compact && note.keywords.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {note.keywords.slice(0, 3).map((kw) => (
                <span
                  key={kw}
                  className="text-[0.66rem] font-medium text-zinc-500 bg-black/[0.03] border border-black/[0.04] px-2 py-0.5 rounded-md"
                >
                  #{kw}
                </span>
              ))}
            </div>
          )}
        </Link>

        {/* Bottom Action Bar */}
        <div className="flex items-center justify-between gap-2 pt-3.5 border-t border-black/[0.05]">
          <span className="inline-flex items-center gap-1.5 text-[0.72rem] text-zinc-400 font-medium">
            <Clock size={12} className="text-zinc-400" />
            {note.readingTime} read
          </span>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={pdfHref}
              download
              className="inline-flex items-center gap-1.5 text-[0.74rem] font-semibold text-zinc-800 hover:text-white bg-black/[0.04] hover:bg-zinc-900 border border-black/[0.06] hover:border-zinc-900 px-3 py-1.5 rounded-full transition-all duration-200"
              title={`Download ${note.title} PDF`}
              aria-label={`Download ${note.title} PDF`}
            >
              <Download size={12} />
              <span>Download</span>
            </a>
            <Link
              href={`/notes/${note.slug}`}
              className="inline-flex items-center gap-1 text-[0.76rem] font-semibold text-indigo-600 hover:text-indigo-800 bg-indigo-50/80 hover:bg-indigo-100/80 px-3 py-1.5 rounded-full transition-colors"
            >
              <BookOpen size={12} />
              <span>Read</span>
              <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
