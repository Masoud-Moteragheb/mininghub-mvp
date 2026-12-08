// app/about/page.tsx
import { ExternalLink, Github, GraduationCap, Lightbulb, Linkedin, Mail, MapPin } from "lucide-react";
import { PROFILE } from "@/lib/profile";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="container-page py-12">
      {/* Intro */}
      <section className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <div className="space-y-6">
          <p className="eyebrow text-copper">About MiningHub</p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Built by an engineer, for engineers.</h1>
          <div className="space-y-4 text-lg leading-relaxed text-ink-soft">
            {PROFILE.bio.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
        </div>

        <aside className="rounded-3xl bg-ink p-7 text-white sm:p-8">
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-copper font-display text-2xl font-bold" aria-hidden="true">
              {PROFILE.initials}
            </span>
            <div>
              <p className="font-display text-xl font-bold leading-tight">{PROFILE.name}</p>
              <p className="text-sm text-white/70">{PROFILE.role}</p>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/80">{PROFILE.tagline}</p>
          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex items-center gap-3 text-white/80">
              <MapPin className="h-4 w-4 shrink-0 text-copper-light" aria-hidden="true" /> {PROFILE.location}
            </li>
            {PROFILE.email && (
            <li>
              <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-3 break-all hover:text-copper-light">
                <Mail className="h-4 w-4 shrink-0 text-copper-light" aria-hidden="true" /> {PROFILE.email}
              </a>
            </li>
            )}
          </ul>
          <div className="mt-7 grid grid-cols-2 gap-2">
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="btn bg-white text-ink hover:bg-paper">
              <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="btn border border-white/30 text-white hover:bg-white/10">
              <Github className="h-4 w-4" aria-hidden="true" /> GitHub
            </a>
          </div>
          {PROFILE.email && (
            <a href={`mailto:${PROFILE.email}?subject=MiningHub`} className="btn-primary mt-2 w-full">
              <Mail className="h-4 w-4" aria-hidden="true" /> Get in touch
            </a>
          )}
        </aside>
      </section>

      {/* Skills */}
      <section className="mt-20">
        <h2 className="text-2xl font-bold">Skills and tools</h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {PROFILE.skills.map((s) => (
            <li key={s} className="rounded-full border border-paper-line bg-white px-4 py-2 text-sm font-medium">{s}</li>
          ))}
        </ul>
      </section>

      {/* Projects */}
      <section className="mt-20">
        <h2 className="text-2xl font-bold">Projects</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {PROFILE.projects.map((p) => (
            <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="card group flex flex-col gap-3 p-6">
              <span className="font-display text-lg font-semibold group-hover:text-copper">{p.name}</span>
              <span className="text-sm leading-relaxed text-ink-soft">{p.text}</span>
              <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-copper">
                Live demo <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Studies + interests */}
      <section className="mt-20 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-paper-line bg-white p-6 sm:p-8">
          <h2 className="flex items-center gap-2 text-2xl font-bold">
            <GraduationCap className="h-6 w-6 text-water" aria-hidden="true" /> Studies
          </h2>
          <p className="mt-5 text-lg font-semibold">{PROFILE.study.degree}</p>
          <p className="text-sm text-ink-muted">{PROFILE.study.school} · {PROFILE.study.period}</p>
          <p className="mt-5 text-sm leading-relaxed text-ink-soft">
            <span className="font-semibold text-ink">Master’s thesis:</span> {PROFILE.thesis}
          </p>
        </div>
        <div className="rounded-3xl border border-paper-line bg-white p-6 sm:p-8">
          <h2 className="flex items-center gap-2 text-2xl font-bold">
            <Lightbulb className="h-6 w-6 text-copper" aria-hidden="true" /> Interests
          </h2>
          <ul className="mt-5 space-y-3">
            {PROFILE.interests.map((it) => (
              <li key={it} className="flex gap-3 text-ink-soft">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" aria-hidden="true" />
                {it}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
