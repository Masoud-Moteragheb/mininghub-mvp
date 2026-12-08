// components/CommunityCard.tsx
import Link from "next/link";
import { ThumbsUp, MessageSquare } from "lucide-react";
import type { CommunityItem } from "@/app/community/page";
import CoverImage from "@/components/CoverImage";
import { coverFor } from "@/lib/images";

type Props = {
  item: CommunityItem;
  onLike?: () => void;
};

const TAG_STYLES: Record<CommunityItem["tag"], { className: string; label: string }> = {
  "Q&A": { className: "bg-water-tint text-water-dark", label: "Q&A" },
  "Case Study": { className: "bg-copper-tint text-copper-dark", label: "Case study" },
  News: { className: "bg-amber-100 text-amber-900", label: "News" },
  Job: { className: "bg-violet-100 text-violet-900", label: "Job" },
};

export default function CommunityCard({ item, onLike }: Props) {
  const tagStyle = TAG_STYLES[item.tag] ?? TAG_STYLES["Q&A"];

  let formattedDate = "";
  try {
    formattedDate = new Date(item.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  } catch {
    formattedDate = item.createdAt;
  }

  const meta = [item.country, item.commodity, item.mineType].filter(Boolean) as string[];

  return (
    <article className="card flex flex-col overflow-hidden">
      <Link href={`/community/${item.id}`} className="relative block" tabIndex={-1} aria-hidden="true">
        <CoverImage image={coverFor({ id: item.id, title: item.title })} className="aspect-[2/1]" />
        <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${tagStyle.className}`}>{tagStyle.label}</span>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        {meta.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {meta.map((m) => (
              <span key={m} className="chip">{m}</span>
            ))}
          </div>
        )}

        <Link href={`/community/${item.id}`}>
          <h2 className="line-clamp-2 text-lg font-semibold leading-snug hover:text-copper">{item.title}</h2>
        </Link>

        <p className="line-clamp-3 text-sm leading-relaxed text-ink-soft">{item.excerpt}</p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-paper-line pt-4 text-sm text-ink-muted">
          <span>{formattedDate}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onLike}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-paper-line px-3 hover:border-ink hover:text-ink"
              aria-label={`Like (${item.likes ?? 0})`}
            >
              <ThumbsUp className="h-4 w-4" aria-hidden="true" /> {item.likes ?? 0}
            </button>
            <Link href={`/community/${item.id}`} className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-3 text-white hover:bg-black">
              <MessageSquare className="h-4 w-4" aria-hidden="true" /> {item.replies}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
