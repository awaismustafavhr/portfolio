"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate as animateValue,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  Code2,
  Download,
  Facebook,
  Github,
  Linkedin,
  Mail,
  Twitter,
  type LucideIcon,
} from "lucide-react";
import { ParticlesBackground } from "@/components/ui/particles-background";
import { useSmoothScroll } from "@/components/ui/smooth-scroll-provider";
import { heroRoles, RESUME_FILE, socialLinks } from "@/data/site";
import { useTypewriter } from "@/hooks/useTypewriter";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const heroContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.13, delayChildren: 0.1 },
  },
};

const lowerFadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const lowerFadeOnly = {
  hidden: { opacity: 0, y: 0 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const lowerSequence = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const statGridSequence = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const socialIconSequence = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const socialIconVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.85 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const socialIconFadeOnly = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const socialIconMap: Record<string, LucideIcon> = {
  github: Github,
  facebook: Facebook,
  x: Twitter,
  linkedin: Linkedin,
  mail: Mail,
};

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();
  const typedRole = useTypewriter({ words: heroRoles });
  const reduceMotion = useReducedMotion();

  return (
    <section className="section-shell relative min-h-screen pt-28" id="home">
      {/* Hero-specific grid overlay */}
      <div className="section-grid-bg" />

      {/* Hero accent orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="section-orb absolute left-[8%] top-[22%] h-[360px] w-[360px] bg-accent-purple/25"
          style={{ animationDuration: "16s" }}
        />
        <div
          className="section-orb section-orb-alt absolute right-[6%] top-[18%] h-[320px] w-[320px] bg-accent-cyan/20"
          style={{ animationDelay: "2s", animationDuration: "18s" }}
        />
        <div
          className="section-orb absolute left-1/2 bottom-[5%] h-[420px] w-[420px] -translate-x-1/2 bg-accent-blue/12"
          style={{ animationDelay: "3.5s", animationDuration: "20s" }}
        />
      </div>

      <ParticlesBackground />

      <div className="container-shell relative flex min-h-[calc(100vh-7rem)] flex-col items-center justify-center py-16 text-center">
        <motion.div
          animate="visible"
          className="relative z-10 flex w-full max-w-5xl flex-col items-center"
          initial="hidden"
          variants={heroContainer}
        >
          {/* Status pill with glow */}
          <motion.div variants={fadeUp} className="mb-8">
            <div className="group relative">
              <div className="absolute -inset-1 rounded-full accent-gradient opacity-0 blur transition-opacity duration-500 group-hover:opacity-30" />
              <div className="glass-panel relative inline-flex items-center gap-3 rounded-full border-white/[0.12] px-5 py-2.5 text-[13px]">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                <span className="font-medium text-text-secondary">Available for Work</span>
                <span className="hidden h-4 w-px bg-white/10 sm:block" />
                <span className="hidden items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-gradient sm:inline-flex">
                  <Code2 className="h-3 w-3" />
                  MERN Stack
                </span>
              </div>
            </div>
          </motion.div>

          {/* Greeting */}
          <motion.p
            variants={fadeUp}
            className="mb-4 font-body text-[17px] text-text-secondary md:text-[19px]"
          >
            Hello, I&apos;m
          </motion.p>

          {/* Name with decorative glow */}
          <motion.div variants={fadeUp} className="relative w-full">
            <div className="pointer-events-none absolute -inset-10 mx-auto h-[200px] w-[90%] max-w-4xl rounded-full bg-gradient-to-r from-accent-purple/20 via-accent-cyan/15 to-accent-pink/15 blur-3xl opacity-60" />
            <h1 className="relative font-heading text-[44px] font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-[56px] md:text-[84px] lg:text-[96px]">
              <span className="inline-block bg-clip-text text-transparent" style={{
                backgroundImage: "linear-gradient(180deg, #ffffff 0%, #f1f5f9 50%, #cbd5e1 100%)",
                WebkitBackgroundClip: "text",
              }}>
                Awais
              </span>
              <br className="sm:hidden" />
              <span className="text-gradient sm:ml-4">Mustafa</span>
            </h1>
          </motion.div>

          {/* Typewriter role */}
          <motion.div
            variants={fadeUp}
            className="mt-6 flex min-h-[3rem] items-center justify-center font-heading text-[22px] font-semibold sm:text-[28px] md:text-[40px] md:leading-tight"
          >
            <span className="text-gradient">{typedRole}</span>
            {!reduceMotion && (
              <span
                className="ml-1.5 inline-block h-[1em] w-[3px] rounded-sm"
                style={{
                  background: "linear-gradient(180deg, #a78bfa, #22d3ee)",
                  animation: "blink 1s step-end infinite",
                }}
              />
            )}
          </motion.div>

          <motion.div
            className="mt-8 flex w-full max-w-[640px] flex-col items-center pb-16"
            initial="hidden"
            variants={lowerSequence}
            viewport={{ once: true, amount: 0.25 }}
            whileInView="visible"
          >
            <motion.p
              className="w-full text-balance text-[15px] leading-[1.7] text-text-secondary sm:text-base md:text-[17px]"
              variants={reduceMotion ? lowerFadeOnly : lowerFadeUp}
            >
              I build fast, polished web apps with the MERN stack and Flutter —{" "}
              <span className="hero-lower-gradient-text">clean code</span>,{" "}
              <span className="hero-lower-gradient-text">thoughtful design</span>, and interfaces people
              actually enjoy using.
            </motion.p>

            <motion.div
              className="mt-12 grid w-full grid-cols-3 gap-4 sm:gap-5"
              variants={statGridSequence}
            >
              <HeroStatCard label="Years Experience" value={1} suffix="+" index={0} />
              <HeroStatCard label="Projects Built" value={5} suffix="+" index={1} />
              <HeroStatCard label="Platforms" value="Web + Mobile" index={2} />
            </motion.div>

            <motion.div
              className="mt-10 flex w-full flex-col items-center justify-center gap-4 min-[480px]:flex-row"
              variants={reduceMotion ? lowerFadeOnly : lowerFadeUp}
            >
              <MagneticWorkButton reduceMotion={reduceMotion} onClick={() => scrollTo("#projects")} />
              <DownloadResumeButton reduceMotion={reduceMotion} />
            </motion.div>

            <motion.div
              className="mt-10 flex w-full flex-col items-center"
              variants={reduceMotion ? lowerFadeOnly : lowerFadeUp}
            >
              <motion.div
                className="flex w-full items-center justify-center gap-3"
                variants={reduceMotion ? lowerFadeOnly : lowerFadeUp}
              >
                <span className="h-px w-10 bg-gradient-to-r from-transparent to-accent-cyan/60 sm:w-16" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-text-secondary">
                  Connect
                </span>
                <span className="h-px w-10 bg-gradient-to-l from-transparent to-accent-purple/60 sm:w-16" />
              </motion.div>

              <motion.div
                className="mt-5 flex flex-wrap items-center justify-center gap-3"
                variants={socialIconSequence}
              >
                {socialLinks.map((item) => {
                  const Icon = socialIconMap[item.icon];
                  const label =
                    item.icon === "mail" ? "Email Awais Mustafa" : `${item.label} profile`;

                  return (
                    <motion.a
                      key={item.label}
                      aria-label={label}
                      className="group/social relative flex h-12 w-12 items-center justify-center rounded-[18px] border border-white/10 bg-white/[0.03] text-text-secondary shadow-glass backdrop-blur-xl transition-colors duration-200 hover:border-accent-cyan/40 hover:text-accent-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      href={item.href}
                      rel="noopener noreferrer"
                      target="_blank"
                      variants={reduceMotion ? socialIconFadeOnly : socialIconVariants}
                      whileHover={reduceMotion ? undefined : { y: -4, scale: 1.1 }}
                      whileTap={reduceMotion ? undefined : { scale: 0.95 }}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-px rounded-[18px] opacity-0 shadow-[0_0_0_1px_rgba(6,182,212,0.45),0_0_24px_rgba(6,182,212,0.2)] transition-opacity duration-200 group-hover/social:opacity-100 group-focus-visible/social:opacity-100"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-background-secondary px-2 py-1 text-[10px] font-medium text-text-primary opacity-0 shadow-glass transition-opacity duration-200 group-hover/social:opacity-100 group-focus-visible/social:opacity-100"
                      >
                        {item.label}
                      </span>
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </motion.a>
                  );
                })}
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function HeroStatCard({
  label,
  value,
  suffix = "",
  index,
}: {
  label: string;
  value: number | string;
  suffix?: string;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.55 });
  const reduceMotion = useReducedMotion();
  const targetValue = typeof value === "number" ? value : null;
  const [count, setCount] = useState(targetValue ?? 0);

  useEffect(() => {
    if (targetValue === null || !isInView || reduceMotion) return;

    setCount(0);
    const controls = animateValue(0, targetValue, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (current) => setCount(Math.round(current)),
    });

    return () => controls.stop();
  }, [isInView, reduceMotion, targetValue]);

  const updateSpotlight = (event: React.PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    event.currentTarget.style.setProperty("--spotlight-x", `${x}%`);
    event.currentTarget.style.setProperty("--spotlight-y", `${y}%`);
  };

  return (
    <motion.article
      aria-label={`${targetValue === null ? value : `${value}${suffix}`} ${label}`}
      className="group/stat relative h-full rounded-2xl"
      variants={reduceMotion ? lowerFadeOnly : lowerFadeUp}
      whileHover={reduceMotion ? undefined : { y: -6, scale: 1.02 }}
    >
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
        className="hero-stat-card relative flex h-full min-h-[112px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] px-2 py-4 text-center shadow-glass backdrop-blur-xl sm:px-3"
        onPointerMove={updateSpotlight}
        ref={cardRef}
        transition={
          reduceMotion
            ? undefined
            : { duration: 6, ease: "easeInOut", repeat: Infinity, delay: index * 0.45 }
        }
      >
        <span
          aria-hidden="true"
          className="hero-stat-spotlight pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover/stat:opacity-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-accent-cyan/20 via-accent-purple/10 to-transparent opacity-0 transition-opacity duration-300 group-hover/stat:opacity-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />
        <span className="hero-lower-gradient-text relative z-10 font-heading text-[clamp(0.72rem,2.8vw,1.5rem)] font-bold leading-tight">
          {targetValue === null
            ? value
            : `${reduceMotion ? targetValue : count}${suffix}`}
        </span>
        <span className="relative z-10 mt-2 text-[9px] font-semibold uppercase leading-tight tracking-[0.18em] text-text-secondary sm:text-[11px] sm:tracking-[0.2em]">
          {label}
        </span>
      </motion.div>
    </motion.article>
  );
}

function MagneticWorkButton({
  reduceMotion,
  onClick,
}: {
  reduceMotion: boolean | null;
  onClick: () => void;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 16, mass: 0.2 });
  const springY = useSpring(y, { stiffness: 180, damping: 16, mass: 0.2 });

  const moveWithPointer = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (
      reduceMotion ||
      event.pointerType !== "mouse" ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 12);
    y.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 12);
  };

  const resetPointer = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      className="btn-primary hero-cta-primary hero-work-button focus-ring group relative flex h-14 min-w-[200px] items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-accent-cyan to-accent-purple px-6 text-sm font-semibold text-white shadow-glow max-[479px]:w-full"
      onClick={onClick}
      onPointerLeave={resetPointer}
      onPointerMove={moveWithPointer}
      style={{ x: springX, y: springY }}
      type="button"
      whileHover={reduceMotion ? undefined : { scale: 1.02 }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
    >
      <span
        aria-hidden="true"
        className="hero-button-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[160%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />
      <span className="relative z-10">View My Work</span>
      <ArrowRight
        aria-hidden="true"
        className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
      />
    </motion.button>
  );
}

function DownloadResumeButton({ reduceMotion }: { reduceMotion: boolean | null }) {
  const iconVariants = {
    rest: { y: 0 },
    hover: reduceMotion
      ? { y: 0 }
      : { y: [0, 3, 0], transition: { duration: 0.8, ease: "easeInOut", repeat: Infinity } },
  };

  return (
    <motion.a
      className="border-gradient hero-download-border focus-ring group relative flex h-14 min-w-[200px] items-center justify-center gap-2.5 overflow-hidden rounded-full border border-white/10 bg-white/[0.03] px-6 text-sm font-semibold text-white shadow-glass backdrop-blur-xl transition-colors duration-200 hover:bg-white/[0.07] max-[479px]:w-full"
      download={RESUME_FILE}
      href={`/${RESUME_FILE}`}
      initial="rest"
      variants={{ rest: { scale: 1 }, hover: { scale: reduceMotion ? 1 : 1.02 } }}
      whileHover="hover"
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
    >
      <motion.span
        aria-hidden="true"
        className="relative z-10 flex h-5 w-5 items-center justify-center"
        variants={iconVariants}
      >
        <Download className="h-4 w-4" />
      </motion.span>
      <span className="relative z-10">Download CV</span>
    </motion.a>
  );
}
