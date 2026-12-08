// app/projects/[id]/page.tsx
import { prisma, publicOwner } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, ExternalLink, Star, User } from "lucide-react";
import CoverImage from "@/components/CoverImage";
import { coverFor } from "@/lib/images";
import { displayTags } from "@/lib/tags";

type ProjectDetailPageProps = {
  // In Next.js 16 params is a Promise.
  params: Promise<{ id: string }>;
};

// Seed summaries end with "Source: <url>"; show that link as a button instead of raw text.
function splitSource(summary: string | null): { text: string; source?: string } {
  if (!summary) return { text: "" };
  const m = summary.match(/\s*Source:\s*(https?:\/\/\S+)\s*$/);
  if (!m) return { text: summary };
  return { text: summary.slice(0, m.index).trim(), source: m[1] };
}

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const p = await prisma.project.findUnique({ where: { id }, select: { title: true } });
  return { title: p?.title ?? "Project" };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  if (!id || typeof id !== "string") return notFound();

  const project = await prisma.project.findUnique({
    where: { id },
    include: { owner: publicOwner },
  });
  if (!project) return notFound();

  const image = coverFor(project);
  const tags = displayTags(project.tags);
  const { text, source } = splitSource(project.summary);

  const related = await prisma.project.findMany({
    where: { id: { not: project.id } },
    orderBy: { createdAt: "desc" },
    take: 3,
  });

  return (
    <article className="pb-8">
      <div className="container-page pt-8">
        <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink">
          <ArrowLeft className="h-4 w-4" /> All projects
        </Link>
      </div>

      <header className="container-page mt-6 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div className="space-y-5">
          <div className="flex flex-wrap gap-1.5">
            {tags.map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{project.title}</h1>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted">
            <span className="inline-flex items-center gap-1.5"><User className="h-4 w-4" /> {project.owner?.name ?? "Community member"}</span>
            <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" /> {project.createdAt.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</span>
            <span className="inline-flex items-center gap-1.5"><Star className="h-4 w-4" /> {project.stars}</span>
          </div>
        </div>
        <CoverImage image={image} priority showCredit className="aspect-[4/3] rounded-3xl" />
      </header>

      <div className="container-page mt-12 grid gap-10 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-3xl border border-paper-line bg-white p-6 sm:p-10">
          <h2 className="text-2xl font-bold">Overview</h2>
          <p className="mt-4 whitespace-pre-line text-lg leading-relaxed text-ink-soft">{text || "No summary yet."}</p>
          {source && (
            <a href={source} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-8">
              Read the original source <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>

        {related.length > 0 && (
          <aside className="space-y-4">
            <h2 className="text-xl font-bold">More projects</h2>
            {related.map((p) => (
              <Link key={p.id} href={`/projects/${p.id}`} className="card group flex gap-4 p-3">
                <CoverImage image={coverFor(p)} className="h-20 w-24 shrink-0 rounded-xl" />
                <span className="line-clamp-3 text-sm font-semibold leading-snug group-hover:text-copper">{p.title}</span>
              </Link>
            ))}
          </aside>
        )}
      </div>
    </article>
  );
}
