"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Award, BookOpen, Calendar, CheckCircle2, GraduationCap, Star } from "lucide-react";
import { education } from "@/data/education";
import { useCursorSpotlight } from "@/lib/use-cursor-spotlight";
import { SectionHeading } from "./section-heading";

export function EducationSection() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 35%"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="section-shell relative py-24 md:py-28" id="education">
      <div className="section-grid-bg opacity-22" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="section-orb absolute left-[-110px] top-[8%] h-[370px] w-[370px] bg-accent-cyan/13" />
        <div className="section-orb section-orb-alt absolute bottom-[6%] right-[-90px] h-[350px] w-[350px] bg-accent-purple/13" />
      </div>

      <div className="container-shell relative w-[min(1200px,calc(100%-2rem))]">
        <SectionHeading
          eyebrow="MY BACKGROUND"
          reduceMotion={Boolean(reduceMotion)}
          title="Education"
          subtitle="My academic foundation in software engineering at COMSATS University Islamabad, Vehari Campus."
        />

        <div className="relative mx-auto mt-12 max-w-5xl md:mt-16" ref={timelineRef}>
          <svg
            aria-hidden="true"
            className="absolute bottom-0 left-[15px] top-0 h-full w-4 overflow-visible"
            preserveAspectRatio="none"
            viewBox="0 0 16 1000"
          >
            <line
              x1="8"
              y1="0"
              x2="8"
              y2="1000"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="2"
            />
            <motion.path
              d="M8 0 L8 1000"
              fill="none"
              pathLength={reduceMotion ? 1 : pathLength}
              stroke="url(#education-timeline-gradient)"
              strokeLinecap="round"
              strokeWidth="3"
            />
            <defs>
              <linearGradient id="education-timeline-gradient" x1="0%" x2="0%" y1="0%" y2="100%">
                <stop offset="0%" stopColor="#06B6D4" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
          </svg>

          <div className="space-y-8 md:space-y-10">
            {education.map((item, index) => (
              <EducationTimelineCard key={`${item.institution}-${item.degree}`} item={item} index={index} reduceMotion={Boolean(reduceMotion)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EducationTimelineCard({
  item,
  index,
  reduceMotion,
}: {
  item: (typeof education)[number];
  index: number;
  reduceMotion: boolean;
}) {
  const onPointerMove = useCursorSpotlight(!reduceMotion);

  return (
    <div className="relative pl-12 sm:pl-16">
      <span
        aria-hidden="true"
        className="absolute left-[5px] top-8 flex h-6 w-6 items-center justify-center rounded-full border border-accent-cyan/40 bg-background shadow-[0_0_24px_rgba(6,182,212,0.24)]"
      >
        <span className="h-2.5 w-2.5 rounded-full accent-gradient" />
      </span>
      <motion.article
        className="timeline-card group relative overflow-hidden rounded-[24px] border-gradient glass-panel glass-hover border border-white/[0.08] p-6 shadow-xl sm:p-8 md:p-10"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
        onPointerMove={onPointerMove}
        transition={{ duration: reduceMotion ? 0.2 : 0.55, delay: reduceMotion ? 0 : index * 0.08, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.2 }}
        whileHover={reduceMotion ? undefined : { y: -4 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <span aria-hidden="true" className="timeline-spotlight pointer-events-none absolute inset-0 opacity-0" />

        <div className="relative z-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex min-w-0 items-start gap-4 sm:gap-5">
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-accent-cyan to-accent-purple text-sm font-bold text-white shadow-lg sm:h-14 sm:w-14">
                <span aria-hidden="true" className="absolute inset-0 bg-white/10" />
                <span className="relative">{item.initials}</span>
              </div>
              <div className="min-w-0">
                <span className="inline-flex items-center gap-2 rounded-full border border-accent-cyan/25 bg-accent-cyan/[0.08] px-3 py-1.5 text-xs font-semibold text-cyan-200">
                  <GraduationCap aria-hidden="true" className="h-4 w-4" />
                  {item.level} degree
                </span>
                <h3 className="mt-4 font-heading text-xl font-semibold leading-snug text-white sm:text-2xl">
                  {item.degree}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-300 sm:text-base">{item.institution}</p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2 sm:flex-col sm:items-end">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-300">
                <Calendar aria-hidden="true" className="h-4 w-4 text-cyan-300" />
                {item.range}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent-purple/25 bg-accent-purple/[0.1] px-3.5 py-2 text-xs font-semibold text-violet-200">
                <Star aria-hidden="true" className="h-4 w-4" />
                {item.grade}
              </span>
            </div>
          </div>

          <div className="my-7 h-px bg-gradient-to-r from-accent-cyan/25 via-white/10 to-accent-purple/25" />

          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
                <BookOpen aria-hidden="true" className="h-4 w-4 text-cyan-300" />
                Academic highlights
              </h4>
              <ul className="space-y-3">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 text-sm leading-7 text-slate-300">
                    <CheckCircle2 aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-cyan-300" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
                <Award aria-hidden="true" className="h-4 w-4 text-violet-300" />
                Coursework
              </h4>
              <ul className="flex flex-wrap gap-2">
                {item.coursework.map((course) => (
                  <li
                    key={course}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs leading-4 text-slate-300"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
