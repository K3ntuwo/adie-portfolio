import profile from "./assets/main-photo.jpg";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Database,
  Github,
  GraduationCap,
  Instagram,
  Mail,
  Menu,
  MonitorSmartphone,
  Moon,
  Server,
  Sparkles,
  Sun,
  X,
} from "lucide-react";

const skills = [
  { name: "React", type: "Frontend", icon: Code2 },
  { name: "JavaScript", type: "Language", icon: Code2 },
  { name: "Python", type: "Language", icon: Code2 },
  { name: "Java", type: "Language", icon: Code2 },
  { name: "PHP / Laravel", type: "Backend", icon: Server },
  { name: "Django", type: "Backend", icon: Server },
  { name: "ASP.NET / C#", type: "Backend", icon: Server },
  { name: "MySQL", type: "Database", icon: Database },
  { name: "Tailwind CSS", type: "UI", icon: MonitorSmartphone },
  { name: "Git / GitHub", type: "Tools", icon: Github },
];

const projects = [
  {
    title: "Payroll Management System",
    description:
      "A responsive payroll application for employee management, timekeeping, deductions, earnings, payroll periods, and payslip generation.",
    tags: ["React", "ASP.NET", "C#", "SQL"],
    gradient: "from-violet-500/30 to-fuchsia-500/10",
  },
  {
    title: "Inventory Management System",
    description:
      "A clean inventory workflow designed around products, stock tracking, CRUD operations, and an easy-to-use administrative interface.",
    tags: ["React", "JavaScript", "MySQL"],
    gradient: "from-indigo-500/30 to-violet-500/10",
  },
  {
    title: "Batang Kalye Merch",
    description:
      "A modern merchandise storefront focused on a simple shopping experience, responsive layouts, and a memorable visual identity.",
    tags: ["React", "Tailwind", "Vercel"],
    gradient: "from-fuchsia-500/30 to-purple-500/10",
  },
  {
    title: "LMS with OCR & AI Assessment",
    description:
      "A thesis project concept combining learning management, optical character recognition, and AI-assisted assessment tools.",
    tags: ["AI", "OCR", "LMS", "Research"],
    gradient: "from-purple-500/30 to-indigo-500/10",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {text && <p className="mt-4 leading-7 text-zinc-400">{text}</p>}
    </div>
  );
}

