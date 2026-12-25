"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarDays, ExternalLink, ImageOff, X } from "lucide-react";
import type { Certification } from "@/data/site";
import { certifications } from "@/data/site";
import { useCursorSpotlight } from "@/lib/use-cursor-spotlight";
import { SectionHeading } from "./section-heading";

export function CertificatesSection() {
  const reduceMotion = Boolean(useReducedMotion());
  const [selectedCertificate, setSelectedCertificate] = useState<Certification | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selectedCertificate) return;

    const trigger = triggerRef.current;
    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCertificate(null);
      } else if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      trigger?.focus();
    };
  }, [selectedCertificate]);

  const openLightbox = (certificate: Certification, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setSelectedCertificate(certificate);
  };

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

        <ul className="mt-12 grid auto-rows-fr grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {certifications.map((certificate, index) => (
            <CertificateCard
              certificate={certificate}
              index={index}
              key={certificate.title}
              onOpen={openLightbox}
              reduceMotion={reduceMotion}
            />
          ))}
        </ul>
      </div>

      {selectedCertificate?.image && typeof document !== "undefined"
        ? createPortal(
        <div
          aria-labelledby="certificate-lightbox-title"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedCertificate(null);
          }}
          onKeyDown={(event) => {
            if (event.key === "Tab") {
              event.preventDefault();
              closeButtonRef.current?.focus();
            }
          }}
          role="dialog"
        >
          <div className="relative flex h-[min(90vh,900px)] max-h-[90vh] w-full max-w-5xl flex-col rounded-2xl border border-white/10 bg-[#0a0a0f] p-3 shadow-2xl sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-4">
              <h2 className="min-w-0 text-sm font-semibold text-white sm:text-base" id="certificate-lightbox-title">
                {selectedCertificate.title}
              </h2>
              <button
                aria-label="Close certificate image"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                onClick={() => setSelectedCertificate(null)}
                ref={closeButtonRef}
                type="button"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
            <div className="relative min-h-0 flex-1">
              <Image
                alt={`${selectedCertificate.title}, issued by ${selectedCertificate.issuer}`}
                className="object-contain"
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1024px"
                src={selectedCertificate.image}
              />
            </div>
          </div>
        </div>,
        document.body,
      )
        : null}
    </section>
  );
}

function CertificateCard({
  certificate,
  index,
  reduceMotion,
  onOpen,
}: {
  certificate: Certification;
  index: number;
  reduceMotion: boolean;
  onOpen: (certificate: Certification, trigger: HTMLButtonElement) => void;
}) {
  const onPointerMove = useCursorSpotlight(!reduceMotion);

  return (
    <motion.li
      className="h-full"
      initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
      transition={{
        duration: reduceMotion ? 0.2 : 0.45,
        delay: reduceMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <article
        className="timeline-card group relative flex h-full flex-col overflow-hidden rounded-[24px] border-gradient glass-panel glass-hover border border-white/[0.08] p-5 shadow-xl sm:p-6"
        onPointerMove={onPointerMove}
      >
        <span aria-hidden="true" className="timeline-spotlight pointer-events-none absolute inset-0 opacity-0" />
        <div className="relative z-10 flex h-full flex-col">
          <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
            {certificate.image ? (
              <button
                aria-label={`View certificate image: ${certificate.title}`}
                className="absolute inset-0 block h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-inset"
                onClick={(event) => onOpen(certificate, event.currentTarget)}
                type="button"
              >
                <Image
                  alt={`${certificate.title}, issued by ${certificate.issuer}`}
                  className="object-contain p-2"
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  src={certificate.image}
                />
              </button>
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3 px-5 text-center text-slate-400">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-cyan-200">
                  <ImageOff aria-hidden="true" className="h-5 w-5" />
                </span>
                <p className="text-sm">Certificate image not provided</p>
              </div>
            )}
          </div>

          <div className="flex flex-1 flex-col">
            <p className="text-xs font-semibold text-cyan-200">{certificate.issuer}</p>
            <h3 className="mt-2 text-base font-semibold leading-6 text-white sm:text-lg">
              {certificate.title}
            </h3>
            <p className="mt-3 flex items-center gap-2 text-sm text-slate-300">
              <CalendarDays aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-300" />
              {certificate.date}
            </p>

            <div className="mt-auto border-t border-white/[0.08] pt-4">
              {certificate.verifyUrl ? (
                <a
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg text-sm font-semibold text-slate-300 transition-colors hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  href={certificate.verifyUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Verify
                  <ExternalLink aria-hidden="true" className="h-4 w-4" />
                </a>
              ) : (
                <p className="text-xs leading-5 text-slate-400">No verification link provided</p>
              )}
            </div>
          </div>
        </div>
      </article>
    </motion.li>
  );
}
