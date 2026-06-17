import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Mail,
  Briefcase,
  Github,
  Linkedin,
  MapPin,
  Phone,
  Plus,
  Code2,
  Server,
  Database,
  Cloud,
  Wrench,
  Sparkles,
} from "lucide-react";
import {
  SiReact,
  SiNodedotjs,
  SiTypescript,
  SiJavascript,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiTailwindcss,
  SiMui,
  SiRedux,
  SiExpress,
  SiDocker,
  SiSwagger,
  SiStripe,
  SiGit,
  SiJsonwebtokens,
  SiOpenai,
  SiHtml5,
  SiCss,
} from "react-icons/si";

import { useRef, useState } from "react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

/* ---------- Animated background ---------- */
function Background() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 250]);
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <motion.div
        style={{ y: y1 }}
        className="orb float-slow"
        // monochrome glow
        // eslint-disable-next-line react/forbid-dom-props
      >
        <div className="h-[420px] w-[420px] rounded-full" style={{ background: "oklch(0.78 0.08 215 / 0.35)" }} />
      </motion.div>
      <motion.div
        style={{ y: y2, top: "60%", right: "-100px" }}
        className="orb float-slower"
      >
        <div className="h-[520px] w-[520px] rounded-full" style={{ background: "oklch(0.82 0.06 180 / 0.30)" }} />
      </motion.div>
    </div>
  );
}

