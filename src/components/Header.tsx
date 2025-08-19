import Link from "next/link";
import { FaLinkedin, FaGithub, FaDownload } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--surface)]/95">
      <nav className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="font-semibold tracking-tight text-lg text-[var(--primary)] dark:text-white no-underline"
          >
            Kuntal Pramanik
          </Link>
          <div className="hidden sm:flex gap-1 text-sm">
            <Link
              href="/#about"
              className="px-3 py-1 rounded-full text-slate-800 dark:text-white/80 hover:bg-slate-50/60 dark:hover:bg-white/10 transition no-underline"
            >
              About
            </Link>
            <Link
              href="/#skills"
              className="px-3 py-1 rounded-full text-slate-800 dark:text-white/80 hover:bg-slate-50/60 dark:hover:bg-white/10 transition no-underline"
            >
              Skills
            </Link>
            <Link
              href="/#projects"
              className="px-3 py-1 rounded-full text-slate-800 dark:text-white/80 hover:bg-slate-50/60 dark:hover:bg-white/10 transition no-underline"
            >
              Projects
            </Link>
            <Link
              href="/#contact"
              className="px-3 py-1 rounded-full text-slate-800 dark:text-white/80 hover:bg-slate-50/60 dark:hover:bg-white/10 transition no-underline"
            >
              Contact
            </Link>
          </div>
        </div>
        <div
          className="hidden sm:flex items-center gap-2"
          aria-label="Header actions"
        >
          <a
            href="/api/resume?download=1"
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-2 h-8 px-3 rounded-full border border-slate-200 dark:border-white/15 bg-white/70 dark:bg-white/5 backdrop-blur text-sm text-slate-800 dark:text-white/80 hover:bg-slate-50/60 dark:hover:bg-white/10 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] motion-safe:hover:scale-[1.02] active:scale-95 no-underline"
            aria-label="Download Resume"
            title="Download Resume"
          >
            <FaDownload className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>
          <a
            className="group inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 dark:border-white/15 bg-white/70 dark:bg-white/5 backdrop-blur text-slate-800 dark:text-white/80 hover:bg-slate-50/60 dark:hover:bg-white/10 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] motion-safe:hover:scale-105 active:scale-95 no-underline"
            href="https://leetcode.com/u/kuntalpramanik964/"
            target="_blank"
            rel="noreferrer noopener"
            title="LeetCode"
            aria-label="LeetCode"
          >
            <SiLeetcode className="h-4 w-4 transition-colors group-hover:text-[#FFA116]" />
          </a>
          <a
            className="group inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 dark:border-white/15 bg-white/70 dark:bg-white/5 backdrop-blur text-slate-800 dark:text-white/80 hover:bg-slate-50/60 dark:hover:bg-white/10 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] motion-safe:hover:scale-105 active:scale-95 no-underline"
            href="https://www.linkedin.com/in/kuntal-pramanik/"
            target="_blank"
            rel="noreferrer noopener"
            title="LinkedIn"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="h-4 w-4 transition-colors group-hover:text-[#0A66C2]" />
          </a>
          <a
            className="group inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 dark:border-white/15 bg-white/70 dark:bg-white/5 backdrop-blur text-slate-800 dark:text-white/80 hover:bg-slate-50/60 dark:hover:bg-white/10 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] motion-safe:hover:scale-105 active:scale-95 no-underline"
            href="https://github.com/KUNTALPRAMANIK13"
            target="_blank"
            rel="noreferrer noopener"
            title="GitHub"
            aria-label="GitHub"
          >
            <FaGithub className="h-4 w-4 transition-colors group-hover:text-black dark:group-hover:text-white" />
          </a>
        </div>
      </nav>
    </header>
  );
}
