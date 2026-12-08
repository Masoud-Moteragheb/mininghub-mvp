// app/events/page.tsx
import { format } from "date-fns";
import Link from "next/link";
import { MapPin, Plus } from "lucide-react";
import type { Event, Organization } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { coverFor } from "@/lib/images";
import CoverImage from "@/components/CoverImage";
import PageHeader from "@/components/PageHeader";

export const dynamic = "force-dynamic";
export const metadata = { title: "Events" };

type EventWithOrg = Event & { organization: Organization | null };

export default async function EventsPage() {
  const allEvents = await prisma.event.findMany({
    orderBy: { date: "asc" },
    include: { organization: true },
  });

  const now = new Date();
  const upcoming = allEvents.filter((e) => e.date >= now);
  const past = allEvents.filter((e) => e.date < now).reverse();

  return (
    <div className="container-page py-12">
      <PageHeader
        eyebrow="Events"
        title="Meet the people behind the projects"
        text="Conferences, workshops and colloquia on mining, mine water and hydrogeology."
        action={
          <Link href="/events/new" className="btn-ghost">
            <Plus className="h-4 w-4" /> Add an event
          </Link>
        }
      />

      <section className="mt-12">
        <h2 className="mb-6 text-2xl font-bold">Upcoming</h2>
        {upcoming.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-paper-line bg-white p-8 text-center text-ink-muted">
            No upcoming events yet. Check back soon.
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>

      {past.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-bold">Past events</h2>
          <div className="grid gap-6 opacity-80 md:grid-cols-2 lg:grid-cols-3">
            {past.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function EventCard({ event }: { event: EventWithOrg }) {
  const dateText = event.endDate && format(event.endDate, "yyyy-MM-dd") !== format(event.date, "yyyy-MM-dd")
    ? `${format(event.date, "d MMM")} – ${format(event.endDate, "d MMM yyyy")}`
    : format(event.date, "d MMMM yyyy");

  return (
    <Link href={`/events/${event.id}`} className="card group flex flex-col overflow-hidden">
      <div className="relative">
        <CoverImage image={coverFor(event)} className="aspect-[16/9]" />
        <span className="absolute left-4 top-4 flex h-16 w-16 flex-col items-center justify-center rounded-xl bg-white text-ink shadow">
          <span className="text-[11px] font-semibold uppercase text-copper">{format(event.date, "MMM")}</span>
          <span className="font-display text-2xl font-bold leading-none">{format(event.date, "d")}</span>
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">{dateText}</p>
        <h3 className="line-clamp-2 text-lg font-semibold leading-snug group-hover:text-copper">{event.title}</h3>
        {(event.location || event.country) && (
          <p className="flex items-start gap-1.5 text-sm text-ink-soft">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {[event.location, event.country].filter(Boolean).join(", ")}
          </p>
        )}
        {event.organization && <p className="mt-auto pt-2 text-xs text-ink-muted">By {event.organization.name}</p>}
      </div>
    </Link>
  );
}
