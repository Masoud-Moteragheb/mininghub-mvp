// app/projects/page.tsx
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import type { Prisma } from "@prisma/client";
import { Pagination } from "@/components/Pagination";
import CoverImage from "@/components/CoverImage";
import PageHeader from "@/components/PageHeader";
import { coverFor } from "@/lib/images";
import { displayTags } from "@/lib/tags";

export const revalidate = 0;
export const metadata = { title: "Projects" };

const PAGE_SIZE = 9;

type Props = {
  // In Next.js 16 searchParams is a Promise.
  searchParams: Promise<{ page?: string; q?: string }>;
};

export default async function ProjectsPage({ searchParams }: Props) {
  const { page: pageParam, q: rawQ } = await searchParams;
  const page = Math.max(1, Math.floor(Number(pageParam)) || 1);
  const q = (rawQ ?? "").trim().slice(0, 100);

  const where: Prisma.ProjectWhereInput = q
    ? {
        OR: [
          { title: { contains: q, mode: "insensitive" } },
          { summary: { contains: q, mode: "insensitive" } },
          { tags: { has: q } },
        ],
      }
    : {};

  const [totalCount, projects] = await Promise.all([
    prisma.project.count({ where }),
    prisma.project.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
  ]);

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

  return (
    <div className="container-page py-12">
      <PageHeader
        eyebrow="Projects"
        title="Learn from real sites"
        text="Case studies on mine water, dewatering, treatment and post-mining from across Europe."
        action={
          <Link href="/projects/new" className="btn-primary">
            <Plus className="h-4 w-4" /> Share a project
          </Link>
        }
      />

      <form className="mt-8 flex max-w-xl gap-2 rounded-2xl border border-paper-line bg-white p-1.5">
        <label className="flex flex-1 items-center gap-3 pl-3">
          <Search className="h-5 w-5 text-ink-muted" aria-hidden="true" />
          <span className="sr-only">Search projects</span>
          <input name="q" defaultValue={q} placeholder="Search by title, topic or country" className="w-full bg-transparent py-2.5 outline-none placeholder:text-ink-muted" />
        </label>
        <button className="btn-dark rounded-xl py-2.5">Search</button>
      </form>

      {q && (
        <p className="mt-4 text-sm text-ink-muted">
          {totalCount} result{totalCount === 1 ? "" : "s"} for “{q}” ·{" "}
          <Link href="/projects" className="font-semibold text-ink hover:text-copper">Clear search</Link>
        </p>
      )}

      {totalCount === 0 ? (
        <div className="mt-10 flex min-h-[240px] flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-paper-line bg-white text-center">
          <p className="text-ink-soft">{q ? "No projects match your search." : "No projects yet."}</p>
          <Link href="/projects/new" className="btn-ghost">Add the first project</Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const tags = displayTags(project.tags);
            return (
              <Link key={project.id} href={`/projects/${project.id}`} className="card group flex flex-col overflow-hidden">
                <CoverImage image={coverFor(project)} className="aspect-[16/10]" />
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex flex-wrap gap-1.5">
                    {tags.slice(0, 3).map((t) => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>
                  <h2 className="line-clamp-2 text-lg font-semibold leading-snug group-hover:text-copper">{project.title}</h2>
                  {project.summary && <p className="line-clamp-3 text-sm leading-relaxed text-ink-soft">{project.summary}</p>}
                  <span className="mt-auto pt-2 text-sm font-semibold text-copper">Read case study →</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      <Pagination currentPage={page} totalPages={totalPages} basePath="/projects" searchParams={{ q: q || undefined }} />
    </div>
  );
}

