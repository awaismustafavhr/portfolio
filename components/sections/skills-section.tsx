"use client";

import {
  forwardRef,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ForwardedRef,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import {
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode,
  GitBranch,
  Globe,
  Layout,
  Monitor,
  MonitorSmartphone,
  Network,
  Palette,
  Send,
  Server,
  Smartphone,
  Sparkles,
  Terminal,
  Zap,
  Gauge,
} from "lucide-react";
import {
  SiAngular,
  SiExpress,
  SiFigma,
  SiFlutter,
  SiGithub,
  SiHtml5,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { SectionHeading } from "./section-heading";
import {
  type Skill,
  type SkillCategory,
  marqueeTechnologies,
  skillCategories,
  skills,
} from "@/data/skills";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 className="h-5 w-5" />,
  Zap: <Zap className="h-5 w-5" />,
  FileCode: <FileCode className="h-5 w-5" />,
  Layout: <Layout className="h-5 w-5" />,
  Sparkles: <Sparkles className="h-5 w-5" />,
  Globe: <Globe className="h-5 w-5" />,
  Server: <Server className="h-5 w-5" />,
  Cpu: <Cpu className="h-5 w-5" />,
  Database: <Database className="h-5 w-5" />,
  Network: <Network className="h-5 w-5" />,
  GitBranch: <GitBranch className="h-5 w-5" />,
  Cloud: <Cloud className="h-5 w-5" />,
  Terminal: <Terminal className="h-5 w-5" />,
  Send: <Send className="h-5 w-5" />,
  Palette: <Palette className="h-5 w-5" />,
  Smartphone: <Smartphone className="h-5 w-5" />,
  Monitor: <Monitor className="h-5 w-5" />,
};

const brandIconMap: Record<string, IconType> = {
  "React.js": SiReact,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  Angular: SiAngular,
  "HTML5 / CSS3": SiHtml5,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  MongoDB: SiMongodb,
  Flutter: SiFlutter,
  "Git & GitHub": SiGithub,
  Supabase: SiSupabase,
  Postman: SiPostman,
  "UI/UX Design": SiFigma,
};

const LEVELS = [
  { min: 85, label: "Expert" },
  { min: 75, label: "Advanced" },
  { min: 0, label: "Proficient" },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;
const tabSpring = { type: "spring", stiffness: 380, damping: 32 } as const;

const categoryIconMap: Record<SkillCategory, React.ReactNode> = {
  All: <Sparkles className="h-3 w-3" />,
  Frontend: <Layout className="h-3 w-3" />,
  Backend: <Server className="h-3 w-3" />,
  "Mobile & Tools": <GitBranch className="h-3 w-3" />,
  Design: <Palette className="h-3 w-3" />,
};

export function SkillsSection() {
  const [skillCategory, setSkillCategory] = useState<SkillCategory>("All");
  const [columns, setColumns] = useState(1);
  const [canHover, setCanHover] = useState(false);
  const [hasRevealed, setHasRevealed] = useState(false);
  const skillsRef = useRef<HTMLUListElement | null>(null);
  const tabsScrollRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const skillsInView = useInView(skillsRef, { once: true, amount: 0.15 });
  const reduceMotion = useReducedMotion();

  const filteredSkills = useMemo(
    () =>
      skillCategory === "All"
        ? skills
        : skills.filter((skill) => skill.category === skillCategory),
    [skillCategory],
  );

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateLayout = () => {
      setColumns(window.innerWidth >= 1280 ? 4 : window.innerWidth >= 640 ? 2 : 1);
      setCanHover(pointerQuery.matches && !reduceMotion);
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);
    pointerQuery.addEventListener("change", updateLayout);
    return () => {
      window.removeEventListener("resize", updateLayout);
      pointerQuery.removeEventListener("change", updateLayout);
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (skillsInView) setHasRevealed(true);
  }, [skillsInView]);

  useEffect(() => {
    const activeTab = tabRefs.current[skillCategories.indexOf(skillCategory)];
    activeTab?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "nearest",
      inline: "nearest",
    });
  }, [reduceMotion, skillCategory]);

  const getCategoryCount = (category: SkillCategory) => {
    if (category === "All") return skills.length;
    return skills.filter((s) => s.category === category).length;
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % skillCategories.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + skillCategories.length) % skillCategories.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = skillCategories.length - 1;
    else return;

    event.preventDefault();
    setSkillCategory(skillCategories[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section className="section-shell relative py-24 md:py-32" id="skills">
      {/* Background elements */}
      <div className="section-grid-bg opacity-25" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="section-orb absolute right-[-100px] top-[10%] h-[380px] w-[380px] bg-accent-cyan/15"
          style={{ animationDuration: "17s" }}
        />
        <div
          className="section-orb section-orb-alt absolute left-[-80px] bottom-[5%] h-[340px] w-[340px] bg-accent-purple/16"
          style={{ animationDelay: "3s", animationDuration: "19s" }}
        />
      </div>

      <div className="container-shell relative">
        <SectionHeading
          eyebrow="TECHNICAL EXPERTISE"
          title="Skills & Technologies"
          subtitle="Modern web technologies, frameworks, and engineering practices I use to craft high-performance applications with precision."
        />

        <motion.div
          className="mx-auto mt-12 w-full max-w-[1200px]"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          transition={{ duration: reduceMotion ? 0.2 : 0.6, ease }}
          viewport={{ once: true, amount: 0.2 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <div
            aria-label="Skill categories"
            className="skills-tabs-shell mx-auto w-fit max-w-full rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 shadow-glass backdrop-blur-xl"
            ref={tabsScrollRef}
            role="tablist"
          >
            <div className="skills-tabs-track flex w-max items-center gap-1">
              {skillCategories.map((category, index) => {
                const isActive = skillCategory === category;

                return (
                  <button
                    aria-controls="skills-panel"
                    aria-selected={isActive}
                    className={cn(
                      "group relative inline-flex h-11 shrink-0 snap-center items-center justify-center gap-2 rounded-xl px-3 text-[11px] font-semibold uppercase tracking-[0.13em] text-slate-300 transition-colors focus-ring min-[640px]:gap-1 min-[640px]:px-1.5 min-[640px]:text-[10px] min-[640px]:tracking-[0.08em] min-[900px]:gap-2 min-[900px]:px-4 min-[900px]:text-[11px] min-[900px]:tracking-[0.16em]",
                      isActive ? "text-white" : "hover:bg-white/[0.07] hover:text-white",
                    )}
                    id={`skills-tab-${index}`}
                    key={category}
                    onClick={() => setSkillCategory(category)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    ref={(element) => {
                      tabRefs.current[index] = element;
                    }}
                    role="tab"
                    tabIndex={isActive ? 0 : -1}
                    type="button"
                  >
                    {isActive && (
                      <motion.span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple shadow-md shadow-accent-purple/20"
                        layoutId={reduceMotion ? undefined : "skills-active-pill"}
                        transition={reduceMotion ? { duration: 0.2 } : tabSpring}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2 min-[640px]:gap-1">
                      <span aria-hidden="true" className="flex h-4 w-4 items-center justify-center">
                        {categoryIconMap[category]}
                      </span>
                      <span>{category}</span>
                      <span
                        className={cn(
                          "flex h-5 min-w-5 items-center justify-center rounded-lg bg-white/10 px-1 text-[10px] font-bold tabular-nums text-slate-300 transition-colors",
                          isActive && "bg-white/20 text-white",
                        )}
                      >
                        {getCategoryCount(category)}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        <p aria-live="polite" className="sr-only">
          Showing {filteredSkills.length} {skillCategory === "All" ? "" : `${skillCategory} `}
          {filteredSkills.length === 1 ? "skill" : "skills"}
        </p>

        <div className="skills-grid-reserve mx-auto mt-10 w-full max-w-[1200px]">
          <motion.ul
            aria-labelledby={`skills-tab-${skillCategories.indexOf(skillCategory)}`}
            className="skills-grid grid grid-cols-1 gap-6 min-[640px]:grid-cols-2 min-[1280px]:grid-cols-4"
            id="skills-panel"
            ref={skillsRef}
            role="tabpanel"
            style={{ gridAutoRows: "minmax(340px, 1fr)" }}
            tabIndex={0}
          >
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill, index) => {
                const remainder = filteredSkills.length % columns;
                const firstOfLastRow = remainder > 0 && index === filteredSkills.length - remainder;
                const gridColumnStart =
                  firstOfLastRow && columns > remainder ? columns - remainder + 1 : undefined;

                return (
                  <SkillCard
                    canHover={canHover}
                    key={skill.name}
                    layoutEnabled={!reduceMotion}
                    reduceMotion={reduceMotion}
                    revealDelay={hasRevealed ? Math.min(index * 0.04, 0.28) : (index % columns) * 0.07}
                    skill={skill}
                    style={gridColumnStart ? { gridColumnStart } : undefined}
                    visible={skillsInView}
                  />
                );
              })}
            </AnimatePresence>
          </motion.ul>
        </div>

        {/* Marquee Banner */}
        <div className="mt-24 relative">
          <div className="glass-panel relative overflow-hidden rounded-3xl border-white/[0.08] p-6 sm:p-7">
            {/* Top accent line */}
            <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-purple/40 to-transparent" />
            <div className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-accent-purple/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-accent-cyan/10 blur-3xl" />

            <div className="relative mb-5 flex flex-col items-center gap-2.5 sm:flex-row sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="accent-gradient-animated flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-md">
                  <Gauge className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-heading text-[15px] font-bold text-white">Tech Stack Overview</p>
                  <p className="text-[11px] text-text-muted">Core tools &amp; technologies I work with daily</p>
                </div>
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                {["Expert", "Advanced", "Proficient"].map((level) => (
                  <span key={level} className="flex items-center gap-1.5 rounded-full border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-text-secondary">
                    <span className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      level === "Expert" && "bg-emerald-400",
                      level === "Advanced" && "bg-accent-cyan",
                      level === "Proficient" && "bg-accent-purple",
                    )} />
                    {level}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative space-y-3">
              {/* Soft edge fades */}
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0f0f1a] via-[#0f0f1a]/80 to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0f0f1a] via-[#0f0f1a]/80 to-transparent" />
              <MarqueeRow items={marqueeTechnologies} reverse={false} />
              <MarqueeRow items={[...marqueeTechnologies].reverse()} reverse />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type SkillCardProps = {
  skill: Skill;
  canHover: boolean;
  reduceMotion: boolean | null;
  layoutEnabled: boolean;
  revealDelay: number;
  visible: boolean;
  style?: React.CSSProperties;
};

const SkillCard = forwardRef<HTMLLIElement, SkillCardProps>(function SkillCard(
  {
  skill,
  canHover,
  reduceMotion,
  layoutEnabled,
  revealDelay,
  visible,
  style,
  },
  forwardedRef,
) {
  const cardRef = useRef<HTMLLIElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const pointerSpotRef = useRef({ x: "50%", y: "50%" });
  const progress = useMotionValue(0);
  const progressScale = useTransform(progress, [0, 100], [0, 1]);
  const roundedProgress = useTransform(progress, (value) => Math.round(value));
  const barInView = useInView(cardRef, { once: true, amount: 0.25 });
  const level = LEVELS.find((item) => skill.level >= item.min);

  if (!level) {
    throw new RangeError(`No proficiency level is configured for ${skill.name}`);
  }

  useEffect(() => {
    if (reduceMotion) {
      progress.set(skill.level);
      return;
    }

    if (!barInView) return;
    const controls = animate(progress, skill.level, {
      delay: 0.2,
      duration: 1.2,
      ease: "easeOut",
    });
    return () => controls.stop();
  }, [barInView, progress, reduceMotion, skill.level]);

  useEffect(
    () => () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    },
    [],
  );

  const handlePointerMove = (event: PointerEvent<HTMLLIElement>) => {
    if (!canHover || event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    pointerSpotRef.current = {
      x: `${((event.clientX - bounds.left) / bounds.width) * 100}%`,
      y: `${((event.clientY - bounds.top) / bounds.height) * 100}%`,
    };
    if (frameRef.current !== null) return;
    frameRef.current = requestAnimationFrame(() => {
      card.style.setProperty("--skill-spot-x", pointerSpotRef.current.x);
      card.style.setProperty("--skill-spot-y", pointerSpotRef.current.y);
      frameRef.current = null;
    });
  };

  const BrandIcon = brandIconMap[skill.name];
  const icon = BrandIcon ? (
    <BrandIcon aria-hidden="true" className="h-5 w-5" />
  ) : skill.name === "Responsive Web Design" ? (
    <MonitorSmartphone aria-hidden="true" className="h-5 w-5" />
  ) : (
    iconMap[skill.icon] ?? <Code2 className="h-5 w-5" />
  );
  const proficiencyColor =
    level.label === "Expert"
      ? "border-emerald-400/25 bg-emerald-400/[0.09] text-emerald-400"
      : level.label === "Advanced"
        ? "border-accent-cyan/25 bg-accent-cyan/[0.09] text-accent-cyan"
        : "border-accent-purple/25 bg-accent-purple/[0.09] text-accent-purple";

  const setCardElement = (element: HTMLLIElement | null) => {
    cardRef.current = element;
    assignForwardedRef(forwardedRef, element);
  };

  return (
    <motion.li
      animate={visible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
      className="skills-card border-gradient group/skill glass-panel relative flex min-h-[340px] h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-glass backdrop-blur-xl"
      exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.96, transition: { duration: 0.18 } }}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 20, scale: reduceMotion ? 1 : 0.98 }}
      layout={layoutEnabled ? "position" : false}
      onPointerMove={handlePointerMove}
      ref={setCardElement}
      style={style}
      transition={{
        opacity: { duration: reduceMotion ? 0.2 : 0.5, delay: revealDelay, ease },
        y: { duration: reduceMotion ? 0.2 : 0.5, delay: revealDelay, ease },
        scale: { duration: reduceMotion ? 0.2 : 0.3, delay: revealDelay, ease },
        layout: layoutEnabled ? tabSpring : { duration: 0.2 },
      }}
      whileHover={canHover ? { y: -6 } : undefined}
      whileTap={!canHover && !reduceMotion ? { scale: 0.98 } : undefined}
    >
      <span aria-hidden="true" className="skills-card-spotlight pointer-events-none absolute inset-0 opacity-0" />

      <div className="relative z-10 flex min-h-12 items-center justify-between gap-3">
        <span className="skills-icon-box flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-cyan to-accent-purple text-white shadow-md">
          <span aria-hidden="true">{icon}</span>
        </span>
        <span
          className={cn(
            "shrink-0 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em]",
            proficiencyColor,
          )}
        >
          {level.label}
        </span>
      </div>

      <div className="relative z-10 mt-4">
        <h3 className="text-balance font-heading text-lg font-semibold leading-snug text-white">
          {skill.name}
        </h3>
        <p className="mt-1 flex items-center gap-2 text-xs font-medium text-slate-400">
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-accent-cyan to-accent-purple" />
          {skill.category}
        </p>
      </div>

      <p className="relative z-10 mt-3 text-pretty text-sm leading-[1.6] text-slate-300">
        {skill.description}
      </p>

      <div className="relative z-10 mt-auto shrink-0 pt-5">
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
            Proficiency
          </span>
          <span className="tabular-nums text-sm font-bold text-accent-cyan">
            {reduceMotion ? (
              skill.level
            ) : (
              <motion.span>{roundedProgress}</motion.span>
            )}
            <span className="text-[11px] font-semibold text-slate-400">%</span>
          </span>
        </div>
        <div
          aria-label={`${skill.name} proficiency ${skill.level} percent`}
          aria-valuemax={100}
          aria-valuemin={0}
          aria-valuenow={skill.level}
          className="skills-progress-track relative h-1.5 w-full overflow-hidden rounded-full bg-white/10"
          role="progressbar"
        >
          <motion.div
            className="skills-progress-fill relative h-full origin-left rounded-full bg-gradient-to-r from-accent-cyan to-accent-purple"
            style={{ scaleX: reduceMotion ? skill.level / 100 : progressScale }}
          >
            <span aria-hidden="true" className="skills-progress-glow absolute -right-2 -top-1 h-3.5 w-5 rounded-full bg-cyan-300/80 opacity-40 blur-md" />
            <span aria-hidden="true" className="skills-progress-sweep absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0" />
          </motion.div>
        </div>
      </div>
    </motion.li>
  );
});

function assignForwardedRef<T>(ref: ForwardedRef<T>, value: T | null) {
  if (typeof ref === "function") ref(value);
  else if (ref) ref.current = value;
}

function MarqueeRow({ items, reverse }: { items: string[]; reverse: boolean }) {
  const duplicated = [...items, ...items, ...items];

  return (
    <div className="overflow-hidden py-1">
      <div
        className={cn(
          "flex min-w-max gap-3",
          reverse ? "animate-marqueeRight" : "animate-marqueeLeft",
        )}
        style={{ animationDuration: reverse ? "36s" : "30s" }}
      >
        {duplicated.map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="group glass-panel flex h-[42px] items-center gap-3 rounded-xl border-white/[0.08] px-4.5 text-xs transition-all duration-300 hover:border-accent-cyan/30 hover:bg-white/[0.04]"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg accent-gradient-animated text-white shadow-sm">
              <span className="font-heading text-[10px] font-bold">
                {item.slice(0, 2).toUpperCase()}
              </span>
            </span>
            <span className="font-medium text-white/90 transition-colors group-hover:text-white">
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
