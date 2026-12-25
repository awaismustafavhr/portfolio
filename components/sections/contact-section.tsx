"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
  type PointerEvent,
} from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;
const inquiryChoices = ["Job offer", "Freelance project", "Just saying hi"] as const;
type InquiryType = (typeof inquiryChoices)[number];
type FieldName = "name" | "email" | "message";
type ContactValues = Record<FieldName | "company" | "inquiryType" | "website", string>;

const initialValues: ContactValues = {
  name: "",
  email: "",
  company: "",
  inquiryType: inquiryChoices[0],
  message: "",
  website: "",
};

const fields: Array<{ name: FieldName; label: string; required: true }> = [
  { name: "name", label: "Full Name", required: true },
  { name: "email", label: "Email Address", required: true },
  { name: "message", label: "Message", required: true },
];

function validateField(name: FieldName, value: string) {
  const trimmed = value.trim();
  if (!trimmed) {
    return name === "email" ? "Email address is required." : `${name === "name" ? "Name" : "Message"} is required.`;
  }
  if (name === "name" && trimmed.length < 2) return "Name must be at least 2 characters.";
  if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return "Enter a valid email address.";
  }
  if (name === "message" && trimmed.length < 10) return "Message must be at least 10 characters.";
  return "";
}

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<ContactValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const reduceMotion = useReducedMotion();
  const emailAddress = "awaismustafavhr@gmail.com";
  const reveal = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0.2 : 0.6, ease },
    },
  };
  const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updatePointer = () => setFinePointer(pointerQuery.matches);
    updatePointer();
    pointerQuery.addEventListener("change", updatePointer);
    return () => pointerQuery.removeEventListener("change", updatePointer);
  }, []);

  const updateValue = (name: keyof ContactValues, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    if (name === "name" || name === "email" || name === "message") {
      setErrors((current) => ({
        ...current,
        [name]: touched[name] ? validateField(name, value) : current[name],
      }));
    }
    if (status !== "sending") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = event.currentTarget.name as FieldName;
    if (!fields.some((field) => field.name === name)) return;
    setTouched((current) => ({ ...current, [name]: true }));
    setErrors((current) => ({ ...current, [name]: validateField(name, event.currentTarget.value) }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const nextErrors = fields.reduce<Partial<Record<FieldName, string>>>((result, field) => {
      result[field.name] = validateField(field.name, values[field.name]);
      return result;
    }, {});
    setErrors(nextErrors);
    setTouched({ name: true, email: true, message: true });

    if (Object.values(nextErrors).some(Boolean)) {
      const firstInvalid = fields.find((field) => nextErrors[field.name]);
      const invalidControl = formRef.current?.elements.namedItem(firstInvalid?.name ?? "name");
      if (invalidControl instanceof HTMLElement) invalidControl.focus();
      return;
    }

    setStatus("sending");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          company: values.company.trim(),
          inquiryType: values.inquiryType,
          message: values.message.trim(),
          website: values.website,
        }),
      });

      const result = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !result.success) {
        throw new Error(result.message || "We couldn't send your message. Please try again.");
      }

      setValues(initialValues);
      setErrors({});
      setTouched({});
      formRef.current?.reset();
      setStatus("success");
      setStatusMessage(result.message ?? "Message sent. Thanks for getting in touch!");
    } catch (error) {
      setStatus("error");
      setStatusMessage(
        error instanceof Error
          ? error.message
          : "We couldn't send your message. Please try again.",
      );
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.error("Unable to copy the contact email.", error);
    }
  };

  return (
    <section className="section-shell relative py-24 md:py-32" id="contact">
      <div className="section-grid-bg opacity-25" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="section-orb section-orb-alt absolute left-[-120px] top-[10%] h-[400px] w-[400px] bg-accent-cyan/13"
          style={{ animationDuration: "18s" }}
        />
        <div
          className="section-orb absolute right-[-100px] bottom-[8%] h-[380px] w-[380px] bg-accent-purple/13"
          style={{ animationDelay: "3s", animationDuration: "19s" }}
        />
      </div>

      <div className="container-shell relative">
        <SectionHeading
          eyebrow="LET'S BUILD"
          title="Get In Touch"
          subtitle="Have a project in mind, want to collaborate, or just want to say hello? My inbox is always open."
        />

        <motion.div
          className="mx-auto mt-12 grid w-full max-w-[1200px] gap-6 min-[1024px]:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] min-[1024px]:items-stretch min-[1024px]:gap-10"
          initial="hidden"
          variants={stagger}
          viewport={{ once: true, amount: 0.15 }}
          whileInView="visible"
        >
          <motion.div className="flex min-w-0 flex-col gap-4" variants={stagger}>
            <motion.article
              className="border-gradient glass-panel relative flex flex-1 flex-col overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] p-6 shadow-glass backdrop-blur-xl sm:p-8 min-[1024px]:p-10"
              variants={reveal}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent-cyan/10 blur-3xl"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-accent-purple/10 blur-3xl"
              />

              <span className="relative inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] px-3 py-2 text-xs font-semibold text-slate-200">
                <span aria-hidden="true" className="relative h-2 w-2 rounded-full bg-emerald-400" />
                Open to freelance &amp; full-time
              </span>
              <h3 className="relative mt-6 font-heading text-[26px] font-bold leading-[1.2] tracking-tight text-white sm:text-[30px] md:text-[34px]">
                Ready to create something{" "}
                <span className="text-gradient">truly exceptional</span>
              </h3>
              <p className="relative mt-4 text-pretty text-[15px] leading-[1.75] text-slate-300">
                I build web apps with the MERN stack and mobile apps with Flutter. Have a role or a
                project in mind? Tell me about it.
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                <p className="text-sm text-slate-400">
                  Typical response: <span className="font-semibold text-slate-300">within 24 hours</span>
                </p>
              </div>
            </motion.article>

            <motion.div className="grid auto-rows-fr gap-4" variants={stagger}>
              <ContactInfoCard
                icon={Mail}
                label="Email"
                value={emailAddress}
                href={`mailto:${emailAddress}`}
                reducedMotion={reduceMotion}
                onCopy={copyEmail}
                copied={copied}
                canHover={finePointer}
              />
              <ContactInfoCard
                icon={MapPin}
                label="Location"
                value="Vehari, Pakistan"
                reducedMotion={reduceMotion}
              />
              <ContactInfoCard
                icon={Linkedin}
                label="LinkedIn"
                value="Connect on LinkedIn"
                href="https://www.linkedin.com/in/muhammad-awais-mustafa-224956319/"
                external
                reducedMotion={reduceMotion}
                canHover={finePointer}
              />
            </motion.div>
          </motion.div>

          <motion.form
            ref={formRef}
            className="border-gradient glass-panel relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] p-6 shadow-glass backdrop-blur-xl sm:p-8 min-[1024px]:p-10"
            onSubmit={handleSubmit}
            noValidate
            variants={reveal}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-accent-purple/10 blur-3xl"
            />
            <div className="relative">
              <div className="mb-7">
                <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-300">
                  <Send aria-hidden="true" className="h-4 w-4 text-accent-cyan" />
                  Contact Form
                </span>
                <h4 className="font-heading text-2xl font-bold tracking-tight text-white">
                  Send a Message
                </h4>
              </div>

              <div className="grid gap-5 min-[640px]:grid-cols-2">
                <ContactField
                  label="Full Name"
                  name="name"
                  value={values.name}
                  placeholder="Your full name"
                  autoComplete="name"
                  error={errors.name}
                  onChange={(value) => updateValue("name", value)}
                  onBlur={handleBlur}
                />
                <ContactField
                  label="Email Address"
                  name="email"
                  type="email"
                  value={values.email}
                  placeholder="you@example.com"
                  autoComplete="email"
                  error={errors.email}
                  onChange={(value) => updateValue("email", value)}
                  onBlur={handleBlur}
                />
              </div>

              <div className="mt-5">
                <ContactField
                  label="Company / Brand (optional)"
                  name="company"
                  value={values.company}
                  placeholder="Company or project name"
                  autoComplete="organization"
                  required={false}
                  error=""
                  onChange={(value) => updateValue("company", value)}
                />
              </div>

              <fieldset className="mt-5">
                <legend className="mb-2 block text-xs font-semibold text-slate-400">
                  What&apos;s this about?
                </legend>
                <div className="flex flex-wrap gap-2">
                  {inquiryChoices.map((choice) => (
                    <label className="cursor-pointer" key={choice}>
                      <input
                        checked={values.inquiryType === choice}
                        className="peer sr-only"
                        name="inquiryType"
                        onChange={(event: ChangeEvent<HTMLInputElement>) =>
                          updateValue("inquiryType", event.target.value as InquiryType)
                        }
                        type="radio"
                        value={choice}
                      />
                      <span className="inline-flex min-h-10 items-center rounded-full border border-white/10 bg-white/[0.03] px-4 text-sm text-slate-300 transition-colors peer-checked:border-accent-cyan/50 peer-checked:bg-accent-cyan/10 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-accent-cyan/70">
                        {choice}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-5">
                <ContactField
                  label="Message"
                  name="message"
                  value={values.message}
                  placeholder={messagePlaceholder(values.inquiryType)}
                  multiline
                  autoComplete="off"
                  required
                  error={errors.message}
                  onChange={(value) => updateValue("message", value)}
                  onBlur={handleBlur}
                />
              </div>

              <div className="contact-honeypot" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  autoComplete="off"
                  id="contact-website"
                  name="website"
                  onChange={(event) => updateValue("website", event.target.value)}
                  tabIndex={-1}
                  value={values.website}
                />
              </div>

              <button
                className="contact-submit btn-primary focus-ring group/submit relative mt-6 inline-flex h-14 w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-r from-accent-purple to-accent-cyan px-6 text-base font-semibold text-white shadow-glow transition-transform active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                disabled={status === "sending"}
                type="submit"
              >
                <span aria-hidden="true" className="contact-submit-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[160%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
                  {status === "sending" ? (
                    <>
                      <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" />
                      Sending...
                    </>
                  ) : status === "success" ? (
                    <>
                      <Check aria-hidden="true" className="h-5 w-5" />
                      Message sent
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send aria-hidden="true" className="h-5 w-5" />
                    </>
                  )}
                </span>
              </button>

              <p
                aria-live="polite"
                className={cn(
                  "mt-3 min-h-10 text-sm leading-5",
                  status === "success" ? "text-emerald-300" : status === "error" ? "text-rose-300" : "text-transparent",
                )}
              >
                {statusMessage || " "}
                {status === "error" ? (
                  <>
                    {" "}
                    <a className="font-medium text-rose-200 underline underline-offset-2" href={`mailto:${emailAddress}`}>
                      Email me
                    </a>
                  </>
                ) : null}
              </p>

              <p className="mt-2 flex items-center gap-2 text-sm text-slate-400">
                <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0 text-accent-cyan" />
                I&apos;ll only use your details to reply to you.
              </p>
            </div>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}

function messagePlaceholder(choice: string) {
  if (choice === "Job offer") return "Tell me about the role, team and next steps...";
  if (choice === "Freelance project") return "Tell me about the project, timeline and goals...";
  return "Write your message here...";
}

function ContactField({
  label,
  name,
  value,
  placeholder,
  type = "text",
  multiline = false,
  autoComplete,
  required = true,
  error,
  onChange,
  onBlur,
}: {
  label: string;
  name: string;
  value: string;
  placeholder: string;
  type?: string;
  multiline?: boolean;
  autoComplete: string;
  required?: boolean;
  error: string | undefined;
  onChange: (value: string) => void;
  onBlur?: (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}) {
  const errorId = `${name}-error`;
  const inputClass =
    "contact-input w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-base leading-6 text-white placeholder:text-slate-400 outline-none focus:border-accent-cyan/60 focus:ring-2 focus:ring-accent-cyan/20";

  return (
    <label className="block min-w-0">
      <span className="mb-2 block text-xs font-semibold text-slate-400">{label}</span>
      {multiline ? (
        <div className="contact-field-wrap relative">
          <span aria-hidden="true" className="contact-field-glow pointer-events-none absolute -inset-1 rounded-[18px] opacity-0" />
          <textarea
            aria-describedby={error ? errorId : undefined}
            aria-invalid={Boolean(error)}
            className={cn(inputClass, "relative z-10 min-h-36 resize-none")}
            name={name}
            onBlur={onBlur}
            onChange={(event) => onChange(event.target.value)}
            placeholder={placeholder}
            required={required}
            value={value}
          />
        </div>
      ) : (
        <div className="contact-field-wrap relative">
          <span aria-hidden="true" className="contact-field-glow pointer-events-none absolute -inset-1 rounded-[18px] opacity-0" />
          <input
            aria-describedby={error ? errorId : undefined}
            aria-invalid={Boolean(error)}
            autoComplete={autoComplete}
            className={cn(inputClass, "relative z-10")}
            name={name}
            onBlur={onBlur}
            onChange={(event) => onChange(event.target.value)}
            placeholder={placeholder}
            required={required}
            type={type}
            value={value}
          />
        </div>
      )}
      <span className="mt-1 block min-h-5 text-xs leading-5 text-rose-300" id={errorId}>
        {error || " "}
      </span>
    </label>
  );
}

function ContactInfoCard({
  icon: Icon,
  label,
  value,
  href,
  external = false,
  reducedMotion,
  copied = false,
  onCopy,
  canHover = false,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  reducedMotion: boolean | null;
  copied?: boolean;
  onCopy?: () => void;
  canHover?: boolean;
}) {
  const frameRef = useRef<number | null>(null);
  const pointerRef = useRef({ x: "50%", y: "50%" });
  useEffect(
    () => () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    },
    [],
  );

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!canHover || event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    pointerRef.current = {
      x: `${((event.clientX - bounds.left) / bounds.width) * 100}%`,
      y: `${((event.clientY - bounds.top) / bounds.height) * 100}%`,
    };
    if (frameRef.current !== null) return;
    frameRef.current = requestAnimationFrame(() => {
      card.style.setProperty("--contact-spot-x", pointerRef.current.x);
      card.style.setProperty("--contact-spot-y", pointerRef.current.y);
      frameRef.current = null;
    });
  };

  const content = (
    <>
      <span aria-hidden="true" className="contact-spotlight pointer-events-none absolute inset-0 opacity-0" />
      <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-cyan to-accent-purple text-white shadow-md">
        <Icon aria-hidden="true" className="h-5 w-5" />
      </span>
      <span className="relative z-10 min-w-0 flex-1">
        <span className="block text-xs font-semibold text-slate-400">{label}</span>
        <span className="mt-1 block break-words text-sm font-semibold text-white sm:text-base">
          {value}
        </span>
      </span>
      {href ? (
        <ArrowRight
          aria-hidden="true"
          className="contact-info-arrow relative z-10 h-4 w-4 shrink-0 text-slate-400"
        />
      ) : null}
    </>
  );

  return (
    <motion.div
      className="contact-info-card border-gradient glass-panel group/info relative flex h-full min-h-[92px] items-center gap-4 overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.03] p-5 shadow-glass"
      onPointerMove={handlePointerMove}
      variants={{
        hidden: { opacity: 0, y: reducedMotion ? 0 : 16 },
        visible: { opacity: 1, y: 0, transition: { duration: reducedMotion ? 0.2 : 0.5, ease } },
      }}
      whileHover={canHover && !reducedMotion ? { y: -4 } : undefined}
      whileTap={!canHover && !reducedMotion ? { scale: 0.98 } : undefined}
    >
      {href ? (
        <a
          aria-label={`${label}: ${value}${external ? " (opens in a new tab)" : ""}`}
          className="contact-info-link focus-ring absolute inset-0 z-10 rounded-[22px]"
          href={href}
          rel={external ? "noopener noreferrer" : undefined}
          target={external ? "_blank" : undefined}
        >
          <span className="sr-only">{value}</span>
        </a>
      ) : null}
      {content}
      {onCopy ? (
        <button
          aria-label={copied ? "Email copied" : "Copy email address"}
          className="focus-ring relative z-20 inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.06] px-2 text-slate-300 hover:bg-white/10 hover:text-white"
          onClick={onCopy}
          type="button"
        >
          {copied ? <Check aria-hidden="true" className="h-4 w-4" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
          {copied ? <span className="text-xs font-medium">Copied</span> : <span className="sr-only">Copy email</span>}
        </button>
      ) : null}
      {external ? <ExternalLink aria-hidden="true" className="relative z-10 h-4 w-4 shrink-0 text-slate-400" /> : null}
    </motion.div>
  );
}
