
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  Database,
  Download,
  ExternalLink,
  GraduationCap,
  Github,
  Linkedin,
  Layers3,
  Mail,
  Menu,
  Server,
  Sparkles,
  X,
} from 'lucide-react';

import { education, profile, projects, skills, training } from '@/lib/data';

const fade = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const gmailCompose = (email: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent('Portfolio enquiry')}`;

const projectThemes = [
  {
    background:
      'radial-gradient(circle at 75% 25%, rgba(99,102,241,.38), transparent 35%), linear-gradient(135deg,#111c3a,#172554 55%,#101827)',
    icon: GraduationCap,
    label: 'EXAMINATION MANAGEMENT',
    code: 'EXAM / MANAGEMENT',
    accent: 'text-indigo-300',
  },
  {
    background:
      'radial-gradient(circle at 75% 25%, rgba(16,185,129,.3), transparent 35%), linear-gradient(135deg,#102b30,#123b3a 55%,#101827)',
    icon: Database,
    label: 'DIGITAL BANKING',
    code: 'BANKING / SYSTEM',
    accent: 'text-emerald-300',
  },
  {
    background:
      'radial-gradient(circle at 75% 25%, rgba(14,165,233,.3), transparent 35%), linear-gradient(135deg,#10263d,#153653 55%,#101827)',
    icon: Code2,
    label: 'RIDE BOOKING',
    code: 'RIDE / BOOKING',
    accent: 'text-sky-300',
  },
  {
    background:
      'radial-gradient(circle at 75% 25%, rgba(168,85,247,.3), transparent 35%), linear-gradient(135deg,#26163e,#35204f 55%,#101827)',
    icon: BriefcaseBusiness,
    label: 'CAMPUS RECRUITMENT',
    code: 'CAMPUS / CAREERS',
    accent: 'text-purple-300',
  },
  {
    background:
      'radial-gradient(circle at 75% 25%, rgba(251,146,60,.3), transparent 35%), linear-gradient(135deg,#382317,#50301e 55%,#101827)',
    icon: Layers3,
    label: 'FOOD DONATION',
    code: 'FOOD / BRIDGE',
    accent: 'text-orange-300',
  },
  {
    background:
      'radial-gradient(circle at 75% 25%, rgba(236,72,153,.3), transparent 35%), linear-gradient(135deg,#35172f,#4a1d3d 55%,#101827)',
    icon: GraduationCap,
    label: 'STUDENT RECORDS',
    code: 'STUDENT / MANAGEMENT',
    accent: 'text-pink-300',
  },
];

function ProjectPreview({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const theme = projectThemes[index % projectThemes.length];
  const Icon = theme.icon;

  return (
    <div
      className="relative flex h-48 items-center justify-center overflow-hidden rounded-2xl border border-white/10 sm:h-56"
      style={{ background: theme.background }}
    >
      <div className="absolute inset-0 opacity-[0.13] [background-image:linear-gradient(rgba(255,255,255,.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.3)_1px,transparent_1px)] [background-size:28px_28px]" />

      <div className="absolute -right-12 -top-16 h-52 w-52 rounded-full border border-white/10" />
      <div className="absolute -right-5 -top-9 h-36 w-36 rounded-full border border-white/10" />
      <div className="absolute -bottom-20 -left-12 h-48 w-48 rounded-full border border-white/10" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 shadow-2xl backdrop-blur">
          <Icon size={31} className={theme.accent} />
        </div>

        <p className="text-[10px] font-bold tracking-[.24em] text-white/50">
          {theme.label}
        </p>

        <p className="mt-2 max-w-[85%] text-xl font-black tracking-wide text-white sm:text-2xl">
          {project.name}
        </p>

        <div className="mt-4 flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[10px] tracking-wider text-white/60">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
          {theme.code}
        </div>
      </div>

      <span className="absolute bottom-4 right-4 text-xs font-bold text-white/30">
        0{index + 1}
      </span>
    </div>
  );
}

export default function Portfolio() {
  const [open, setOpen] = useState(false);

  const nav = [
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Education', '#education'],
    ['Contact', '#contact'],
  ];

  const featuredProjects = projects.filter((project) => project.featured);
  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <main>
      {/* NAVIGATION */}
      <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#080d19]/90 backdrop-blur-xl">
        <div className="container flex h-[70px] items-center justify-between">
          <a href="#home" className="text-xl font-black">
            PS<span className="text-[#8b9cff]">.</span>
          </a>

          <nav className="hidden gap-8 md:flex">
            {nav.map(([name, href]) => (
              <a className="nav-link" href={href} key={name}>
                {name}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="btn btn-secondary hidden !px-4 !py-2 md:inline-flex"
          >
            Let's talk <ArrowUpRight size={15} />
          </a>

          <button
            aria-label="Toggle menu"
            className="rounded-lg border border-white/10 p-2 md:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {open && (
          <nav className="container flex flex-col gap-4 border-t border-white/10 py-5 md:hidden">
            {nav.map(([name, href]) => (
              <a
                key={name}
                href={href}
                className="nav-link"
                onClick={() => setOpen(false)}
              >
                {name}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="grid-bg relative flex min-h-[730px] items-center overflow-hidden pt-20"
      >
        <div className="pointer-events-none absolute -right-40 top-24 h-[460px] w-[460px] rounded-full bg-indigo-500/15 blur-[120px]" />

        <div className="container relative grid items-center gap-12 py-20 lg:grid-cols-[1.2fr_.8fr]">
          <motion.div initial="hidden" animate="visible" variants={fade}>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/5 px-4 py-2 text-xs text-emerald-200">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              Open to entry-level opportunities
            </div>

            <p className="eyebrow mb-4">Hello, I'm</p>

            <h1 className="text-6xl font-black leading-[1.02] tracking-[-.055em] sm:text-7xl lg:text-[82px]">
              Pranav
              <br />
              <span className="gradient-text">Salunkhe.</span>
            </h1>

            <h2 className="mt-7 text-xl font-semibold sm:text-2xl">
              Java Backend &amp; Full-Stack Developer
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-slate-400">
              I build maintainable backend applications, REST APIs and
              database-driven software systems using Java, Spring Boot and
              modern web technologies.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#projects" className="btn btn-primary">
                Explore my work <ArrowRight size={16} />
              </a>

              <a href="#contact" className="btn btn-secondary">
                Get in touch <Mail size={15} />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5 text-sm text-slate-400">
              <span>{profile.location}</span>

              <a
                className="flex items-center gap-2 hover:text-white"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={16} /> GitHub
              </a>

              <a
                className="flex items-center gap-2 hover:text-white"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="mx-auto w-full max-w-[370px]"
          >
            <div className="glass relative rounded-[30px] p-7">
              <div className="absolute -right-3 -top-3 rounded-2xl border border-indigo-300/20 bg-[#17213a] p-3 text-[#aab5ff]">
                <Code2 size={22} />
              </div>

              <div className="flex aspect-square items-center justify-center rounded-[24px] bg-[radial-gradient(circle_at_50%_40%,rgba(139,156,255,.25),rgba(11,16,32,.2)_65%)]">
                <div className="flex h-44 w-44 items-center justify-center rounded-full border border-indigo-200/20 bg-[#131d35] text-6xl font-black text-[#aab5ff]">
                  PS<span className="text-[#72e0c0]">.</span>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs uppercase tracking-[.2em] text-slate-500">
                  Core focus
                </p>

                <p className="mt-2 text-lg font-bold">
                  Backend engineering
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'React'].map(
                    (skill) => (
                      <span className="tag" key={skill}>
                        {skill}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <a
          href="#about"
          className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 text-slate-500 md:block"
        >
          <ArrowDown size={20} />
        </a>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <div className="container grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow">01 / About me</p>

            <h2 className="section-title">
              Curious mind.
              <br />
              <span className="gradient-text">Practical builder.</span>
            </h2>
          </div>

          <div>
            <p className="section-copy text-base">
              I'm a postgraduate Computer Science student and aspiring software
              developer based in Pune. I enjoy turning real-world requirements
              into reliable applications, designing clean APIs and working
              with relational databases.
            </p>

            <p className="section-copy mt-5 text-base">
              My primary focus is Java backend development with Spring Boot,
              Spring Data JPA and Spring Security. I also work with React to
              build end-to-end experiences, and I'm interested in thoughtful AI
              integration in software products.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-3">
              <div className="card p-4">
                <p className="text-2xl font-black">M.Sc.</p>
                <p className="mt-1 text-xs text-slate-400">
                  Computer Science
                </p>
              </div>

              <div className="card p-4">
                <p className="text-2xl font-black">Java</p>
                <p className="mt-1 text-xs text-slate-400">Primary focus</p>
              </div>

              <div className="card p-4">
                <p className="text-2xl font-black">Pune</p>
                <p className="mt-1 text-xs text-slate-400">India</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section border-y border-white/5 bg-[#0b1221]">
        <div className="container">
          <p className="eyebrow">02 / Technical skills</p>

          <h2 className="section-title">
            Tools I use to <span className="gradient-text">build.</span>
          </h2>

          <p className="section-copy mb-10">
            A practical toolkit for developing backend services, working with
            data and delivering usable web interfaces.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((group, index) => {
              const Icon = [Server, Code2, Database, BriefcaseBusiness][index];

              return (
                <motion.div
                  key={group.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fade}
                  className="card p-6"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-indigo-300/10 p-3 text-[#aab5ff]">
                    <Icon size={21} />
                  </div>

                  <h3 className="mb-4 text-lg font-bold">{group.title}</h3>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span className="tag" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="eyebrow">03 / Selected work</p>

              <h2 className="section-title">
                Projects that turn ideas{' '}
                <span className="gradient-text">into software.</span>
              </h2>

              <p className="section-copy">
                A selection of academic and personal projects across backend
                systems and full-stack development.
              </p>
            </div>

            <a
              className="nav-link flex items-center gap-2"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              More on GitHub <ArrowUpRight size={15} />
            </a>
          </div>

          {/* FEATURED PROJECTS */}
          <div className="mt-12">
            <div className="mb-6 flex items-center gap-3">
              <Sparkles className="text-[#aab5ff]" size={19} />
              <h3 className="text-lg font-bold">Featured projects</h3>
              <span className="rounded-full border border-indigo-300/20 bg-indigo-300/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-indigo-200">
                Highlights
              </span>
            </div>

            <div className="grid gap-7 lg:grid-cols-2">
              {featuredProjects.map((project) => {
                const projectIndex = projects.indexOf(project);

                return (
                  <motion.article
                    key={project.name}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fade}
                    className="card group flex flex-col overflow-hidden p-4 transition duration-300 hover:-translate-y-1 hover:border-indigo-300/30 sm:p-5"
                  >
                    <ProjectPreview
                      project={project}
                      index={projectIndex}
                    />

                    <div className="flex flex-1 flex-col px-1 pb-2 pt-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-[.13em] text-[#8f9cff]">
                          {project.type}
                        </span>

                        <span className="rounded-full border border-emerald-300/20 bg-emerald-300/5 px-3 py-1 text-[10px] text-emerald-200">
                          {project.status}
                        </span>
                      </div>

                      <h3 className="mt-3 text-2xl font-bold transition group-hover:text-[#aab5ff]">
                        {project.name}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-slate-400">
                        {project.description}
                      </p>

                      <div className="mt-5">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Technologies
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {project.stack.map((technology) => (
                            <span className="tag" key={technology}>
                              {technology}
                            </span>
                          ))}
                        </div>
                      </div>

                      <details className="group/details mt-6 border-t border-white/10 pt-4">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-slate-200 hover:text-[#aab5ff]">
                          Explore project details
                          <span className="text-[#aab5ff] transition group-open/details:rotate-180">
                            <ArrowDown size={17} />
                          </span>
                        </summary>

                        <div className="mt-4 space-y-4">
                          <p className="text-sm leading-7 text-slate-400">
                            {project.longDescription}
                          </p>

                          <div>
                            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                              Key features
                            </p>

                            <ul className="space-y-2">
                              {project.highlights.map((highlight) => (
                                <li
                                  key={highlight}
                                  className="flex items-start gap-2 text-sm leading-6 text-slate-400"
                                >
                                  <CheckCircle2
                                    size={16}
                                    className="mt-1 shrink-0 text-emerald-300"
                                  />
                                  {highlight}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </details>

                      <div className="mt-auto border-t border-white/5 pt-5">
                        {project.href ? (
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200 transition hover:text-[#aab5ff]"
                          >
                            <Github size={17} />
                            View source code
                            <ExternalLink size={14} />
                          </a>
                        ) : (
                          <span className="text-xs text-slate-500">
                            Personal project · Repository coming soon
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>

          {/* OTHER PROJECTS */}
          <div className="mt-16">
            <div className="mb-6">
              <p className="eyebrow">More development work</p>
              <h3 className="mt-2 text-xl font-bold">Other projects</h3>
              <p className="mt-2 text-sm text-slate-400">
                Additional applications demonstrating different technologies
                and development approaches.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {otherProjects.map((project) => {
                const projectIndex = projects.indexOf(project);

                return (
                  <motion.article
                    key={project.name}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fade}
                    className="card flex flex-col p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-300/30"
                  >
                    <ProjectPreview
                      project={project}
                      index={projectIndex}
                    />

                    <p className="mt-5 text-[10px] font-bold uppercase tracking-[.15em] text-[#8f9cff]">
                      {project.category}
                    </p>

                    <h3 className="mt-2 text-lg font-bold">
                      {project.name}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-7 text-slate-400">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((technology) => (
                        <span className="tag" key={technology}>
                          {technology}
                        </span>
                      ))}
                    </div>

                    <details className="mt-5 border-t border-white/10 pt-4">
                      <summary className="cursor-pointer text-sm font-semibold text-slate-300 hover:text-[#aab5ff]">
                        View key features
                      </summary>

                      <div className="mt-4 space-y-3">
                        <p className="text-sm leading-7 text-slate-400">
                          {project.longDescription}
                        </p>

                        <ul className="space-y-2">
                          {project.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-2 text-xs leading-6 text-slate-400"
                            >
                              <CheckCircle2
                                size={14}
                                className="mt-1 shrink-0 text-emerald-300"
                              />
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </details>

                    <div className="mt-5 border-t border-white/5 pt-4">
                      {project.href ? (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-[#aab5ff]"
                        >
                          <Github size={16} />
                          View repository
                          <ArrowUpRight size={15} />
                        </a>
                      ) : (
                        <span className="text-xs text-slate-500">
                          Repository coming soon
                        </span>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section
        id="education"
        className="section border-y border-white/5 bg-[#0b1221]"
      >
        <div className="container grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">04 / Education</p>

            <h2 className="section-title">
              Learning that <span className="gradient-text">moves me forward.</span>
            </h2>

            <p className="section-copy">
              My academic foundation in computer science, supported by
              hands-on programming and application development.
            </p>

            <div className="mt-8 flex items-center gap-3 text-sm text-slate-400">
              <GraduationCap className="text-[#aab5ff]" />
              Computer Science graduate studies
            </div>
          </div>

          <div className="space-y-3">
            {education.map((item, index) => (
              <div key={item.degree} className="card flex gap-4 p-5">
                <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-300/10 text-sm font-bold text-[#aab5ff]">
                  0{index + 1}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap justify-between gap-2">
                    <h3 className="font-bold">{item.degree}</h3>
                    <span className="text-xs text-slate-500">
                      {item.year}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-slate-400">
                    {item.institute}
                  </p>

                  <p className="mt-2 text-xs font-semibold text-[#72e0c0]">
                    {item.result}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINING */}
      <section id="experience" className="section">
        <div className="container">
          <p className="eyebrow">05 / Training</p>

          <h2 className="section-title">
            Building a strong <span className="gradient-text">foundation.</span>
          </h2>

          <div className="mt-9 grid gap-4 md:grid-cols-2">
            {training.map((item, index) => (
              <div key={item.name} className="card p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="rounded-xl bg-emerald-300/10 p-3 text-[#72e0c0]">
                    <BriefcaseBusiness size={20} />
                  </span>

                  <span className="text-xs text-slate-500">
                    Training 0{index + 1}
                  </span>
                </div>

                <h3 className="text-lg font-bold">{item.name}</h3>

                <p className="mt-2 text-sm leading-7 text-slate-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs text-slate-500">
            This section lists training; professional employment or
            internship experience can be added when applicable.
          </p>
        </div>
      </section>

      {/* RESUME */}
      <section id="resume" className="pb-20">
        <div className="container">
          <div className="glass flex flex-col items-start justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="eyebrow">06 / Resume</p>

              <h2 className="mt-3 text-2xl font-bold">
                Want the quick overview?
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-7 text-slate-400">
                Download my resume for a concise overview of my education,
                skills and projects.
              </p>
            </div>

            <a
              className="btn btn-primary shrink-0"
              href="/Pranav-Salunkhe-Resume.pdf"
              download
            >
              <Download size={16} /> Download resume
            </a>
          </div>

          <p className="mt-3 text-xs text-slate-500">
            Add your latest PDF as{' '}
            <code className="text-slate-300">
              public/Pranav-Salunkhe-Resume.pdf
            </code>{' '}
            before publishing.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="section border-t border-white/5 bg-[#0b1221]"
      >
        <div className="container grid gap-12 lg:grid-cols-[1fr_.8fr]">
          <div>
            <p className="eyebrow">07 / Contact</p>

            <h2 className="section-title">
              Let's build something{' '}
              <span className="gradient-text">meaningful.</span>
            </h2>

            <p className="section-copy">
              I'm open to entry-level Java Developer, Backend Developer and
              Full-Stack Developer opportunities. If you have an opportunity
              or would like to connect, feel free to reach out.
            </p>

            <a
              href={gmailCompose(profile.email)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary mt-8"
            >
              Send me an email <ArrowUpRight size={16} />
            </a>

            <p className="mt-3 text-sm text-slate-400">
              Prefer another email app?{' '}
              <a
                className="font-semibold text-[#aab5ff] underline underline-offset-4"
                href={`mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry')}`}
              >
                Email me directly
              </a>
            </p>
          </div>

          <div className="space-y-3">
            {[
              {
                label: 'Email',
                value: profile.email,
                href: `mailto:${profile.email}`,
                Icon: Mail,
              },
              {
                label: 'Phone',
                value: profile.phone,
                href: `tel:${profile.phoneLink}`,
                Icon: BriefcaseBusiness,
              },
              {
                label: 'GitHub',
                value: 'pranavsalunkhe002',
                href: profile.github,
                Icon: Github,
              },
              {
                label: 'LinkedIn',
                value: 'Connect with me',
                href: profile.linkedin,
                Icon: Linkedin,
              },
            ].map(({ label, value, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={
                  label === 'Email' || label === 'Phone'
                    ? undefined
                    : '_blank'
                }
                rel="noreferrer"
                className="card flex items-center gap-4 p-5 transition hover:border-indigo-300/30"
              >
                <span className="rounded-xl bg-indigo-300/10 p-3 text-[#aab5ff]">
                  <Icon size={20} />
                </span>

                <span className="min-w-0">
                  <span className="block text-xs text-slate-500">
                    {label}
                  </span>

                  <span className="break-all text-sm font-semibold">
                    {value}
                  </span>
                </span>

                <ArrowUpRight
                  className="ml-auto shrink-0 text-slate-500"
                  size={17}
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-7">
        <div className="container flex flex-col justify-between gap-3 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Pranav Salunkhe. Built with care.</p>
          <a href="#home" className="hover:text-white">
            Back to top ↑
          </a>
        </div>
      </footer>
    </main>
  );
}
