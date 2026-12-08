import Link from "next/link";
import Logo from "./Logo";

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-paper-line bg-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[2fr_1fr_1fr]">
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
            <li><Link href="/projects/new" className="hover:text-copper">Share a project</Link></li>
            <li><Link href="/credits" className="hover:text-copper">Image credits</Link></li>
            <li>
              <a href="https://github.com/Masoud-Moteragheb/mininghub-mvp" className="hover:text-copper" target="_blank" rel="noopener noreferrer">
                Source on GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper-line">
        <p className="container-page py-5 text-xs text-ink-muted">© {new Date().getFullYear()} MiningHub. Photos from Wikimedia Commons, credited on each page.</p>
      </div>
    </footer>
  );
}
