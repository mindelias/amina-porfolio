"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Download, Github, Linkedin, Mail, MoveUpRight } from "lucide-react";

const projects = [
  { name: "WurqCred", category: "WORKFORCE OPERATIONS", image: "/images/projects/wurqcred.png", description: "A workforce and business operations platform supporting employer, staff and worker workflows.", contribution: "Technical design and backend engineering across onboarding, identity verification, role configuration and access workflows.", tags: ["Node.js", "TypeScript", "NestJS", "PostgreSQL", "Redis"] },
  { name: "Seflora AI", category: "AI CONTENT PLATFORM", image: "/images/services/ai-automation.svg", description: "An AI-powered content creation platform bringing conversational assistance and media generation into one workflow.", contribution: "Full-stack engineering across the product experience, AI integrations, asynchronous media processing and platform services.", tags: ["NestJS", "PostgreSQL", "Redis", "BullMQ", "NATS"], href: "https://dev.seflora.0ai.site/" },
  { name: "Zero AI", category: "GENERATIVE VIDEO", image: "/images/projects/zero-ai.png", description: "A generative-video product focused on turning creative inputs into video outputs.", contribution: "Full-stack engineering across the product experience and AI-powered video generation workflows.", tags: ["NestJS", "TypeScript", "AI integrations"], href: "https://0ai.site/" },
  { name: "Linkify", category: "CREATOR & BUSINESS TOOLS", image: "/images/projects/linkify.png", description: "A platform that helps creators and businesses bring their important links together in one place.", contribution: "Product engineering contribution.", tags: ["Web platform", "Product engineering"], href: "https://linkify.bio/" },
  { name: "Trips", category: "TRAVEL TECHNOLOGY", image: "/images/projects/trips-lp.svg", description: "A travel platform for discovering and booking travel experiences.", contribution: "Software engineering contribution across product workflows.", tags: ["React Native", "React", "Node.js"], href: "https://www.trips.ng/ke" },
  { name: "Capera", category: "FINTECH", image: "/images/projects/withcapera.svg", description: "A digital financial product experience across web and mobile.", contribution: "Contributed across both frontend and backend engineering.", tags: ["Frontend", "Backend", "Fintech"] },
  { name: "Seamfix", category: "IDENTITY & DIGITAL SERVICES", image: "/images/projects/seamfix-1.svg", description: "Digital identity and services product experiences.", contribution: "Led the frontend engineering contribution.", tags: ["Frontend", "React", "API integration"] },
  { name: "Payment Platform", category: "PAYMENTS", image: "/images/projects/payment-platform.svg", description: "A payment product interface focused on clear transaction workflows.", contribution: "Led the frontend engineering contribution.", tags: ["Frontend", "Payments", "API integration"] },
  { name: "Karibu", category: "MOBILE APPLICATION", image: "/images/projects/karibu-app.svg", description: "A mobile product experience presented through selected application screens.", contribution: "Mobile and application engineering contribution.", tags: ["React Native", "Mobile"] },
];

const capabilities = [
  ["01", "Backend & platform engineering", "APIs, data models, queues, integrations and dependable application foundations."],
  ["02", "AI product engineering", "LLM integrations, generative workflows, provider abstractions and media pipelines."],
  ["03", "Web & mobile applications", "Product experiences built across React, Next.js and React Native."],
  ["04", "Technical leadership", "Turning product requirements into clear technical decisions and deliverable engineering work."],
];

const rise = { hidden: { opacity: 0, y: 34 }, visible: { opacity: 1, y: 0 } };