function App() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#08070d] text-zinc-100">
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="container-wide pt-4">
          <nav className="glass flex items-center justify-between rounded-2xl px-4 py-3 shadow-2xl shadow-black/20 sm:px-6">
            <a href="#home" onClick={closeMenu} className="text-lg font-black tracking-tight">
              ADIE<span className="text-violet-400">.</span>
            </a>

            <div className="hidden items-center gap-7 md:flex">
              {["Home", "About", "Skills", "Projects", "Experience", "Contact"].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  whileHover={{ scale: 1.3 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                  className="text-sm font-poppins text-zinc-400 transition-colors hover:text-white"
                >
                  {item}
                </motion.a>
              ))}
            </div>

            <a
              href="#contact"
              className="hidden rounded-xl bg-violet-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-400 md:block"
            >
              Let&apos;s talk
            </a>

            <button
              aria-label="Toggle menu"
              onClick={() => setOpen(!open)}
              className="relative flex h-10 w-10 items-center justify-center rounded-lg text-zinc-300 hover:bg-white/5 md:hidden font-poppins"
            >
              <motion.div
                animate={{
                  rotate: open ? 90 : 0,
                  scale: open ? 1.05 : 1,
                }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </motion.div>
            </button>
          </nav>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="glass mt-2 rounded-2xl p-3 md:hidden"
              >
                {["Home", "About", "Skills", "Projects", "Experience", "Contact"].map(
                  (item, index) => (
                    <motion.a
                      key={item}
                      href={`#${item.toLowerCase()}`}
                      onClick={closeMenu}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.2,
                        delay: index * 0.04,
                      }}
                      className="block rounded-xl px-4 py-3 text-center font-poppins text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white"
                    >
                      {item}
                    </motion.a>
                  )
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <main>
        <section id="home" className="grid-bg relative flex min-h-screen items-center pt-28">
          <div className="container-wide grid items-center gap-14 py-20 lg:grid-cols-[1.15fr_.85fr]">
            <motion.div variants={fadeUp} initial="hidden" animate="show">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/5 px-4 py-2 text-sm text-violet-200">
                <Sparkles size={15} />
                Web and Software Developer
              </div>

              <h1 className="max-w-4xl text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
                Building ideas into{" "}
                <span className="text-gradient">digital experiences.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
                Hi, I&apos;m <span className="font-semibold text-zinc-200">Ken Adrian Cabrera</span>.
                I create responsive web applications and practical software solutions using modern
                frontend and backend technologies.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-500 px-5 py-3 font-semibold transition hover:-translate-y-0.5 hover:bg-violet-400"
                >
                  View my work <ArrowUpRight size={18} />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 font-semibold text-zinc-200 transition hover:bg-white/[0.07]"
                >
                  Contact me
                </a>
              </div>

              <div className="mt-10 flex items-center gap-5 text-zinc-500">
                <a href="https://github.com/K3ntuwo" target="_blank" rel="noreferrer" aria-label="GitHub" className="transition hover:text-white">
                  <Github size={21} />
                </a>
                <a href="https://www.instagram.com/itsme.ad1ee" target="_blank" rel="noreferrer" aria-label="Instagram" className="transition hover:text-white">
                  <Instagram size={21} />
                </a>
                <a href="mailto:your.cabrerakenadrian106@gmail.com" aria-label="Email" className="transition hover:text-white">
                  <Mail size={21} />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative mx-auto w-full max-w-md"
            >
              <div className="absolute -inset-8 rounded-full bg-violet-600/15 blur-3xl" />
              <div className="glass relative overflow-hidden rounded-[2rem] p-6">
                <div className="aspect-square overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-violet-500/20 via-zinc-900 to-fuchsia-500/10">
                  <div className="flex h-full items-center justify-center">
                    <div className="text-center">
                      <img
                        src={profile}
                        alt="Ken Adrian Cabrera"
                        className="mx-auto h-64 w-64 rounded-full object-cover border border-violet-300/20 shadow-2xl shadow-violet-500/20"
                      />

                      <p className="mt-5 text-xl font-bold">Ken Adrian</p>
                      <p className="mt-1 text-sm text-zinc-500">Developer Portfolio</p>
                    </div>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-white/[0.03] p-3">
                    <p className="text-lg font-bold text-white">10+</p>
                    <p className="text-xs text-zinc-500">Technologies</p>
                  </div>
                  <div className="rounded-xl bg-white/[0.03] p-3">
                    <p className="text-lg font-bold text-white">4+</p>
                    <p className="text-xs text-zinc-500">Projects</p>
                  </div>
                  <div className="rounded-xl bg-white/[0.03] p-3">
                    <p className="text-lg font-bold text-white">CS</p>
                    <p className="text-xs text-zinc-500">Student</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <a href="#about" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 animate-bounce text-zinc-600 sm:block">
            <ArrowDown size={20} />
          </a>
        </section>

        <section id="about" className="py-24 sm:py-32">
          <div className="container-wide">
            <SectionTitle
              eyebrow="About me"
              title="A developer who enjoys turning problems into useful software."
              text="I’m a Computer Science student who likes building applications from the interface all the way to the database. I focus on clean UI, practical functionality, and responsive experiences."
            />

            <div className="grid gap-5 lg:grid-cols-3">
              {[
                [GraduationCap, "Education", "Bachelor of Science in Computer Science"],
                [Code2, "Development", "Frontend, backend, databases, and full-stack projects"],
                [BriefcaseBusiness, "Approach", "Learn by building, experimenting, and solving real problems"],
              ].map(([Icon, title, description]) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  className="glass rounded-2xl p-6"
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300">
                    <Icon size={21} />
                  </div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-500">{description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="border-y border-white/5 bg-white/[0.015] py-24 sm:py-32">
          <div className="container-wide">
            <SectionTitle
              eyebrow="Skills"
              title="Tools I use to build."
              text="A growing toolkit across frontend development, backend systems, databases, and software development."
            />

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {skills.map(({ name, type, icon: Icon }) => (
                <motion.div
                  key={name}
                  whileHover={{ y: -4 }}
                  className="glass rounded-2xl p-5 transition"
                >
                  <Icon className="mb-5 text-violet-300" size={21} />
                  <p className="font-semibold text-zinc-100">{name}</p>
                  <p className="mt-1 text-xs text-zinc-500">{type}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="py-24 sm:py-32">
          <div className="container-wide">
            <SectionTitle
              eyebrow="Projects"
              title="Things I’ve built and explored."
              text="Replace the project descriptions, links, and visuals below with your actual repositories and live deployments."
            />

            <div className="grid gap-5 md:grid-cols-2">
              {projects.map((project, index) => (
                <motion.article
                  key={project.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: index * 0.06 }}
                  className="group glass overflow-hidden rounded-3xl"
                >
                  <div className={`relative h-48 bg-gradient-to-br ${project.gradient}`}>
                    <div className="absolute inset-0 grid-bg opacity-40" />
                    <div className="absolute bottom-5 left-5 rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs font-medium text-violet-100 backdrop-blur">
                      PROJECT {String(index + 1).padStart(2, "0")}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-xl font-bold">{project.title}</h3>
                      <ArrowUpRight className="shrink-0 text-zinc-600 transition group-hover:text-violet-300" size={20} />
                    </div>
                    <p className="mt-3 text-sm leading-7 text-zinc-500">{project.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-white/[0.05] px-3 py-1 text-xs text-zinc-400">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="border-y border-white/5 bg-white/[0.015] py-24 sm:py-32">
          <div className="container-wide">
            <SectionTitle
              eyebrow="Experience & education"
              title="Growing through projects, work, and learning."
            />

            <div className="relative max-w-3xl border-l border-violet-400/20 pl-7">
              <div className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-violet-400 shadow-lg shadow-violet-500/50" />
              <p className="text-sm font-semibold text-violet-300">Education</p>
              <h3 className="mt-2 text-xl font-bold">Cavite State University – Bacoor City Campus</h3>
              <p className="mt-1 text-sm text-zinc-500">Bachelor of Science in Computer Science</p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-500">
                Developing skills in programming, software engineering, databases, web development,
                and systems analysis while working on academic and personal projects.
              </p>
            </div>

            <div className="relative mt-12 max-w-3xl border-l border-violet-400/20 pl-7">
              <div className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-violet-400 shadow-lg shadow-violet-500/50" />
              <p className="text-sm font-semibold text-violet-300">Current focus</p>
              <h3 className="mt-2 text-xl font-bold">Full-stack web development</h3>
              <p className="mt-1 text-sm text-zinc-500">React · Tailwind · APIs · Databases · Backend systems</p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-500">
                Building responsive applications and improving software architecture, UI quality,
                and real-world development workflows.
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="py-24 sm:py-32">
          <div className="container-wide">
            <div className="relative overflow-hidden rounded-[2rem] border border-violet-400/15 bg-violet-500/[0.06] p-7 sm:p-12">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />
              <div className="relative max-w-2xl">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">
                  Contact
                </p>
                <h2 className="text-3xl font-black sm:text-5xl">Have a project in mind?</h2>
                <p className="mt-5 leading-7 text-zinc-400">
                  I’m open to opportunities, collaborations, and interesting projects. Let’s build
                  something useful together.
                </p>
                <a
                  href="mailto:your.email@example.com"
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-black transition hover:-translate-y-0.5"
                >
                  <Mail size={18} />
                  cabrerakenadrian@gmail.com
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-8">
        <div className="container-wide flex flex-col justify-between gap-4 text-sm text-zinc-600 sm:flex-row">
          <p>© {new Date().getFullYear()} Ken Adrian Cabrera. All rights reserved.</p>
          <p>Built with React + Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}

export default App;