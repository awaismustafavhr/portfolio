"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award, ArrowUpRight, CalendarDays } from "lucide-react";
import { SiCoursera, SiFreecodecamp, SiUdemy } from "react-icons/si";
import type { IconType } from "react-icons";
import { certifications } from "@/data/site";
import { useCursorSpotlight } from "@/lib/use-cursor-spotlight";
import { SectionHeading } from "./section-heading";

const issuerIcons: Record<string, IconType> = {
  coursera: SiCoursera,
  udemy: SiUdemy,
  freecodecamp: SiFreecodecamp,
};

const newestFirstCertifications = [...certifications].sort(
  (first, second) => second.dateTime.localeCompare(first.dateTime),
);

export function CertificatesSection() {
  const reduceMotion = Boolean(useReducedMotion());
  const hasVerificationLinks = newestFirstCertifications.some((item) => item.verifyUrl);

  return (
    <section className="section-shell relative py-24 md:py-28" id="certificates">
      <div className="section-grid-bg opacity-22" aria-hidden="true" />
      <div className="container-shell relative w-[min(1200px,calc(100%-2rem))]">
        <SectionHeading
          eyebrow="MY LEARNING"
          reduceMotion={reduceMotion}
          title="Certificates"
          subtitle="Courses and certificates listed in my portfolio."
        />

        <ul
          className={`certificate-list border-gradient glass-panel relative mt-12 overflow-hidden rounded-[24px] border border-white/[0.08] shadow-xl lg:mt-16 ${
            hasVerificationLinks ? "certificate-list--verified" : ""
          }`}
        >
          {newestFirstCertifications.map((certificate, index) => (
            <CertificateRow
              certificate={certificate}
              hasVerificationLinks={hasVerificationLinks}
              index={index}
              key={`${certificate.issuer}-${certificate.title}`}
              reduceMotion={reduceMotion}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

function CertificateRow({
  certificate,
  hasVerificationLinks,
  index,
  reduceMotion,
}: {
  certificate: (typeof certifications)[number];
  hasVerificationLinks: boolean;
  index: number;
  reduceMotion: boolean;
}) {
  const onPointerMove = useCursorSpotlight(!reduceMotion);
  const Icon = issuerIcons[certificate.issuer.toLowerCase()] ?? Award;

  return (
    <motion.li
      className={`certificate-row group relative grid min-h-24 grid-cols-[48px_minmax(0,1fr)] items-center gap-x-3 gap-y-3 px-4 py-5 sm:gap-x-5 sm:px-8 sm:py-6 ${
        hasVerificationLinks
          ? "sm:grid-cols-[56px_minmax(0,1fr)_140px_140px]"
          : "sm:grid-cols-[56px_minmax(0,1fr)_140px]"
      }`}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
      onPointerMove={onPointerMove}
      transition={{
        duration: reduceMotion ? 0.2 : 0.45,
        delay: reduceMotion ? 0 : index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{ once: true, amount: 0.2 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <span
        aria-hidden="true"
        className="certificate-row-spotlight pointer-events-none absolute inset-0 opacity-0"
      />
      <span
        aria-hidden="true"
        className="certificate-row-accent pointer-events-none absolute bottom-3 left-0 top-3 w-[2px] origin-center scale-y-0 rounded-full bg-gradient-to-b from-accent-cyan to-accent-purple"
      />

      <span className="certificate-icon relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-cyan to-accent-purple text-white shadow-lg sm:h-14 sm:w-14">
        <Icon aria-hidden="true" className="h-6 w-6" />
      </span>

      <div className="relative z-10 min-w-0">
        <h3 className="text-base font-semibold leading-6 text-white sm:text-lg">
          {certificate.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-cyan-200">{certificate.issuer}</p>
      </div>

      <div className="certificate-meta relative z-10 col-start-2 flex min-w-0 items-center justify-between gap-3 sm:contents">
        <time
          className="inline-flex min-w-0 items-center gap-2 text-sm text-slate-400 sm:col-start-3 sm:row-start-1 sm:justify-end"
          dateTime={certificate.dateTime}
        >
          <CalendarDays aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-300" />
          <span>{certificate.date}</span>
        </time>

        {certificate.verifyUrl ? (
          <a
            aria-label={`Verify ${certificate.title} from ${certificate.issuer}`}
            className="certificate-verify inline-flex min-h-10 shrink-0 items-center justify-end gap-1.5 rounded-lg px-2 text-sm font-semibold text-slate-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:col-start-4 sm:row-start-1 sm:w-[140px] sm:px-3"
            href={certificate.verifyUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            Verify
            <ArrowUpRight aria-hidden="true" className="certificate-verify-arrow h-4 w-4" />
          </a>
        ) : null}
      </div>
    </motion.li>
  );
}