export default function HomePage() {
  const reduceMotion = useReducedMotion();
  const reveal = reduceMotion ? {} : { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.16 }, variants: rise, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const } };
  return (
    <main className="overflow-hidden bg-[#faf9f6] text-[#24221f]">
      <header className="sticky top-0 z-50 border-b border-[#24221f]/10 bg-[#faf9f6]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-[1380px] items-center justify-between px-5 py-5 md:px-10">
          <a href="#top" className="font-semibold tracking-[-0.055em] text-xl md:text-2xl">Amina Shotade<span className="text-[#e66b37]">.</span></a>
          <div className="hidden items-center gap-9 text-sm md:flex">
            <a className="transition hover:text-[#e66b37]" href="#work">Selected work</a><a className="transition hover:text-[#e66b37]" href="#about">About</a><a className="transition hover:text-[#e66b37]" href="#expertise">Expertise</a>
          </div>
          <a href="#contact" className="group inline-flex items-center gap-2 rounded-full bg-[#e66b37] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#c95020]">Let’s talk <MoveUpRight size={15} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/></a>
        </nav>
      </header>

      <section id="top" className="relative mx-auto grid min-h-[680px] max-w-[1380px] items-center gap-12 px-5 py-24 md:grid-cols-[1.15fr_.85fr] md:px-10 md:py-32">
        <div className="pointer-events-none absolute -left-48 top-16 h-[460px] w-[460px] rounded-full bg-[#f1d5c5]/50 blur-[100px]"/>
        <motion.div {...reveal} className="relative z-10">
          <p className="mb-8 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.25em] text-[#b6532a]"><span className="h-px w-10 bg-[#e66b37]"/> Software engineer · Product builder · Technical leader</p>
          <h1 className="max-w-4xl text-[clamp(3.5rem,8vw,7.6rem)] font-medium leading-[.91] tracking-[-.075em]">I make complex ideas <span className="font-serif italic font-normal text-[#e66b37]">work.</span></h1>
          <p className="mt-9 max-w-xl text-lg leading-8 text-[#66615c] md:text-xl">I’m Amina — a senior software engineer building thoughtful digital products, dependable platforms and AI-powered applications.</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#work" className="group inline-flex items-center gap-3 rounded-full bg-[#24221f] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#e66b37]">Explore selected work <ArrowDownRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1"/></a>
            <a href="https://github.com/mindelias" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-3 text-sm font-semibold hover:text-[#e66b37]"><Github size={17}/> GitHub <ArrowUpRight size={14}/></a>
            <a href="/Amina_Shotade_CV.pdf" download="Amina-Shotade-CV.pdf" className="inline-flex items-center gap-2 rounded-full border border-[#24221f]/20 px-5 py-3 text-sm font-semibold transition hover:border-[#e66b37] hover:text-[#e66b37]"><Download size={16}/> Download CV</a>
          </div>
          <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-[#24221f]/15 pt-6 text-xs font-semibold uppercase tracking-[.16em] text-[#77716a]"><span>8+ years building software</span><span>Web · Mobile · AI</span><span>Lagos, Nigeria</span></div>
        </motion.div>
        <motion.div {...(reduceMotion ? {} : { initial: { opacity: 0, scale: .92, rotate: 3 }, animate: { opacity: 1, scale: 1, rotate: 0 }, transition: { duration: 1, delay: .15, ease: [0.22, 1, 0.36, 1] as const } })} className="relative mx-auto w-full max-w-[540px]">
          <div className="relative aspect-[.9] overflow-hidden rounded-[2rem] bg-[#e66b37] p-7 text-white md:p-10">
            <div className="absolute -right-16 -top-12 h-72 w-72 rounded-full border border-white/25"/><div className="absolute -right-2 top-12 h-72 w-72 rounded-full border border-white/25"/><div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/25"/>
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-start justify-between"><span className="text-xs font-semibold uppercase tracking-[.22em]">A closer look at how I build</span><span className="text-3xl">↗</span></div>
              <div><p className="font-serif text-6xl italic leading-none md:text-7xl">Think.</p><p className="mt-2 font-serif text-6xl italic leading-none md:text-7xl">Design.</p><p className="mt-2 font-serif text-6xl italic leading-none md:text-7xl">Deliver.</p></div>
              <div className="flex items-end justify-between border-t border-white/40 pt-5"><span className="max-w-[210px] text-sm leading-6 text-white/80">Good engineering starts with understanding the problem.</span><span className="font-mono text-xs">AS / 2026</span></div>
            </div>
          </div>
          {!reduceMotion && <motion.div aria-hidden className="absolute -right-5 top-1/3 h-20 w-20 rounded-full border-[12px] border-[#faf9f6] bg-[#29251f]" animate={{ y: [0, -18, 0], rotate: [0, 90, 180] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}/>}
        </motion.div>
      </section>

      <section id="work" className="bg-[#f0eee9] px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1380px]">
          <motion.div {...reveal} className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div><p className="text-xs font-bold uppercase tracking-[.24em] text-[#b6532a]">01 / Selected work</p><h2 className="mt-5 max-w-3xl text-5xl font-medium leading-[.98] tracking-[-.06em] md:text-7xl">A few things I’ve helped <span className="font-serif italic font-normal text-[#e66b37]">bring to life.</span></h2></div>
            <p className="max-w-sm text-base leading-7 text-[#706a63]">Real products, real interfaces and engineering work across different problem spaces. Select a project to explore it.</p>
          </motion.div>
          <div className="grid gap-x-7 gap-y-14 md:grid-cols-2">
            {projects.map((project, index) => (
              <motion.article key={project.name} {...(reduceMotion ? {} : { initial: { opacity: 0, y: 55 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .12 }, transition: { duration: .7, delay: (index % 2) * .12, ease: [0.22, 1, 0.36, 1] as const } })} className="group">
                <a href={project.href || "#contact"} target={project.href ? "_blank" : undefined} rel={project.href ? "noreferrer" : undefined} className="relative block overflow-hidden rounded-[1.5rem] bg-[#e4e0d9]">
                  <div className="relative aspect-[1.42] overflow-hidden">
                    <Image src={project.image} alt={project.name + " product preview"} fill className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]" sizes="(max-width: 768px) 100vw, 50vw"/>
                  </div>
                  <span className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-[#faf9f6] text-[#24221f] transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-[#e66b37] group-hover:text-white"><ArrowUpRight size={19}/></span>
                </a>
                <div className="mt-5 flex items-start justify-between gap-4"><div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#b6532a]">{project.category}</p><h3 className="mt-2 text-3xl font-medium tracking-[-.045em]">{project.name}</h3></div><span className="pt-1 font-mono text-xs text-[#8b847c]">0{index + 1}</span></div>
                <p className="mt-3 max-w-xl text-sm leading-6 text-[#6b655e]">{project.description}</p>
                <p className="mt-3 max-w-xl text-sm leading-6"><span className="font-semibold">My contribution: </span><span className="text-[#6b655e]">{project.contribution}</span></p>
                <div className="mt-4 flex flex-wrap gap-2">{project.tags.map(tag => <span key={tag} className="rounded-full border border-[#24221f]/15 px-3 py-1.5 text-[11px] text-[#625c55]">{tag}</span>)}</div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="expertise" className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1380px]">
          <motion.div {...reveal}><p className="text-xs font-bold uppercase tracking-[.24em] text-[#b6532a]">02 / What I bring</p><h2 className="mt-5 max-w-3xl text-5xl font-medium leading-[.98] tracking-[-.06em] md:text-7xl">Engineering from the <span className="font-serif italic font-normal text-[#e66b37]">inside out.</span></h2></motion.div>
          <div className="mt-16 border-t border-[#24221f]/15">{capabilities.map(([number,title,description]) => <motion.div key={number} {...reveal} className="grid gap-3 border-b border-[#24221f]/15 py-7 md:grid-cols-[80px_1fr_1fr] md:items-center"><span className="font-mono text-xs text-[#b6532a]">{number}</span><h3 className="text-2xl font-medium tracking-[-.04em]">{title}</h3><p className="max-w-lg text-sm leading-6 text-[#706a63]">{description}</p></motion.div>)}</div>
        </div>
      </section>

      <section id="about" className="bg-[#24221f] px-5 py-24 text-[#faf9f6] md:px-10 md:py-32">
        <motion.div {...reveal} className="mx-auto grid max-w-[1380px] gap-12 md:grid-cols-[.8fr_1.2fr]">
          <div><p className="text-xs font-bold uppercase tracking-[.24em] text-[#f19a70]">03 / A little about me</p><h2 className="mt-5 text-5xl font-medium leading-[.98] tracking-[-.06em] md:text-7xl">Curiosity first. <span className="font-serif italic font-normal text-[#f19a70]">Complexity second.</span></h2></div>
          <div className="space-y-6 text-lg leading-8 text-white/70"><p>I’m a senior full-stack engineer with 8+ years of experience building web and mobile applications across fintech, workforce operations and AI-powered products.</p><p>I work across frontend experiences, backend services and the architecture connecting them. I care about making sound technical decisions, protecting data integrity and building systems that teams can understand, operate and evolve.</p><p>My approach is practical: understand the problem, make the trade-offs visible, then build the simplest dependable solution.</p><a href="#contact" className="inline-flex items-center gap-3 border-b border-[#f19a70] pb-2 text-sm font-semibold text-[#f19a70]">More about working together <ArrowUpRight size={16}/></a></div>
        </motion.div>
      </section>

      <section id="contact" className="px-5 py-24 md:px-10 md:py-32">
        <motion.div {...reveal} className="mx-auto max-w-[1380px]">
          <p className="text-xs font-bold uppercase tracking-[.24em] text-[#b6532a]">04 / Get in touch</p>
          <div className="mt-6 flex flex-col justify-between gap-10 md:flex-row md:items-end"><h2 className="max-w-4xl text-6xl font-medium leading-[.92] tracking-[-.07em] md:text-8xl">Let’s build something <span className="font-serif italic font-normal text-[#e66b37]">that matters.</span></h2><div className="flex shrink-0 flex-col items-start gap-4"><a href="mailto:shotadeaminat@gmail.com" className="inline-flex items-center gap-3 rounded-full bg-[#e66b37] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#c95020]"><Mail size={17}/> Email me <ArrowUpRight size={16}/></a><div className="flex gap-5 text-sm text-[#6b655e]"><a className="hover:text-[#e66b37]" href="https://www.linkedin.com/in/shotade-aminat" target="_blank" rel="noreferrer"><Linkedin size={17}/></a><a className="hover:text-[#e66b37]" href="https://github.com/mindelias" target="_blank" rel="noreferrer"><Github size={17}/></a></div></div></div>
        </motion.div>
      </section>
    </main>
  );
}
