// app/page.tsx
import Link from "next/link";
import { format } from "date-fns";
import { ArrowRight, CalendarDays, MapPin, MessageCircle, Search } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { coverFor, HERO_IMAGE } from "@/lib/images";
import { displayTags, tagValue } from "@/lib/tags";
import CoverImage from "@/components/CoverImage";

// Always read fresh data from the database.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const now = new Date();

  const [projectCount, threadCount, upcomingCount, eventCountries, projects, threads, events] = await Promise.all([
    prisma.project.count(),
    prisma.thread.count(),
    prisma.event.count({ where: { date: { gte: now } } }),
    prisma.event.findMany({ where: { country: { not: null } }, select: { country: true }, distinct: ["country"] }),
    prisma.project.findMany({ orderBy: { createdAt: "desc" }, take: 4 }),
    prisma.thread.findMany({ orderBy: { createdAt: "desc" }, take: 3 }),
    prisma.event.findMany({ where: { date: { gte: now } }, orderBy: { date: "asc" }, take: 3 }),
  ]);

  const [featured, ...moreProjects] = projects;
  const heroImage = featured ? coverFor(featured) : HERO_IMAGE;

  const stats = [
    { value: projectCount, label: "Projects", caption: "Case studies and pilots" },
    { value: threadCount, label: "Discussions", caption: "Q&A and field lessons" },
    { value: upcomingCount, label: "Upcoming events", caption: "Conferences and workshops" },
    { value: eventCountries.length, label: "Countries", caption: "Where events take place" },
  ];

  return (
    <>
      {/* HERO */}
      <section className="container-page grid items-center gap-12 pb-16 pt-12 md:pt-20 lg:grid-cols-2">
        <div className="space-y-7">
          <p className="eyebrow text-water">Mining · Mine water · Hydrogeology</p>
          <h1 className="text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
            Where mining and water engineers share what actually works.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-ink-soft">
            Real dewatering, mine-water and hydrogeology projects, honest field lessons and the events that matter, in
            one professional network.
          </p>

          <form action="/projects" className="flex max-w-xl gap-2 rounded-2xl border border-paper-line bg-white p-1.5 shadow-sm">
            <label className="flex flex-1 items-center gap-3 pl-3">
              <Search className="h-5 w-5 shrink-0 text-ink-muted" aria-hidden="true" />
              <span className="sr-only">Search projects</span>
              <input
                name="q"
                placeholder="Search projects, e.g. pit lake, mine water…"
                className="w-full bg-transparent py-3 text-base outline-none placeholder:text-ink-muted"
              />
            </label>
            <button className="btn-dark rounded-xl">Search</button>
          </form>

          <div className="flex flex-wrap gap-3">
            <Link href="/projects" className="btn-primary">
              Browse projects <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/community" className="btn-ghost">
              Join the discussion
            </Link>
          </div>
        </div>

        <div className="relative">
          <CoverImage image={heroImage} priority showCredit className="aspect-[4/3] rounded-3xl shadow-xl shadow-black/10" />
          {featured && (
            <Link
              href={`/projects/${featured.id}`}
              className="absolute -bottom-8 left-4 right-4 rounded-2xl bg-ink p-5 text-white shadow-xl transition hover:-translate-y-0.5 sm:left-auto sm:right-6 sm:w-80"
            >
              <span className="eyebrow text-copper-light">Featured project</span>
              <span className="mt-2 line-clamp-2 block font-display text-lg font-semibold leading-snug">{featured.title}</span>
              <span className="mt-2 inline-flex items-center gap-1 text-sm text-white/70">
                Read the case study <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          )}
        </div>
      </section>

      {/* STATS */}
      <section className="container-page mt-8">
        <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-paper-line bg-paper-line gap-px lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-white p-6 sm:p-7">
              <dd className="font-display text-4xl font-bold tracking-tight">{s.value}</dd>
              <dt className="mt-1 font-semibold">{s.label}</dt>
              <p className="text-sm text-ink-muted">{s.caption}</p>
            </div>
          ))}
        </dl>
      </section>

      {/* PROJECTS */}
      {moreProjects.length > 0 && (
        <section className="container-page mt-24 space-y-8">
          <SectionHeader eyebrow="Featured projects" title="Learn from real sites" href="/projects" linkLabel="View all projects" />
          <div className="grid gap-6 md:grid-cols-3">
            {moreProjects.map((p) => {
              const tags = displayTags(p.tags);
              return (
                <Link key={p.id} href={`/projects/${p.id}`} className="card group flex flex-col overflow-hidden">
                  <CoverImage image={coverFor(p)} className="aspect-[16/10]" />
                  <div className="flex flex-1 flex-col gap-3 p-5">
                    {tags[0] && <span className="chip w-fit bg-copper-tint text-copper-dark">{tags[0]}</span>}
                    <h3 className="line-clamp-2 text-lg font-semibold leading-snug group-hover:text-copper">{p.title}</h3>
                    {p.summary && <p className="line-clamp-3 text-sm leading-relaxed text-ink-soft">{p.summary}</p>}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* COMMUNITY + EVENTS */}
      <section className="container-page mt-24 grid gap-6 lg:grid-cols-5">
        <div className="rounded-3xl border border-paper-line bg-white p-6 sm:p-8 lg:col-span-3">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold">
              <MessageCircle className="h-6 w-6 text-water" aria-hidden="true" /> From the community
            </h2>
            <Link href="/community" className="text-sm font-semibold hover:text-copper">All discussions →</Link>
          </div>
          {threads.length === 0 ? (
            <p className="py-6 text-ink-muted">No discussions yet. Start the first one.</p>
          ) : (
            <ul className="divide-y divide-paper-line">
              {threads.map((t) => (
                <li key={t.id}>
                  <Link href={`/community/${t.id}`} className="group flex gap-4 py-4">
                    <CoverImage image={coverFor(t)} className="h-16 w-20 shrink-0 rounded-xl" />
                    <div className="min-w-0 space-y-1">
                      <span className="chip bg-water-tint text-water-dark">{tagValue(t.tags, "tag") ?? "Discussion"}</span>
                      <p className="line-clamp-2 font-semibold group-hover:text-copper">{t.title}</p>
                      <p className="text-xs text-ink-muted">
                        {t.replies} replies · {t.likes} likes · {format(t.createdAt, "MMM d, yyyy")}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-3xl border border-paper-line bg-white p-6 sm:p-8 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold">
              <CalendarDays className="h-6 w-6 text-copper" aria-hidden="true" /> Upcoming events
            </h2>
            <Link href="/events" className="text-sm font-semibold hover:text-copper">All →</Link>
          </div>
          {events.length === 0 ? (
            <p className="py-6 text-ink-muted">No upcoming events yet.</p>
          ) : (
            <ul className="space-y-3">
              {events.map((e) => (
                <li key={e.id}>
                  <Link href={`/events/${e.id}`} className="group flex items-center gap-4 rounded-2xl p-2 transition hover:bg-paper">
                    <span className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-ink text-white">
                      <span className="text-[11px] font-semibold uppercase text-copper-light">{format(e.date, "MMM")}</span>
                      <span className="font-display text-2xl font-bold leading-none">{format(e.date, "d")}</span>
                    </span>
                    <span className="min-w-0 space-y-1">
                      <span className="line-clamp-2 block font-semibold leading-snug group-hover:text-copper">{e.title}</span>
                      {(e.location || e.country) && (
                        <span className="flex items-center gap-1 text-xs text-ink-muted">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="truncate">{[e.location, e.country].filter(Boolean).join(", ")}</span>
                        </span>
                      )}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="container-page mt-24">
        <div className="flex flex-col gap-8 rounded-[28px] bg-ink p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl space-y-3">
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">Your project could help the next engineer.</h2>
            <p className="text-lg leading-relaxed text-white/70">
              Share a case study in ten minutes: the site, the problem, what you tried and what you would do differently.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/projects/new" className="btn-primary px-7 py-4 text-base">Share a project</Link>
            <Link href="/community" className="btn border border-white/30 px-7 py-4 text-base text-white hover:bg-white/10">
              Ask the community
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionHeader({ eyebrow, title, href, linkLabel }: { eyebrow: string; title: string; href: string; linkLabel: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="space-y-2">
        <p className="eyebrow text-copper">{eyebrow}</p>
        <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
      </div>
      <Link href={href} className="inline-flex items-center gap-1 text-sm font-semibold hover:text-copper">
        {linkLabel} <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
