import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import Logo from "./Logo";
import { PROFILE } from "@/lib/profile";

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-paper-line bg-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr]">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <Logo />
            <span className="font-display text-lg font-bold">MiningHub</span>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
            A knowledge network for mining, mine-water and hydrogeology engineers: real projects, field lessons and
            events in one place.
          </p>
        </div>
        <div className="space-y-3 text-sm">
          <p className="eyebrow text-ink-muted">Explore</p>
          <ul className="space-y-2">
            <li><Link href="/projects" className="hover:text-copper">Projects</Link></li>
            <li><Link href="/community" className="hover:text-copper">Community</Link></li>
            <li><Link href="/events" className="hover:text-copper">Events</Link></li>
          </ul>
        </div>
        <div className="space-y-3 text-sm">
          <p className="eyebrow text-ink-muted">About</p>
          <ul className="space-y-2">
            <li><Link href="/about" className="hover:text-copper">About &amp; contact</Link></li>
            <li><Link href="/projects/new" className="hover:text-copper">Share a project</Link></li>
            <li><Link href="/credits" className="hover:text-copper">Image credits</Link></li>
            <li>
              <a href="https://github.com/Masoud-Moteragheb/mininghub-mvp" className="hover:text-copper" target="_blank" rel="noopener noreferrer">
                Source on GitHub
              </a>
            </li>
          </ul>
        </div>
        <div className="space-y-3 text-sm">
          <p className="eyebrow text-ink-muted">Contact</p>
          <p className="font-semibold">{PROFILE.name}</p>
          <p className="text-ink-muted">{PROFILE.role}</p>
          <div className="flex gap-2 pt-1">
            {PROFILE.email && (
              <a href={`mailto:${PROFILE.email}`} aria-label="Email" className="flex h-10 w-10 items-center justify-center rounded-full border border-paper-line hover:border-ink">
                <Mail className="h-4 w-4" />
              </a>
            )}
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-full border border-paper-line hover:border-ink">
              <Linkedin className="h-4 w-4" />
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex h-10 w-10 items-center justify-center rounded-full border border-paper-line hover:border-ink">
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-paper-line">
        <p className="container-page py-5 text-xs text-ink-muted">© {new Date().getFullYear()} MiningHub · Built by {PROFILE.name}. Photos from Wikimedia Commons, credited on each page.</p>
      </div>
    </footer>
  );
}
