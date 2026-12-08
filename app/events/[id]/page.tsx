// app/events/[id]/page.tsx
import { notFound } from "next/navigation";
import { format } from "date-fns";
import Link from "next/link";
import { ArrowLeft, Building2, CalendarDays, ExternalLink, MapPin } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { coverFor } from "@/lib/images";
import CoverImage from "@/components/CoverImage";

type EventDetailPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: EventDetailPageProps) {
  const { id } = await params;
  const e = await prisma.event.findUnique({ where: { id }, select: { title: true } });
  return { title: e?.title ?? "Event" };
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { id } = await params;
  if (!id || typeof id !== "string") notFound();

  const event = await prisma.event.findUnique({
    where: { id },
    include: { organization: true },
  });
  if (!event) notFound();

  const dateText =
    event.endDate && format(event.endDate, "yyyy-MM-dd") !== format(event.date, "yyyy-MM-dd")
      ? `${format(event.date, "d MMMM")} – ${format(event.endDate, "d MMMM yyyy")}`
      : format(event.date, "EEEE, d MMMM yyyy");

  return (
    <article className="pb-8">
      <div className="relative">
        <CoverImage image={coverFor(event)} priority showCredit className="h-[320px] sm:h-[420px]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="container-page absolute inset-x-0 bottom-0 pb-10 text-white">
          <Link href="/events" className="pointer-events-auto mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-white/80 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> All events
          </Link>
          <h1 className="max-w-4xl text-3xl font-bold leading-tight sm:text-5xl">{event.title}</h1>
        </div>
      </div>

      <div className="container-page mt-10 grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-3xl border border-paper-line bg-white p-6 sm:p-10">
          <h2 className="text-2xl font-bold">About this event</h2>
          <p className="mt-4 whitespace-pre-line text-lg leading-relaxed text-ink-soft">
            {event.description || "More details will follow."}
          </p>
        </div>

        <aside className="h-fit space-y-5 rounded-3xl bg-ink p-6 text-white sm:p-8">
          <InfoRow icon={<CalendarDays className="h-5 w-5" />} label="Date" value={dateText} />
          {(event.location || event.country) && (
            <InfoRow icon={<MapPin className="h-5 w-5" />} label="Location" value={[event.location, event.country].filter(Boolean).join(", ")} />
          )}
          {event.organization && <InfoRow icon={<Building2 className="h-5 w-5" />} label="Organiser" value={event.organization.name} />}
          {event.url && (
            <a href={event.url} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
              Event website <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </aside>
      </div>
    </article>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 text-copper-light" aria-hidden="true">{icon}</span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-white/60">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div>
  );
}
