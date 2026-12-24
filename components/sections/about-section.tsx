"use client";

import { useEffect, useRef, useState, type PointerEvent, type CSSProperties } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  BriefcaseBusiness,
  Download,
  GraduationCap,
  Sparkles,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import {
  SiExpress,
  SiFlutter,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { SectionHeading } from "./section-heading";
import { RESUME_FILE, stats } from "@/data/site";
import { useCounter } from "@/hooks/useCounter";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

const revealUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
};

const revealFade = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease },
  },
};

const revealProfile = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease },
  },
};

const staggerBlocks = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const staggerTiles = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const revealTile = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease },
  },
};

const staggerChips = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04 } },
};

const infoTiles: Array<{
  label: string;
  value: string;
  icon: LucideIcon;
  status?: boolean;
}> = [
  { label: "Stack", value: "MERN + Flutter", icon: Terminal },
  { label: "Status", value: "Open to Work · Freelance", icon: BriefcaseBusiness, status: true },
  { label: "Degree", value: "BS Software Eng.", icon: GraduationCap },
  { label: "Focus", value: "Web + Mobile Apps", icon: Sparkles },
];

const techStack = [
  { label: "React.js", icon: SiReact, color: "#61DAFB" },
  { label: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  { label: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { label: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
  { label: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { label: "Express.js", icon: SiExpress, color: "#FFFFFF" },
  { label: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { label: "Flutter", icon: SiFlutter, color: "#54C5F8" },
];

export function AboutSection() {
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [finePointer, setFinePointer] = useState(false);
  const reduceMotion = useReducedMotion();
  const statsInView = useInView(statsRef, { once: true, amount: 0.3 });

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updatePointerCapability = () => setFinePointer(pointerQuery.matches);
    updatePointerCapability();
    pointerQuery.addEventListener("change", updatePointerCapability);

    return () => {
      pointerQuery.removeEventListener("change", updatePointerCapability);
    };
  }, []);

  const canHover = finePointer && !reduceMotion;

  return (
    <section className="section-shell relative py-24 md:py-32" id="about">
      <div className="section-grid-bg opacity-20" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="section-orb section-orb-alt absolute -left-48 top-24 h-[440px] w-[440px] bg-accent-purple/12"
          style={{ animationDuration: "20s" }}
        />
        <div
          className="section-orb absolute -right-32 bottom-20 h-[380px] w-[380px] bg-accent-cyan/10"
          style={{ animationDelay: "3s", animationDuration: "17s" }}
        />
      </div>

      <div className="container-shell relative">
        <SectionHeading
          eyebrow="GET TO KNOW ME"
          title="About Me"
          subtitle="Software Engineering graduate and full-stack developer — committed to clean code, intentional design, and products that make a real impact."
        />

        <div className="border-gradient glass-panel mx-auto mt-16 w-full max-w-[1200px] rounded-[30px] border border-white/10 p-6 shadow-glass sm:p-8 lg:p-12">
          <div className="grid items-stretch gap-8 lg:grid-cols-[minmax(340px,360px)_minmax(0,1fr)] lg:gap-12">
            <motion.div
              className="mx-auto w-full max-w-[320px] lg:mx-0 lg:max-w-none"
              initial="hidden"
              variants={reduceMotion ? revealFade : revealProfile}
              viewport={{ once: true, amount: 0.2 }}
              whileInView="visible"
            >
              <ProfileCard canHover={canHover} reduceMotion={reduceMotion} />
            </motion.div>

            <motion.div
              className="flex min-w-0 flex-col gap-6 lg:h-full"
              initial="hidden"
              variants={staggerBlocks}
              viewport={{ once: true, amount: 0.2 }}
              whileInView="visible"
            >
              <motion.div
                className="glass-panel hero-stat-card relative rounded-2xl border border-white/10 bg-white/[0.03] p-7 shadow-glass backdrop-blur-xl sm:p-8"
                variants={reduceMotion ? revealFade : revealUp}
              >
                <p className="max-w-[65ch] text-pretty text-[16px] leading-[1.7] text-text-secondary md:text-[17px]">
                  With 1+ years of professional experience — including an onsite role at{" "}
                  <BioHighlight reduceMotion={reduceMotion}>CodeDesk Studio</BioHighlight> — I
                  have built and shipped production apps using JavaScript, React, Next.js, and
                  Node.js, collaborating across frontend and backend teams daily.
                </p>
                <p className="mt-4 max-w-[65ch] text-pretty text-[16px] leading-[1.7] text-text-secondary md:text-[17px]">
                  I am committed to continuous improvement, exploring new engineering patterns,
                  and delivering{" "}
                  <BioHighlight reduceMotion={reduceMotion}>
                    meaningful digital products
                  </BioHighlight>{" "}
                  that create real impact for users and businesses.
                </p>
              </motion.div>

              <InfoTiles canHover={canHover} reduceMotion={reduceMotion} />

              <motion.div
                className="flex items-center gap-3"
                variants={reduceMotion ? revealFade : revealUp}
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-text-secondary">
                  Tech I Work With
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-accent-cyan/70 via-accent-purple/50 to-transparent" />
              </motion.div>

              <motion.ul
                className="grid grid-cols-2 gap-3 min-[640px]:grid-cols-4"
                variants={staggerChips}
              >
                {techStack.map(({ label, icon: Icon, color }) => (
                  <motion.li
                    className="about-tech-chip group/chip glass-panel flex h-10 min-w-0 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-300 shadow-glass transition-colors focus-within:ring-2 focus-within:ring-accent-cyan/60 sm:text-[11px] sm:tracking-[0.18em]"
                    key={label}
                    style={{ "--tech-brand-color": color } as CSSProperties}
                    variants={reduceMotion ? revealFade : revealUp}
                    whileHover={canHover ? { y: -3 } : undefined}
                    whileTap={!finePointer && !reduceMotion ? { scale: 0.98 } : undefined}
                  >
                    <Icon aria-hidden="true" className="about-tech-icon h-4 w-4 shrink-0" />
                    <span className="min-w-0 text-center">{label}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" ref={statsRef}>
          {stats.map((item, index) => (
            <StatCard
              index={index}
              inView={statsInView}
              key={item.label}
              label={item.label}
              suffix={item.suffix}
              value={item.value}
              canHover={canHover}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProfileCard({
  canHover,
  reduceMotion,
}: {
  canHover: boolean;
  reduceMotion: boolean | null;
}) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 160, damping: 20, mass: 0.4 });
  const springRotateY = useSpring(rotateY, { stiffness: 160, damping: 20, mass: 0.4 });

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!canHover || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;

    rotateX.set(-offsetY * 12);
    rotateY.set(offsetX * 12);
    event.currentTarget.style.setProperty("--glare-x", `${(offsetX + 0.5) * 100}%`);
    event.currentTarget.style.setProperty("--glare-y", `${(offsetY + 0.5) * 100}%`);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div className="relative h-full" style={{ perspective: 1000 }}>
      <div
        aria-hidden="true"
        className={cn(
          "about-profile-glow pointer-events-none absolute -inset-8 rounded-[32px]",
          !reduceMotion && "about-profile-glow-active",
        )}
      />
      <motion.div
        className="group/profile about-profile-card relative flex h-full flex-col rounded-[26px] p-[2px]"
        onPointerLeave={resetTilt}
        onPointerMove={handlePointerMove}
        style={{ rotateX: springRotateX, rotateY: springRotateY, transformStyle: "preserve-3d" }}
        whileTap={!canHover && !reduceMotion ? { scale: 0.98 } : undefined}
      >
        <div className="about-profile-photo-wrap relative flex min-h-[420px] flex-1 overflow-hidden rounded-[24px]">
          <Image
            alt="Portrait of M. Awais Mustafa"
            className="about-profile-photo absolute inset-0 h-full w-full object-cover object-top"
            height={1100}
            loading="lazy"
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 320px, calc(100vw - 80px)"
            src="/images/profile-portrait.png"
            width={880}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
          />
          <div
            aria-hidden="true"
            className="about-profile-glare pointer-events-none absolute inset-0 opacity-0"
          />

          <div className="about-name-plate absolute inset-x-4 bottom-4 z-10 flex min-h-[88px] flex-col justify-center rounded-2xl border border-white/10 bg-black/40 px-5 py-4 shadow-glass backdrop-blur-md">
            <p className="font-heading text-base font-bold text-white">M. Awais Mustafa</p>
            <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-text-secondary">
              Full Stack Developer
            </p>
          </div>
        </div>

        <div className="pt-4">
          <ResumeDownloadButton canHover={canHover} reduceMotion={reduceMotion} />
        </div>
      </motion.div>
    </div>
  );
}

function ResumeDownloadButton({
  canHover,
  reduceMotion,
}: {
  canHover: boolean;
  reduceMotion: boolean | null;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 16, mass: 0.2 });
  const springY = useSpring(y, { stiffness: 180, damping: 16, mass: 0.2 });

  const moveWithPointer = (event: PointerEvent<HTMLAnchorElement>) => {
    if (!canHover || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 12);
    y.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 12);
  };

  const resetPointer = () => {
    x.set(0);
    y.set(0);
  };

  const iconVariants = {
    rest: { y: 0 },
    hover: canHover
      ? { y: [0, 3, 0], transition: { duration: 0.8, ease: "easeInOut", repeat: Infinity } }
      : { y: 0 },
  };

  return (
    <motion.a
      className="btn-primary hero-cta-primary hero-work-button focus-ring group relative flex h-14 w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-accent-cyan to-accent-purple px-5 text-sm font-semibold text-white shadow-glow"
      download={RESUME_FILE}
      href={`/${RESUME_FILE}`}
      initial="rest"
      onPointerLeave={resetPointer}
      onPointerMove={moveWithPointer}
      style={{ x: springX, y: springY }}
      variants={{ rest: { scale: 1 }, hover: { scale: canHover ? 1.02 : 1 } }}
      whileHover={canHover ? "hover" : undefined}
      whileTap={!canHover && !reduceMotion ? { scale: 0.98 } : !reduceMotion ? { scale: 0.97 } : undefined}
    >
      <span
        aria-hidden="true"
        className="hero-button-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[160%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />
      <motion.span
        aria-hidden="true"
        className="relative z-10 flex h-5 w-5 items-center justify-center"
        variants={iconVariants}
      >
        <Download className="h-4 w-4" />
      </motion.span>
      <span className="relative z-10">Download CV</span>
      <span className="relative z-10 rounded-md bg-white/[0.18] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
        PDF
      </span>
    </motion.a>
  );
}

function BioHighlight({
  children,
  reduceMotion,
}: {
  children: string;
  reduceMotion: boolean | null;
}) {
  return (
    <span className="relative inline-block font-semibold text-white">
      {children}
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gradient-to-r from-accent-cyan to-accent-purple"
        initial={{ scaleX: reduceMotion ? 1 : 0 }}
        transition={{ duration: 0.8, delay: 0.25, ease }}
        viewport={{ once: true }}
        whileInView={{ scaleX: 1 }}
      />
    </span>
  );
}

function InfoTiles({
  canHover,
  reduceMotion,
}: {
  canHover: boolean;
  reduceMotion: boolean | null;
}) {
  return (
    <motion.dl
      className="grid grid-cols-2 gap-4"
      variants={staggerTiles}
    >
      {infoTiles.map(({ label, value, icon: Icon, status }) => (
        <motion.div
          className="group/info group/stat hero-stat-card glass-panel relative flex min-h-[76px] min-w-0 items-center gap-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-3 shadow-glass backdrop-blur-xl transition-colors focus-within:ring-2 focus-within:ring-accent-cyan/50 max-[480px]:min-h-[132px] max-[480px]:flex-col max-[480px]:justify-center max-[480px]:gap-2 max-[480px]:text-center"
          key={label}
          onPointerMove={canHover ? updateTileSpotlight : undefined}
          variants={reduceMotion ? revealFade : revealTile}
          whileHover={canHover ? { y: -4 } : undefined}
          whileTap={!canHover && !reduceMotion ? { scale: 0.98 } : undefined}
        >
          <span
            aria-hidden="true"
            className="about-info-spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover/info:opacity-100"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
          />
          <span className="about-icon-box relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl accent-gradient-animated text-white shadow-glass transition-transform">
            <Icon aria-hidden="true" className="h-5 w-5" />
          </span>
          <span className="relative z-10 min-w-0 flex-1">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              {label}
            </dt>
            <dd className="mt-1 flex items-center gap-2 text-[12px] font-semibold leading-snug text-white/90 max-[480px]:justify-center">
              {status ? <span aria-hidden="true" className="about-status-dot shrink-0" /> : null}
              <span>{value}</span>
            </dd>
          </span>
        </motion.div>
      ))}
    </motion.dl>
  );
}

function updateTileSpotlight(event: PointerEvent<HTMLDivElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty(
    "--spotlight-x",
    `${((event.clientX - bounds.left) / bounds.width) * 100}%`,
  );
  event.currentTarget.style.setProperty(
    "--spotlight-y",
    `${((event.clientY - bounds.top) / bounds.height) * 100}%`,
  );
}

function StatCard({
  label,
  value,
  suffix,
  inView,
  index,
  canHover,
  reduceMotion,
}: {
  label: string;
  value: number;
  suffix: string;
  inView: boolean;
  index: number;
  canHover: boolean;
  reduceMotion: boolean | null;
}) {
  const count = useCounter(value, inView && !reduceMotion, 1500);
  const displayedCount = reduceMotion ? value : count;

  return (
    <motion.div
      className={cn(
        "about-stat-card glass-panel glass-hover border-gradient group/stat relative overflow-hidden rounded-2xl border border-white/[0.07] px-6 py-7 text-center",
        !reduceMotion && "about-stat-float",
      )}
      style={{ "--float-delay": `${index * -1.5}s` } as CSSProperties}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.55, delay: index * 0.09 }}
      viewport={{ once: true, amount: 0.4 }}
      onPointerMove={canHover ? updateTileSpotlight : undefined}
      whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      whileHover={!reduceMotion ? { y: -6 } : undefined}
    >
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-accent-cyan/[0.06] via-transparent to-accent-purple/[0.06] opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
      <div
        aria-hidden="true"
        className="hero-stat-spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/stat:opacity-100"
        onPointerMove={updateTileSpotlight}
      />
      <span className="pointer-events-none absolute left-3 top-3 h-1.5 w-1.5 rounded-full accent-gradient opacity-35 transition-opacity group-hover:opacity-90" />
      <span className="pointer-events-none absolute bottom-3 right-3 h-1.5 w-1.5 rounded-full accent-gradient opacity-35 transition-opacity group-hover:opacity-90" />

      <p className="relative font-heading text-[38px] font-bold leading-none tracking-tight text-gradient sm:text-[44px] md:text-5xl">
        {displayedCount}
        <span className="text-white/65">{inView ? suffix : ""}</span>
      </p>
      <p className="relative mt-3 text-[10px] font-bold uppercase tracking-[0.28em] text-text-muted">
        {label}
      </p>
    </motion.div>
  );
}
