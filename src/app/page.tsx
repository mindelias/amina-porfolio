import Link from "next/link";
import { ArrowDown, ArrowRight, Github, Linkedin, Mail, Server, BrainCircuit, Layers3, Smartphone, Workflow, ShieldCheck } from "lucide-react";

const projects = [
  {
    name: "Seflora AI",
    type: "AI CONTENT PLATFORM",
    summary: "An AI-powered content creation platform designed around conversations, media generation and subscription-based usage.",
    contribution: "Backend architecture and implementation across AI provider integrations, asynchronous media processing and platform services.",
    architecture: ["NestJS", "PostgreSQL", "Redis", "BullMQ", "NATS", "OpenAI API", "S3 / MinIO", "FFmpeg"],
    note: "Selected engineering work",
  },
  {
    name: "Zero AI",
    type: "GENERATIVE VIDEO",
    summary: "A generative video product focused on turning creative inputs into video outputs.",
    contribution: "Backend engineering around a shared AI generation engine and provider-oriented video generation workflows.",
    architecture: ["NestJS", "TypeScript", "AI provider integrations", "Media processing"],
    note: "Selected engineering work",
  },
  {
    name: "WurqCred",
    type: "WORKFORCE OPERATIONS",
    summary: "A workforce and business operations platform supporting employer, staff and worker workflows.",
    contribution: "Technical design and implementation work spanning identity verification, onboarding, role-based access and notification infrastructure.",
    architecture: ["Node.js", "TypeScript", "NestJS", "PostgreSQL", "Redis", "Kafka", "REST APIs"],
    note: "Selected engineering work",
  },
];