/* ---------- Section wrapper ---------- */
function Section({
  id,
  kicker,
  children,
  className = "",
}: {
  id: string;
  kicker?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative px-5 py-16 md:px-10 md:py-20 lg:px-16 ${className}`}
    >
      {kicker && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-6 flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.3em] text-muted-foreground"
        >
          <span className="h-px w-8 bg-foreground/40" />
          {kicker}
        </motion.div>
      )}
      {children}
    </section>
  );
}

/* ---------- Nav ---------- */
function Nav() {
  const links = [
    { href: "#skills", label: "Skills" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-5 md:px-10 lg:px-16">
        <a href="#top" className="flex flex-col leading-tight">
          <span className="text-sm font-bold tracking-tight md:text-lg">Pavan Bejjenki</span>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
            Full-Stack Engineer
          </span>
        </a>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="mailto:bejjenkipavan2001@gmail.com"
          className="group inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-1.5 text-sm font-medium text-background transition-transform hover:scale-[1.03]"
        >
          Hire Me
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section
      id="top"
      className="relative grain min-h-[100svh] overflow-hidden px-5 pt-24 pb-10 md:px-10 md:pt-28 lg:px-16"
    >
      <div className="mx-auto max-w-[1100px]">
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.22em] text-muted-foreground backdrop-blur"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-foreground opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-foreground" />
          </span>
          Available for full-time roles
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ delay: 0.08 }}
          className="text-display mt-6 text-[10vw] leading-[0.92] md:text-[6rem] lg:text-[7rem]"
        >
          Full-Stack <span className="italic-serif font-normal">Developer</span>
          <br />
          Who Ships Things.
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ delay: 0.16 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          Building enterprise web apps with{" "}
          <span className="text-foreground">React.js</span>,{" "}
          <span className="text-foreground">Node.js</span>, and AI-powered document
          pipelines. Currently shipping at Yotta Tech Ports in Hyderabad, IN.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ delay: 0.24 }}
          className="mt-7 flex flex-wrap items-center gap-3"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 rounded-full bg-foreground px-6 py-3 text-base font-semibold text-background transition-transform hover:scale-[1.03]"
          >
            <Mail className="h-4 w-4" />
            Contact Me
          </a>
          <a
            href="#experience"
            className="group inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-6 py-3 text-base font-semibold text-foreground backdrop-blur transition-colors hover:border-foreground"
          >
            <Briefcase className="h-4 w-4" />
            Experience
          </a>
          <span className="ml-1 inline-flex items-center gap-1.5 text-base text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" /> Hyderabad, IN
          </span>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ delay: 0.32 }}
          className="mt-10 grid max-w-2xl grid-cols-3 gap-6 border-t border-border pt-6"
        >
          {[
            { v: "1+", l: "Years\nShipping" },
            { v: "300+", l: "LeetCode\nSolved" },
            { v: "30+", l: "REST APIs\nBuilt" },
          ].map((s) => (
            <div key={s.l}>
              <div className="text-display text-3xl md:text-4xl">{s.v}</div>
              <div className="mt-1.5 whitespace-pre-line font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                {s.l}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Skills (horizontal scrolling, with icons) ---------- */
type Tech = { name: string; Icon: React.ComponentType<{ className?: string }> };
const SKILL_GROUPS: { domain: string; Icon: typeof Code2; techs: Tech[] }[] = [
  {
    domain: "Frontend",
    Icon: Code2,
    techs: [
      { name: "React.js", Icon: SiReact },
      { name: "TypeScript", Icon: SiTypescript },
      { name: "JavaScript", Icon: SiJavascript },
      { name: "Redux", Icon: SiRedux },
      { name: "Tailwind", Icon: SiTailwindcss },
      { name: "Material-UI", Icon: SiMui },
      { name: "HTML5", Icon: SiHtml5 },
      { name: "CSS3", Icon: SiCss },
    ],
  },
  {
    domain: "Backend",
    Icon: Server,
    techs: [
      { name: "Node.js", Icon: SiNodedotjs },
      { name: "Express", Icon: SiExpress },
      { name: "REST APIs", Icon: SiSwagger },
      { name: "JWT Auth", Icon: SiJsonwebtokens },
    ],
  },
  {
    domain: "Databases",
    Icon: Database,
    techs: [
      { name: "PostgreSQL", Icon: SiPostgresql },
      { name: "MongoDB", Icon: SiMongodb },
      { name: "MySQL", Icon: SiMysql },
    ],
  },
  {
    domain: "DevOps",
    Icon: Cloud,
    techs: [
      { name: "AWS", Icon: Cloud },
      { name: "Docker", Icon: SiDocker },
      { name: "Git", Icon: SiGit },
    ],
  },
  {
    domain: "AI / Search",
    Icon: Sparkles,
    techs: [
      { name: "Qdrant", Icon: Sparkles },
      { name: "VectorDB", Icon: SiOpenai },
      { name: "Embeddings", Icon: SiOpenai },
    ],
  },
  {
    domain: "Tooling",
    Icon: Wrench,
    techs: [
      { name: "Swagger", Icon: SiSwagger },
      { name: "Stripe", Icon: SiStripe },
      { name: "Git", Icon: SiGit },
    ],
  },
];

function SkillCard({
  group,
  i,
}: {
  group: (typeof SKILL_GROUPS)[number];
  i: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.05, duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="group w-[260px] shrink-0 rounded-2xl border border-border bg-card/70 p-5 backdrop-blur transition-colors hover:border-foreground/60"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="rounded-lg border border-border bg-background p-2">
            <group.Icon className="h-3.5 w-3.5" />
          </div>
          <div className="text-base font-semibold">{group.domain}</div>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          1+ yr
        </span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {group.techs.map((t) => (
          <div
            key={t.name}
            className="flex items-center gap-2 rounded-lg border border-border bg-background/60 px-2.5 py-1.5 text-[11px] text-muted-foreground transition-colors group-hover:text-foreground"
          >
            <t.Icon className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{t.name}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function Skills() {
  const trackRef = useRef<HTMLDivElement>(null);
  return (
    <Section id="skills" kicker="Skills">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-display text-3xl md:text-5xl">
              Stack & <span className="italic-serif font-normal">Tooling</span>.
            </h2>
            <p className="mt-2 max-w-md text-base text-muted-foreground">
              The tools I use day-to-day to ship full-stack features — drag, scroll, hover.
            </p>
          </div>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Drag · Scroll →
          </div>
        </div>

        {/* horizontal scroll rail */}
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent" />
          <div
            ref={trackRef}
            className="hide-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 md:px-6 lg:px-8 pb-3"
          >
            {SKILL_GROUPS.map((g, i) => (
              <div key={g.domain} className="snap-start">
                <SkillCard group={g} i={i} />
              </div>
            ))}
          </div>
        </div>

        {/* Auto-scrolling icon ribbon */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card/40 py-4">
          <div className="skills-track flex gap-8 whitespace-nowrap">
            {[...Array(2)].map((_, k) => (
              <div key={k} className="flex shrink-0 items-center gap-8 px-4">
                {SKILL_GROUPS.flatMap((g) => g.techs).map((t, idx) => (
                  <div
                    key={`${k}-${t.name}-${idx}`}
                    className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <t.Icon className="h-5 w-5" />
                    <span className="text-sm font-medium">{t.name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------- Experience ---------- */
const EXPERIENCE = [
  {
    period: "Dec 2024 — Present",
    badge: "Current",
    role: "Associate Software Engineer",
    company: "Yotta Tech Ports",
    location: "Hyderabad, IN",
    metrics: [
      { v: "5+", l: "Form entity\ntypes" },
      { v: "8+", l: "REST API\nendpoints" },
      { v: "40%", l: "Manual work\nreduced" },
      { v: "20+", l: "APIs\ndocumented" },
    ],
    groups: [
      {
  title: "Full-Stack & AI Product Development",

  items: [
    "Built and maintained scalable full-stack features using React.js, Node.js, and Express.js for enterprise workflow and form management systems used across multiple business modules.",

    "Developed a configurable drag-and-drop interface using react-dnd, enabling dynamic management of form fields, groups, and entities across 5+ form types with reduced dependency on engineering teams.",

    "Designed and integrated Multiple RESTful APIs for real-time form synchronization, validation workflows, and backend data processing, improving frontend error detection by ~30%.",

    "Collaborated closely with product and UI/UX teams to convert business requirements into reusable React components, improving development consistency and reducing duplicated UI logic.",

    "Built an AI-powered PDF processing pipeline for structured extraction, embedding generation, and semantic document retrieval using VectorDB and Qdrant.",

    "Integrated context-aware AI question-answering workflows on top of document embeddings, helping reduce manual document review effort by ~40%.",

    "Implemented document re-processing and synchronization workflows to maintain accurate retrieval results when uploaded files were modified or updated.",

    "Created and maintained Swagger/OpenAPI documentation for 20+ backend endpoints, improving API clarity and reducing cross-team integration issues.",

    "Contributed to performance optimization, bug fixing, and production issue resolution across frontend and backend systems in an agile development environment.",
  ],
}
     
    ],
    stack: ["React.js", "Node.js", "Express.js", "Material-UI", "react-dnd", "VectorDB", "Qdrant", "Swagger"],
  },
  {
    period: "Jun 2024 — Dec 2024",
    badge: "Foundation",
    role: "Software Engineer Intern",
    company: "Yotta Tech Ports",
    location: "Hyderabad, IN",
    metrics: [
      { v: "100+", l: "Users on goal\ntracking" },
      { v: "10+", l: "Secure REST\nendpoints" },
      { v: "40%", l: "Manual email\nwork cut" },
      { v: "JWT", l: "Auth across\nstack" },
    ],
    groups: [
      {
        title: "Loan Case Management System",
        items: [
          "Built goal management and progress tracking modules in React.js, surfacing real-time performance insights for 100+ active users.",
          "Engineered automated email integration workflows for case communications, eliminating repetitive manual outreach and reducing operational overhead by ~40%.",
          "Collaborated with senior engineers in code reviews and sprint planning, shipping production features within an agile, enterprise delivery process.",
        ],
      },
      {
        title: "Secure API Layer",
        items: [
          "Designed and integrated 10+ secure REST endpoints with JWT-based authentication and role-aware access, ensuring reliable data flow between the React frontend and Node.js services.",
          "Hardened backend services with input validation and standardized error handling to improve overall system resilience.",
        ],
      },
    ],
    stack: ["React.js", "Node.js", "Express.js", "JWT", "REST APIs", "Email Automation"],
  },
];


function Experience() {
  return (
    <Section id="experience" kicker="Experience">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-display text-3xl md:text-5xl">
            Where I've<br />
            <span className="italic-serif font-normal">Shipped</span> Real Impact.
          </h2>
          <p className="mt-3 text-base text-muted-foreground md:text-lg">
            1+ year. Two roles. One company. Every metric is something I built, broke, fixed, and documented.
          </p>
        </div>

        <div className="space-y-6">
          {EXPERIENCE.map((exp, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="grid gap-6 rounded-2xl border border-border bg-card/70 p-5 backdrop-blur md:p-7 lg:grid-cols-12"
            >
              <header className="lg:col-span-4">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  {exp.period}
                  <span className="rounded-full border border-foreground/40 px-2 py-0.5 text-[10px] text-foreground">
                    {exp.badge}
                  </span>
                </div>
                <h3 className="text-display mt-3 text-xl md:text-2xl">{exp.role}</h3>
                <div className="mt-1 italic-serif text-lg text-muted-foreground">
                  {exp.company}
                </div>
                <div className="mt-0.5 text-sm text-muted-foreground">· {exp.location}</div>

                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  {exp.metrics.map((m) => (
                    <div
                      key={m.l}
                      className="rounded-lg border border-border bg-background p-3"
                    >
                      <div className="text-display text-lg md:text-xl">{m.v}</div>
                      <div className="mt-0.5 whitespace-pre-line font-mono text-[8px] uppercase tracking-[0.18em] text-muted-foreground">
                        {m.l}
                      </div>
                    </div>
                  ))}
                </div>
              </header>

              <div className="space-y-3 lg:col-span-8">
                {exp.groups.map((g) => (
                  <div
                    key={g.title}
                    className="rounded-xl border border-border bg-background p-4"
                  >
                    <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground">
                      <Plus className="h-3 w-3" />
                      {g.title}
                    </div>
                    <ul className="space-y-1.5">
                      {g.items.map((it, idx) => (
                        <li
                          key={idx}
                          className="flex gap-2 text-sm leading-relaxed text-muted-foreground md:text-[13px]"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-foreground/60" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {exp.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-border bg-card px-2 py-0.5 text-[11px] font-mono text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------- Projects ---------- */
const PROJECTS = [

  {
    tag: "Full-Stack · 2024",
    title: "E-Commerce",
    titleItalic: "Platform",
    description:
      "Production-grade storefront with JWT authentication, dynamic catalog with search and filter, and PCI-compliant Stripe checkout. MongoDB backend with indexed collections and aggregation pipelines handling 10,000+ products at sub-200ms response times.",
    stats: [
      { v: "10K+", l: "Products" },
      { v: "<200ms", l: "Response" },
      { v: "PCI", l: "Compliant" },
    ],
    stack: ["React.js", "Node.js", "Express", "MongoDB", "Stripe", "JWT"],
    liveUrl: "https://e-commerce-application-2-sofr.onrender.com/",
    codeUrl: "https://github.com/Pavankumar1606/Portfolio/",
  },
  {
    tag: "Real-Time · 2024",
    title: "Real-Time Chat",
    titleItalic: "App",
    description:
      "One-to-one messaging platform with instant communication, typing indicators, and live online/offline presence powered by Socket.IO. JWT-secured sessions, protected routes, and scalable MongoDB schemas for efficient real-time data sync across devices.",
    stats: [
      { v: "Live", l: "Presence" },
      { v: "WS", l: "Socket.IO" },
      { v: "JWT", l: "Secured" },
    ],
    stack: ["React.js", "Node.js", "Express", "MongoDB", "Socket.IO", "JWT"],
    liveUrl: "https://github.com/Pavankumar1606",
    codeUrl: "https://github.com/Pavankumar1606",
  },
];

function Projects() {
  return (
    <Section id="projects" kicker="Projects">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-8 flex flex-col items-start justify-between gap-3 md:flex-row md:items-end">
          <h2 className="text-display max-w-2xl text-3xl md:text-5xl">
            Built & <span className="italic-serif font-normal">Shipped</span>.
          </h2>
          <p className="max-w-md text-base text-muted-foreground">
            Side projects where I own every layer — Mongo schema to Stripe checkout.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card/70 p-6 backdrop-blur lg:p-8"
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                {p.tag}
              </div>
              <h3 className="text-display mt-2 text-2xl md:text-4xl">
                {p.title} <span className="italic-serif font-normal">{p.titleItalic}</span>
              </h3>
              <p className="mt-3 text-base text-muted-foreground">{p.description}</p>

              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border pt-4">
                {p.stats.map((s) => (
                  <div key={s.l}>
                    <div className="text-display text-xl md:text-2xl">{s.v}</div>
                    <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-border bg-background px-2 py-0.5 text-[11px] font-mono text-muted-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2 pt-2">
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group/btn inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform hover:scale-[1.03]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Live Demo
                </a>
                <a
                  href={p.codeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-foreground"
                >
                  <Github className="h-3.5 w-3.5" />
                  Source
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Education + Achievement row */}
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card/70 p-5 backdrop-blur transition-transform hover:-translate-y-1">
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              Education
            </div>
            <h3 className="text-display mt-2 text-lg">
              B.Tech <span className="italic-serif font-normal">ECE</span>
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Anurag College of Engineering · Hyderabad
            </p>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Aug 2019 — May 2023
            </div>
            <div className="mt-3 border-t border-border pt-3 text-[11px] text-muted-foreground">
              DSA · Database Systems · OOP
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-border bg-foreground p-5 text-background transition-transform hover:-translate-y-1">
            <div className="absolute inset-0 shine opacity-50" />
            <div className="relative">
              <div className="font-mono text-[11px] uppercase tracking-[0.25em] opacity-60">
                Achievement
              </div>
              <h3 className="text-display mt-2 text-3xl">
                300<span className="italic-serif font-normal">+</span>
              </h3>
              <p className="mt-1 text-sm opacity-80">
                LeetCode &amp; competitive coding problems solved · Hackathon 1st prize winner (₹1L).
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}


/* ---------- FAQ ---------- */
const FAQS = [
  {
    q: "What kind of roles is Pavan looking for?",
    a: "Full-Stack Developer or Software Engineer roles where I own features end-to-end across React.js and Node.js. Open to product startups, enterprise SaaS, and AI-adjacent teams. Hyderabad-based, open to remote and hybrid.",
  },
  {
    q: "What's the strongest part of your stack?",
    a: "React + Node + REST API design. Drag-and-drop UIs with react-dnd, real-time form sync, JWT-secured services, and Mongo aggregations on 10K+ records.",
  },
  {
    q: "Have you worked with AI / vector search?",
    a: "Yes — at Yotta I built an automated PDF extraction pipeline that generates embeddings stored in VectorDB and Qdrant, powering context-aware Q&A.",
  },
  {
    q: "What measurable impact have you delivered?",
    a: "~40% manual work reduced via AI Q&A and email automation, ~30% better error detection, ~15% less troubleshooting after standardizing 20+ Swagger APIs, and sub-200ms responses on a 10K+ product Mongo backend.",
  },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="faq" kicker="FAQ">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-display text-3xl md:text-5xl">
              Frequently<br />
              <span className="italic-serif font-normal">Asked</span>.
            </h2>
            <p className="mt-3 max-w-md text-base text-muted-foreground">
              Everything recruiters and hiring managers usually ask before a call.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="divide-y divide-border border-y border-border">
              {FAQS.map((f, i) => {
                const isOpen = open === i;
                return (
                  <div key={i}>
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-start justify-between gap-4 py-4 text-left"
                    >
                      <span className="text-base font-medium md:text-lg">{f.q}</span>
                      <Plus
                        className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`grid overflow-hidden transition-all duration-500 ${
                        isOpen ? "grid-rows-[1fr] pb-4 opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-2xl text-sm text-muted-foreground md:text-lg">{f.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------- Contact ---------- */
const CONTACT_LINKS = [
  { icon: Mail, label: "Email", value: "bejjenkipavan2001@gmail.com", href: "mailto:bejjenkipavan2001@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 97017 98312", href: "tel:+919701798312" },
  { icon: Linkedin, label: "LinkedIn", value: "in/pavan-bejjenki", href: "https://www.linkedin.com/in/pavan-bejjenki-fullstack-developer/" },
  { icon: Github, label: "GitHub", value: "Pavankumar1606", href: "https://github.com/Pavankumar1606" },
];

function Contact() {
  return (
    <Section id="contact" kicker="Contact">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="text-display text-4xl md:text-7xl">
          Let's <span className="italic-serif font-normal">Connect</span>.
        </h2>

        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {CONTACT_LINKS.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -3 }}
              className="group flex items-center justify-between rounded-xl border border-border bg-card/70 p-4 backdrop-blur transition-colors hover:border-foreground/60"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg border border-border bg-background p-2.5">
                  <c.icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                    {c.label}
                  </div>
                  <div className="mt-0.5 text-base font-medium">{c.value}</div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground" />
            </motion.a>
          ))}
        </div>

        <div className="mt-8 grid gap-6 rounded-2xl border border-border bg-card/70 p-6 backdrop-blur md:grid-cols-2 md:p-8">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              Open To
            </div>
            <h3 className="text-display mt-2 text-xl md:text-2xl">
              What I'm <span className="italic-serif font-normal">looking for</span>
            </h3>
            <p className="mt-2 text-sm text-muted-foreground md:text-lg">
              Based in Hyderabad, India · Open to remote &amp; hybrid.
            </p>
          </div>
          <ul className="space-y-2">
            {[
              "Full-Stack Developer",
              "Software Engineer (React + Node)",
              "Frontend Engineer",
              "AI Application Engineer",
            ].map((r) => (
              <li
                key={r}
                className="flex items-center justify-between border-b border-border pb-2 text-base"
              >
                <span>{r}</span>
                <span className="font-mono text-[11px] text-muted-foreground">Open</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-border px-5 py-6 md:px-10 lg:px-16">
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-2 text-[11px] text-muted-foreground md:flex-row md:items-center">
        <div className="font-mono uppercase tracking-[0.2em]">
          © 2026 Pavan Bejjenki · Built with care
        </div>
        <div className="flex items-center gap-2 font-mono">
          <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
          Available · Hyderabad / Remote
        </div>
      </div>
    </footer>
  );
}

export default function Portfolio() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <Background />
      <div className="relative z-10">
        <Nav />
        <main>
          <Hero />
          <Skills />
          <Experience />
          <Projects />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
