import { Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080d16] px-6 py-8 text-[#eef3fb]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
        <p>© {new Date().getFullYear()} Amina Shotade. All rights reserved.</p>
        <a href="https://github.com/mindelias" target="_blank" rel="noreferrer" aria-label="GitHub profile" className="inline-flex items-center gap-2 transition hover:text-cyan-300"><Github className="h-4 w-4" /> GitHub</a>
      </div>
    </footer>
  );
}
