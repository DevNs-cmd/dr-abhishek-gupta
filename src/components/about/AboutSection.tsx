"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Users, BookOpen, Cpu, GraduationCap, Briefcase, Award, ShieldCheck, ChevronDown, ChevronUp, Building2 } from "lucide-react";
import { YouTubeIcon, LinkedInIcon } from "@/components/common/SocialIcons";
import type { Professor } from "@/lib/types";

interface AboutSectionProps {
  professor: Professor;
}

const rolesDisplay = [
  {
    title: "Placement Head",
    subtitle: "New Delhi Institute of Management (NDIM)",
    desc: "Leading campus placement drives with premier corporate recruiters including Teleperformance, Paytm, Grant Thornton, Eternal Zomato, Concentrix, and Muthoot Finance.",
    icon: Briefcase,
  },
  {
    title: "Academician",
    subtitle: "Higher Education & Pedagogical Leadership",
    desc: "Delivering pedagogy across Operating Systems, Data Science, DBMS, and Python; author of peer-reviewed Scopus & IEEE research.",
    icon: BookOpen,
  },
  {
    title: "Academic Counsellor (IGNOU)",
    subtitle: "Indira Gandhi National Open University",
    desc: "Providing structured academic guidance, counseling, and evaluation for university distance learners.",
    icon: GraduationCap,
  },
  {
    title: "Technical Consultant (Amar Ekta News)",
    subtitle: "Amar Ekta News",
    desc: "Consulting on modern digital newsroom publishing, cyber hygiene, and media tech architecture.",
    icon: Cpu,
  },
  {
    title: "Advisor (DPIMS Medical College)",
    subtitle: "DPIMS Medical College",
    desc: "Advising on institutional computing systems, educational technology, and biomedical informatics.",
    icon: ShieldCheck,
  },
  {
    title: "HOD Edu Dept (Sanjivni Samaj Kalyan Foundation)",
    subtitle: "Sanjivni Samaj Kalyan Foundation",
    desc: "Directing foundational education outreach, youth skill development, and community learning programs.",
    icon: Award,
  },
  {
    title: "Coordinator (RNS Charitable Society)",
    subtitle: "RNS Charitable Society",
    desc: "Coordinating student educational welfare, scholarship facilitation, and youth empowerment initiatives.",
    icon: Users,
  },
];

const expertiseColors: Record<string, string> = {
  "Computer Science": "bg-blue-50 text-blue-700 border-blue-100",
  Python:            "bg-emerald-50 text-emerald-700 border-emerald-100",
  Django:            "bg-green-50 text-green-700 border-green-100",
  IoT:               "bg-violet-50 text-violet-700 border-violet-100",
  "C++":             "bg-red-50 text-red-700 border-red-100",
  "Power BI":        "bg-yellow-50 text-yellow-700 border-yellow-100",
  DBMS:              "bg-amber-50 text-amber-700 border-amber-100",
};

