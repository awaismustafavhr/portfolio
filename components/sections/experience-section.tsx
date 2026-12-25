"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { BriefcaseBusiness, CalendarDays, ChevronRight } from "lucide-react";
import { experiences } from "@/data/experience";
import { useCursorSpotlight } from "@/lib/use-cursor-spotlight";
import { SectionHeading } from "./section-heading";

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 35%"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="section-shell relative py-24 md:py-28" id="experience">
      <div className="section-grid-bg opacity-22" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="section-orb absolute right-[-100px] top-[5%] h-[380px] w-[380px] bg-accent-blue/14" />
        <div className="section-orb section-orb-alt absolute bottom-[10%] left-[-90px] h-[340px] w-[340px] bg-accent-purple/13" />
      </div>

      <div className="container-shell relative w-[min(1200px,calc(100%-2rem))]">
        <SectionHeading
          eyebrow="MY JOURNEY"
          reduceMotion={Boolean(reduceMotion)}
          title="Experience"
          subtitle="Onsite development experience and project work building web applications."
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
              stroke="url(#experience-timeline-gradient)"
              strokeLinecap="round"
              strokeWidth="3"
            />
            <defs>
              <linearGradient id="experience-timeline-gradient" x1="0%" x2="0%" y1="0%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="50%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
          </svg>

          <div className="grid grid-cols-1 gap-7 [grid-auto-rows:1fr] md:gap-9">
            {experiences.map((item, index) => (
              <ExperienceTimelineCard
                index={index}
                item={item}
                key={`${item.company}-${item.role}`}
                reduceMotion={Boolean(reduceMotion)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceTimelineCard({
  item,
  index,
  reduceMotion,
}: {
  item: (typeof experiences)[number];
  index: number;
  reduceMotion: boolean;
}) {
  const onPointerMove = useCursorSpotlight(!reduceMotion);

  return (
    <div className="relative flex pl-12 sm:pl-16">
      <span
        aria-hidden="true"
        className="absolute left-[5px] top-8 flex h-6 w-6 items-center justify-center rounded-full border border-accent-purple/40 bg-background shadow-[0_0_24px_rgba(139,92,246,0.24)]"
      >
        <span className="h-2.5 w-2.5 rounded-full accent-gradient" />
      </span>
      <motion.article
        className="timeline-card group relative flex h-full w-full flex-col overflow-hidden rounded-[24px] border-gradient glass-panel glass-hover border border-white/[0.08] p-6 shadow-xl sm:p-8 md:p-9"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
        onPointerMove={onPointerMove}
        transition={{ duration: reduceMotion ? 0.2 : 0.55, delay: reduceMotion ? 0 : index * 0.1, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.2 }}
        whileHover={reduceMotion ? undefined : { y: -4 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <span aria-hidden="true" className="timeline-spotlight pointer-events-none absolute inset-0 opacity-0" />

        <div className="relative z-10 flex h-full flex-col">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex min-w-0 items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-cyan to-accent-purple text-white shadow-lg">
                <BriefcaseBusiness aria-hidden="true" className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="font-heading text-xl font-semibold leading-snug text-white sm:text-2xl">
                  {item.company}
                </h3>
                <p className="mt-1 text-sm font-medium text-cyan-200 sm:text-base">{item.role}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 sm:justify-end">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-300">
                <CalendarDays aria-hidden="true" className="h-4 w-4 text-cyan-300" />
                {item.date}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent-purple/25 bg-accent-purple/[0.1] px-3.5 py-2 text-xs font-semibold text-violet-200">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full accent-gradient" />
                {item.type}
              </span>
            </div>
          </div>

          <div className="my-6 h-px bg-gradient-to-r from-accent-cyan/25 via-white/10 to-accent-purple/25" />

          <ul className="space-y-3">
            {item.summary.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-7 text-slate-300">
                <ChevronRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-cyan-300" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label={`${item.company} technologies`}>
            {item.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-300"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </motion.article>
    </div>
  );
}
