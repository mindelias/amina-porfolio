"use client";

import { useState } from "react";

const items = [
  { label: "Work", href: "/#work" },
  { label: "Expertise", href: "/#expertise" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080d16]/95 text-[#eef3fb] backdrop-blur">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="/" className="text-lg font-semibold tracking-tight">Amina <span className="text-cyan-300">Shotade</span></a>
        <div className="hidden items-center gap-8 md:flex">
          {items.map((item) => <a key={item.label} href={item.href} className="text-sm text-slate-300 transition hover:text-cyan-300">{item.label}</a>)}
        </div>
        <a href="/#contact" className="hidden rounded-full border border-cyan-300/40 px-4 py-2 text-sm text-cyan-200 transition hover:bg-cyan-300 hover:text-slate-950 md:inline-flex">Let’s connect</a>
        <button type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-lg border border-white/15 px-3 py-2 text-sm md:hidden">{open ? "Close" : "Menu"}</button>
      </nav>
      {open && <div className="border-t border-white/10 px-6 py-4 md:hidden">{items.map((item) => <a key={item.label} href={item.href} onClick={() => setOpen(false)} className="block py-3 text-sm text-slate-300 hover:text-cyan-300">{item.label}</a>)}</div>}
    </header>
  );
}
