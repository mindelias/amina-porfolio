import { Github, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[#24221f]/15 bg-[#faf9f6] px-5 py-8 text-[#24221f] md:px-10">
      <div className="mx-auto flex max-w-[1380px] flex-col items-center justify-between gap-4 text-sm text-[#77716a] sm:flex-row">
        <p>© {new Date().getFullYear()} Amina Shotade. Built with curiosity and care.</p>
        <div className="flex items-center gap-5">
          <a href="https://github.com/mindelias" target="_blank" rel="noreferrer" aria-label="GitHub profile" className="transition hover:text-[#e66b37]"><Github size={17}/></a>
          <a href="https://www.linkedin.com/in/shotade-aminat" target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="transition hover:text-[#e66b37]"><Linkedin size={17}/></a>
        </div>
      </div>
    </footer>
  );
}