export function AboutSection({ professor }: AboutSectionProps) {
  const [showMore, setShowMore] = useState(false);
  const [showAllDisciplines, setShowAllDisciplines] = useState(false);

  // Desktop shows 4 roles; mobile hides roles beyond index 2 via CSS (hidden sm:flex)
  const mobileInitialCount = 2;
  const displayedRoles = showMore ? rolesDisplay : rolesDisplay.slice(0, 4);

  return (
    <section id="about" className="relative scroll-mt-20 py-2 sm:py-4" aria-label="About Dr. Abhishek Gupta">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10 sm:mb-12"
        >
          <span className="text-[0.72rem] font-bold tracking-[0.15em] text-indigo-700 uppercase mb-2.5 inline-block px-3 py-1 rounded-full ios-glass-pill">
            Profile & Leadership
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-950 tracking-tight mb-3">
            About Dr. Abhishek Gupta
          </h2>
          <div className="max-w-4xl mx-auto mb-3">
            <p className="text-xs sm:text-[0.82rem] font-semibold text-indigo-900 bg-indigo-50/85 border border-indigo-200/80 rounded-2xl px-4 py-2.5 shadow-xs leading-relaxed text-center">
              Placement Head &bull; Academician &bull; Academic Counsellor (IGNOU) &bull; Technical Consultant (Amar Ekta News) &bull; Advisor (DPIMS Medical College) &bull; HOD Edu Dept (Sanjivni Samaj Kalyan Foundation) &bull; Coordinator (RNS Charitable Society)
            </p>
          </div>
          <p className="text-sm sm:text-base text-zinc-500 max-w-2xl mx-auto leading-relaxed">
            Bridging deep computational science, higher education pedagogy, and career placement mentorship.
          </p>
        </motion.div>

        {/* Primary Row: Bio Card (3 cols) + Expertise Card (2 cols) */}
        <div className="grid lg:grid-cols-5 gap-6 sm:gap-8 items-start">

          {/* Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3 ios-glass-card rounded-[28px] p-6 sm:p-9 shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 mb-6 pb-6 border-b border-black/[0.06]">
                <div className="relative w-18 h-18 sm:w-22 sm:h-22 rounded-2xl overflow-hidden border-2 border-white shadow-md shrink-0 bg-indigo-50">
                  <Image
                    src={professor.photo}
                    alt={`${professor.name} portrait`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 640px) 72px, 88px"
                  />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[0.72rem] font-bold text-indigo-700 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-2">
                    <Users size={12} />
                    Academic & Leadership Profile
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">
                    Educator, Placement Leader & Technology Strategist
                  </h3>
                </div>
              </div>

              <div className="space-y-3.5 text-zinc-600 text-sm sm:text-[0.92rem] leading-relaxed">
                <p>
                  <strong className="text-zinc-900">Dr. Abhishek Gupta</strong> is an esteemed
                  academician, placement head, and educational leader associated with the{" "}
                  <strong className="text-zinc-900">New Delhi Institute of Management (NDIM)</strong>.
                  Throughout his academic career, he has seamlessly integrated core theoretical
                  disciplines with applied software systems and industry placement outcomes.
                </p>
                <p>
                  Serving across recognized leadership appointments as{" "}
                  <strong className="text-zinc-900">Placement Head</strong>,{" "}
                  <strong className="text-zinc-900">Academician</strong>,{" "}
                  <strong className="text-zinc-900">Academic Counsellor (IGNOU)</strong>,{" "}
                  <strong className="text-zinc-900">Technical Consultant (Amar Ekta News)</strong>,{" "}
                  <strong className="text-zinc-900">Advisor (DPIMS Medical College)</strong>,{" "}
                  <strong className="text-zinc-900">HOD Edu Dept (Sanjivni Samaj Kalyan Foundation)</strong>, and{" "}
                  <strong className="text-zinc-900">Coordinator (RNS Charitable Society)</strong>,{" "}
                  Dr. Gupta actively prepares students for technological excellence while contributing peer-reviewed research in IEEE and Scopus.
                </p>
              </div>

              {/* Roles grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 pt-5 border-t border-black/[0.06]">
                {displayedRoles.map((role, idx) => {
                  const Icon = role.icon;
                  // On mobile: hide roles beyond mobileInitialCount when collapsed
                  const hiddenOnMobile = !showMore && idx >= mobileInitialCount;
                  return (
                    <div
                      key={role.title}
                      className={`flex gap-3 items-start p-3 rounded-2xl bg-white/50 border border-white/80 hover:bg-white/80 transition-colors${
                        hiddenOnMobile ? " hidden sm:flex" : ""
                      }`}
                    >
                      <div className="w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-100/70 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon size={15} className="text-indigo-600" />
                      </div>
                      <div>
                        <p className="font-bold text-zinc-900 text-[0.82rem] leading-tight mb-0.5">
                          {role.title}
                        </p>
                        {role.subtitle && (
                          <p className="text-[0.7rem] font-semibold text-indigo-600 mb-1">
                            {role.subtitle}
                          </p>
                        )}
                        <p className="text-zinc-500 text-[0.73rem] leading-snug">{role.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {!showMore && (
              <div className="mt-4 pt-3 border-t border-black/[0.04] flex items-center justify-between">
                <span className="text-[0.75rem] text-zinc-400 font-medium">
                  <span className="sm:hidden">2 of 7 roles</span>
                  <span className="hidden sm:inline">Showing 4 of 7 appointments</span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowMore(true)}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1 transition-colors"
                >
                  <span>View All 7</span>
                  <ChevronDown size={13} />
                </button>
              </div>
            )}
          </motion.div>

          {/* Expertise Card (sidebar) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2 ios-glass-card rounded-[28px] p-6 sm:p-9 shadow-md flex flex-col justify-between"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-[0.72rem] font-bold text-indigo-700 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-4 self-start">
                Areas of Expertise
              </span>

              <h3 className="text-xl font-bold text-zinc-900 tracking-tight mb-1.5">Core Disciplines</h3>
              <p className="text-zinc-500 text-[0.84rem] mb-4 leading-relaxed">
                Domains taught, researched, and mentored by Dr. Abhishek Gupta.
              </p>

              {/* Compact Pill View (Default) vs Detailed List (Read More) */}
              {!showAllDisciplines ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {professor.expertise.map((domain) => (
                      <span
                        key={domain.id}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-200/80 bg-white/80 text-zinc-800 text-xs font-semibold shadow-2xs"
                      >
                        <span
                          className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{ background: domain.color }}
                        />
                        {domain.name}
                      </span>
                    ))}
                  </div>

                  {/* Compact Education & Profile Links Summary */}
                  <div className="pt-3.5 border-t border-zinc-100 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-zinc-700 font-semibold">
                      <GraduationCap size={15} className="text-indigo-600 shrink-0" />
                      <span className="truncate">M.Tech (CSE) &bull; MCA (CS)</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <a
                        href="https://orcid.org/0009-0000-9701-246X"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[0.7rem] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/70 hover:bg-emerald-100 transition-colors"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                        ORCID ↗
                      </a>
                      <a
                        href="https://www.youtube.com/@CodecraftGen"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[0.7rem] font-semibold px-2.5 py-1 rounded-full bg-red-50 text-red-800 border border-red-200/70 hover:bg-red-100 transition-colors"
                      >
                        <YouTubeIcon className="w-3 h-3 text-red-600" />
                        YouTube ↗
                      </a>
                      <a
                        href="https://www.linkedin.com/in/dr-abhishek-gupta-80620720/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[0.7rem] font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200/70 hover:bg-blue-100 transition-colors"
                      >
                        <LinkedInIcon className="w-3 h-3 text-blue-600" />
                        LinkedIn ↗
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <div className="space-y-2 flex-1">
                    {professor.expertise.map((domain) => (
                      <div
                        key={domain.id}
                        className="flex items-center gap-3 p-2.5 sm:p-3 rounded-xl border border-zinc-100 bg-zinc-50/60 hover:bg-white hover:border-zinc-200 transition-all duration-200 cursor-default"
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ background: domain.color }}
                        />
                        <span className="font-semibold text-zinc-900 text-[0.84rem] flex-1">
                          {domain.name}
                        </span>
                        <span
                          className={`text-[0.68rem] font-semibold px-2 py-0.5 rounded-full border ${
                            expertiseColors[domain.name] ?? "bg-zinc-50 text-zinc-600 border-zinc-200"
                          }`}
                        >
                          {domain.category === "programming" && "Programming"}
                          {domain.category === "database" && "Database"}
                          {domain.category === "iot" && "IoT"}
                          {domain.category === "analytics" && "Analytics"}
                          {domain.category === "cs" && "Core CS"}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Verified Education & Affiliation stamps */}
                  <div className="mt-5 pt-4 border-t border-zinc-100 space-y-2.5">
                    <div className="flex items-start gap-2.5 bg-zinc-50 rounded-xl p-2.5 border border-zinc-200/80">
                      <GraduationCap size={17} className="text-indigo-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-zinc-900 text-[0.8rem] leading-tight">
                          M.Tech (CSE) &bull; Arni University
                        </p>
                        <p className="text-zinc-500 text-[0.7rem] mt-0.5">
                          MCA (CS) &bull; Dr. A.P.J. Abdul Kalam Technical University (AKTU)
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-emerald-50/60 border border-emerald-200/70 text-[0.72rem]">
                      <span className="font-semibold text-emerald-900 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                        ORCID: 0009-0000-9701-246X
                      </span>
                      <a
                        href="https://orcid.org/0009-0000-9701-246X"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-emerald-700 hover:text-emerald-900 hover:underline"
                      >
                        Verify ↗
                      </a>
                    </div>

                    <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-red-50/60 border border-red-200/70 text-[0.72rem]">
                      <span className="font-semibold text-red-900 flex items-center gap-1.5">
                        <YouTubeIcon className="w-3.5 h-3.5 text-red-600" />
                        YouTube Channel
                      </span>
                      <a
                        href="https://www.youtube.com/@CodecraftGen"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-red-700 hover:text-red-900 hover:underline"
                      >
                        @CodecraftGen ↗
                      </a>
                    </div>

                    <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-blue-50/60 border border-blue-200/70 text-[0.72rem]">
                      <span className="font-semibold text-blue-900 flex items-center gap-1.5">
                        <LinkedInIcon className="w-3.5 h-3.5 text-blue-600" />
                        LinkedIn Profile
                      </span>
                      <a
                        href="https://www.linkedin.com/in/dr-abhishek-gupta-80620720/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-blue-700 hover:text-blue-900 hover:underline"
                      >
                        Dr. Abhishek Gupta ↗
                      </a>
                    </div>
                  </div>
                </>
              )}

              {/* Read More / Show Less Toggle */}
              <div className="mt-4 pt-3 border-t border-zinc-100">
                <button
                  type="button"
                  onClick={() => setShowAllDisciplines((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer"
                  aria-expanded={showAllDisciplines}
                >
                  {showAllDisciplines ? (
                    <>
                      <span>Show Less</span>
                      <ChevronUp size={14} />
                    </>
                  ) : (
                    <>
                      <span>Read More</span>
                      <ChevronDown size={14} />
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Interactive Show More / Show Less Toggle Button */}
        <div className="flex items-center justify-center mt-8">
          <button
            type="button"
            onClick={() => setShowMore(!showMore)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/95 hover:bg-white text-zinc-900 font-semibold text-xs border border-black/[0.08] shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:shadow-lg active:scale-95 transition-all duration-200 group cursor-pointer"
            aria-expanded={showMore}
          >
            {showMore ? (
              <ChevronUp size={14} className="text-indigo-600 group-hover:-translate-y-0.5 transition-transform" />
            ) : (
              <ChevronDown size={14} className="text-indigo-600 group-hover:translate-y-0.5 transition-transform" />
            )}
            <span>
              {showMore ? "Show Less" : "Show More"}
            </span>
            {!showMore && (
              <span className="hidden sm:inline text-[0.68rem] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full font-bold border border-indigo-100">
                Recruiters &bull; Editorial Service
              </span>
            )}
          </button>
        </div>

        {/* Expandable Extended Section (Campus Placements & Editorial) */}
        <AnimatePresence>
          {showMore && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8 mt-8"
            >
              {/* Campus Placement Leadership & Corporate Recruiter Network */}
              <div className="ios-glass-card rounded-[28px] p-6 sm:p-8 shadow-md">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-black/[0.06]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600">
                      <Briefcase size={18} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-zinc-900 leading-tight">
                        Campus Placement Leadership & Corporate Connect
                      </h3>
                      <p className="text-xs text-zinc-500">
                        Head of Placement Cell &bull; New Delhi Institute of Management (NDIM - BBA & BCA)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[0.7rem] font-bold text-emerald-800 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3 py-1">
                      Active Placement Cell
                    </span>
                    <span className="text-[0.7rem] font-bold text-blue-800 bg-blue-500/10 border border-blue-500/20 rounded-full px-3 py-1">
                      1,700+ LinkedIn Network
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                    As Placement Cell Head at NDIM, Dr. Abhishek Gupta actively bridges the gap between academic curricula and corporate expectations — spearheading campus recruitment drives, industry-readiness bootcamps, and institutional memorandums of understanding (MoU).
                  </p>

                  {/* Recruiter Brands Grid */}
                  <div className="pt-2">
                    <span className="text-[0.7rem] font-bold uppercase tracking-wider text-zinc-400 block mb-2.5">
                      Featured Campus Recruitment Partners & Placement Drives
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Teleperformance",
                        "Paytm",
                        "Grant Thornton",
                        "Eternal Zomato",
                        "Concentrix",
                        "Kotak Life Insurance",
                        "Pathkind Labs",
                        "Bajaj Capital",
                        "Muthoot Finance",
                        "Kalve & Co Entertainment",
                        "Symbiosis SOES (Skill MoU)",
                        "T.I.M.E. Group (Career Partner)",
                        "Yakult (Industrial Immersion)",
                      ].map((partner) => (
                        <span
                          key={partner}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-800 bg-white/80 hover:bg-white border border-zinc-200/80 px-3.5 py-1.5 rounded-full shadow-xs transition-colors"
                        >
                          <Building2 size={13} className="text-indigo-600" />
                          {partner}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Highlighted Initiatives */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
                    <div className="p-3 rounded-2xl bg-zinc-50/80 border border-zinc-100">
                      <p className="text-xs font-bold text-zinc-900 mb-0.5">Resume & Grooming</p>
                      <p className="text-[0.72rem] text-zinc-500">
                        Structured workshops conducted in collaboration with T.I.M.E. Group.
                      </p>
                    </div>
                    <div className="p-3 rounded-2xl bg-zinc-50/80 border border-zinc-100">
                      <p className="text-xs font-bold text-zinc-900 mb-0.5">Inclusive Drives</p>
                      <p className="text-[0.72rem] text-zinc-500">
                        Dedicated campus drives supporting female candidate placement & leadership.
                      </p>
                    </div>
                    <div className="p-3 rounded-2xl bg-zinc-50/80 border border-zinc-100">
                      <p className="text-xs font-bold text-zinc-900 mb-0.5">Experiential Learning</p>
                      <p className="text-[0.72rem] text-zinc-500">
                        Industrial visits to real manufacturing & tech plants like Yakult.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Editorial Board, Peer Review & Academic Recognitions */}
              <div className="ios-glass-card rounded-[28px] p-6 sm:p-8 shadow-md">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-black/[0.06]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600">
                      <Award size={18} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-zinc-900 leading-tight">
                        Editorial Leadership & Scholarly Service
                      </h3>
                      <p className="text-xs text-zinc-500">
                        Global journal editorial boards, IEEE peer review, and governmental certifications
                      </p>
                    </div>
                  </div>
                  <span className="self-start sm:self-auto text-[0.7rem] font-bold text-amber-800 bg-amber-500/10 border border-amber-500/20 rounded-full px-3 py-1">
                    Scopus & Web of Science Indexed
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/* Elsevier Editorial Board */}
                  <div className="p-4 rounded-2xl bg-white/60 border border-white/90 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-2 h-2 rounded-full bg-amber-500" />
                        <span className="text-[0.7rem] font-bold text-amber-700 uppercase tracking-wider">
                          Editorial Board Member
                        </span>
                      </div>
                      <h4 className="font-bold text-zinc-900 text-[0.92rem] leading-snug">
                        Results in Engineering
                      </h4>
                      <p className="text-xs text-zinc-600 mt-1">
                        Elsevier &bull; ScienceDirect platform
                      </p>
                    </div>
                    <div className="mt-3 pt-3 border-t border-black/[0.04] flex flex-wrap gap-1.5 text-[0.68rem] font-medium text-zinc-500">
                      <span className="bg-zinc-100 px-2 py-0.5 rounded-full">Scopus Indexed</span>
                      <span className="bg-zinc-100 px-2 py-0.5 rounded-full">Web of Science</span>
                    </div>
                  </div>

                  {/* Innovation Ambassador */}
                  <div className="p-4 rounded-2xl bg-white/60 border border-white/90 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        <span className="text-[0.7rem] font-bold text-emerald-700 uppercase tracking-wider">
                          Government of India Certification
                        </span>
                      </div>
                      <h4 className="font-bold text-zinc-900 text-[0.92rem] leading-snug">
                        Innovation Ambassador (IA)
                      </h4>
                      <p className="text-xs text-zinc-600 mt-1">
                        MoE&apos;s Innovation Cell & AICTE &bull; Calendar Year 2025–26
                      </p>
                    </div>
                    <div className="mt-3 pt-3 border-t border-black/[0.04] flex flex-wrap gap-1.5 text-[0.68rem] font-medium text-zinc-500">
                      <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">IIC Upskilling Certified</span>
                    </div>
                  </div>

                  {/* Peer Reviewer & Session Chair */}
                  <div className="p-4 rounded-2xl bg-white/60 border border-white/90 shadow-sm flex flex-col justify-between md:col-span-2 lg:col-span-1">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-2 h-2 rounded-full bg-blue-500" />
                        <span className="text-[0.7rem] font-bold text-blue-700 uppercase tracking-wider">
                          Peer Review & Conference Chair
                        </span>
                      </div>
                      <h4 className="font-bold text-zinc-900 text-[0.92rem] leading-snug">
                        IEEE Conferences & Session Chair
                      </h4>
                      <p className="text-xs text-zinc-600 mt-1">
                        Reviewer: IEEE ICCSC-2026, IEEE IC3ECSBHI-2026, ICICI-2026. Session Chair: PTEMS-2026.
                      </p>
                    </div>
                    <div className="mt-3 pt-3 border-t border-black/[0.04] flex flex-wrap gap-1.5 text-[0.68rem] font-medium text-zinc-500">
                      <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">IEEE CIS Sponsored</span>
                      <span className="bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full">Session Chair</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Show Less Bottom Anchor */}
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowMore(false);
                    const el = document.getElementById("about");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 hover:text-zinc-950 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <ChevronUp size={14} className="text-indigo-600" />
                  <span>Show Less</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