const capabilities = [
  { icon: BrainCircuit, title: "AI-enabled products", text: "AI provider integrations, generation workflows, media pipelines and usage-aware platform services." },
  { icon: Server, title: "Backend architecture", text: "API design, modular services, data modelling, asynchronous processing and integration boundaries." },
  { icon: Layers3, title: "System design", text: "Domain boundaries, authorization models, consistency, reliability and pragmatic architecture decisions." },
  { icon: Smartphone, title: "Web and mobile", text: "Product interfaces and cross-platform applications built with React, Next.js and React Native." },
  { icon: Workflow, title: "Distributed workflows", text: "Queues, event-driven processing, retries, idempotency and operational failure handling." },
  { icon: ShieldCheck, title: "Security and access", text: "Authentication, role-based authorization, tenant-aware access and secure workflow design." },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#080d16] text-[#eef3fb]">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute -right-40 -top-48 h-[34rem] w-[34rem] rounded-full bg-cyan-400/10 blur-[120px]" />
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex h-20 items-center justify-between border-b border-white/10">
            <Link href="/" className="text-lg font-semibold tracking-tight">Amina <span className="text-cyan-300">Shotade</span></Link>
            <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
              <a href="#work" className="hover:text-cyan-300">Work</a>
              <a href="#expertise" className="hover:text-cyan-300">Expertise</a>
              <a href="#about" className="hover:text-cyan-300">About</a>
              <a href="#contact" className="hover:text-cyan-300">Contact</a>
            </nav>
            <a href="#contact" className="rounded-full border border-cyan-300/40 px-4 py-2 text-sm text-cyan-200 transition hover:bg-cyan-300 hover:text-slate-950">Let’s connect <ArrowRight className="ml-1 inline h-3.5 w-3.5" /></a>
          </div>

          <div className="grid gap-14 py-24 md:grid-cols-[1.3fr_0.7fr] md:items-center md:py-32">
            <div>
              <p className="mb-6 flex items-center gap-3 text-xs font-semibold tracking-[0.24em] text-cyan-300"><span className="h-px w-8 bg-cyan-300" /> SOFTWARE ENGINEERING · AI · ARCHITECTURE</p>
              <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-0.045em] md:text-7xl">I build software systems that solve <span className="text-cyan-300">real problems.</span></h1>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-400">I’m Amina Shotade, a software engineer working across backend systems, AI-enabled products, web and mobile applications, and technical architecture.</p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a href="#work" className="rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200">Explore my work <ArrowDown className="ml-2 inline h-4 w-4" /></a>
                <a href="https://github.com/mindelias" target="_blank" rel="noreferrer" className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/60"><Github className="mr-2 inline h-4 w-4" /> GitHub</a>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 shadow-2xl shadow-cyan-950/30">
                <div className="mb-8 flex items-center justify-between"><span className="text-xs tracking-[0.2em] text-slate-500">ENGINEERING FOCUS</span><span className="h-2 w-2 rounded-full bg-emerald-400" /></div>
                <div className="space-y-5">
                  {[
                    ["01", "AI product engineering", "Building useful AI-powered workflows"],
                    ["02", "Backend and platforms", "Designing reliable application foundations"],
                    ["03", "Technical architecture", "Making trade-offs explicit and practical"],
                  ].map(([number, title, description]) => <div key={number} className="flex gap-4 border-b border-white/10 pb-5 last:border-0 last:pb-0"><span className="pt-1 font-mono text-xs text-cyan-300">{number}</span><div><h2 className="font-medium">{title}</h2><p className="mt-1 text-sm text-slate-500">{description}</p></div></div>)}
                </div>
                <div className="mt-8 rounded-2xl bg-[#0e1928] p-4 font-mono text-xs leading-6 text-slate-400"><span className="text-cyan-300">const</span> approach = [<br />&nbsp; "Understand the problem",<br />&nbsp; "Design for failure",<br />&nbsp; "Build for change"<br />];</div>
              </div>
              <div className="absolute -bottom-5 -left-5 -z-10 h-32 w-32 rounded-full border border-cyan-300/20" />
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p className="text-xs font-semibold tracking-[0.22em] text-cyan-300">SELECTED WORK</p><h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">Products and systems I’ve worked on</h2></div>
          <p className="max-w-md text-sm leading-6 text-slate-400">A selection of engineering work across AI products and business platforms. Contributions are described at a high level; detailed case studies can be added as project evidence is approved.</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((project, index) => <article key={project.name} className="group flex flex-col rounded-3xl border border-white/10 bg-white/[0.025] p-7 transition hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/[0.045]">
            <div className="mb-10 flex items-center justify-between"><span className="text-xs font-semibold tracking-[0.18em] text-cyan-300">{project.type}</span><span className="font-mono text-xs text-slate-600">0{index + 1}</span></div>
            <h3 className="text-2xl font-semibold">{project.name}</h3>
            <p className="mt-4 min-h-20 text-sm leading-6 text-slate-400">{project.summary}</p>
            <div className="mt-6 border-t border-white/10 pt-5"><p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Engineering contribution</p><p className="mt-2 text-sm leading-6 text-slate-300">{project.contribution}</p></div>
            <div className="mt-6 flex flex-wrap gap-2">{project.architecture.map((item) => <span key={item} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-400">{item}</span>)}</div>
            <p className="mt-auto pt-8 text-xs text-slate-600">{project.note}</p>
          </article>)}
        </div>
      </section>

      <section id="expertise" className="border-y border-white/10 bg-[#0b1320]">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="text-xs font-semibold tracking-[0.22em] text-cyan-300">WHAT I WORK ON</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">Engineering across the product lifecycle.</h2>
          <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map(({ icon: Icon, title, text }) => <div key={title}><div className="mb-5 inline-flex rounded-xl border border-cyan-300/20 bg-cyan-300/5 p-3 text-cyan-300"><Icon className="h-5 w-5" /></div><h3 className="text-lg font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{text}</p></div>)}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[0.7fr_1.3fr]">
        <div><p className="text-xs font-semibold tracking-[0.22em] text-cyan-300">ABOUT</p><h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">How I think about engineering.</h2></div>
        <div className="space-y-5 text-base leading-8 text-slate-400">
          <p>I’m an engineer interested in the space where product requirements meet complex technical systems. My work spans application development, backend engineering, AI integrations and architecture.</p>
          <p>I care about understanding the underlying problem before choosing a technology. That means making system boundaries clear, protecting data integrity, planning for failures and keeping solutions maintainable for the teams that operate them.</p>
          <p>I’m also developing my technical leadership practice: reviewing design decisions, communicating trade-offs and helping teams turn product requirements into dependable software.</p>
        </div>
      </section>

      <section id="contact" className="border-t border-white/10 bg-[#0b1320]">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-20 md:flex-row md:items-center md:justify-between">
          <div><p className="text-xs font-semibold tracking-[0.22em] text-cyan-300">CONTACT</p><h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">Have a meaningful problem to solve?</h2><p className="mt-4 max-w-xl text-sm leading-6 text-slate-400">I’m open to conversations about engineering leadership, AI product development and challenging software systems.</p></div>
          <a href="https://github.com/mindelias" target="_blank" rel="noreferrer" className="shrink-0 rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200">Connect on GitHub <ArrowRight className="ml-2 inline h-4 w-4" /></a>
        </div>
      </section>
    </main>
  );
}
