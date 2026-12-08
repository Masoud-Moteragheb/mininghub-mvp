// app/community/page.tsx
import { prisma } from "@/lib/prisma";
import CommunityClient from "@/components/CommunityClient";
import PageHeader from "@/components/PageHeader";
import { tagValue } from "@/lib/tags";

export const revalidate = 0;
export const metadata = { title: "Community" };

export type CommunityItem = {
  id: string;
  title: string;
  excerpt: string;
  tag: "Q&A" | "Case Study" | "News" | "Job";
  mine?: string;
  mineType?: string;
  country?: string;
  commodity?: string;
  author: string;
  role?: string;
  createdAt: string; // ISO
  replies: number;
  likes?: number;
};

// کمک برای تبدیل تگ‌های String[] در Thread به تگ مناسب UI
function normalizeTag(rawTag?: string | null): CommunityItem["tag"] {
  if (!rawTag) return "Q&A";

  const t = rawTag.toLowerCase();
  if (t.includes("case")) return "Case Study";
  if (t.includes("news")) return "News";
  if (t.includes("job")) return "Job";
  return "Q&A";
}

// تبدیل رکورد Thread به CommunityItem
function mapThreadToCommunityItem(thread: any): CommunityItem {
  const body: string = thread.body ?? "";
  const maxLen = 220;

  return {
    id: thread.id,
    title: thread.title,
    excerpt:
      body.length > maxLen ? body.slice(0, maxLen).trimEnd() + "…" : body,

    tag: normalizeTag(thread.tags?.[0]),

    // Extra details are stored as "key:value" tags (e.g. "country:Spain").
    mine: tagValue(thread.tags, "mine"),
    mineType: tagValue(thread.tags, "mineType"),
    country: tagValue(thread.tags, "country"),
    commodity: tagValue(thread.tags, "commodity"),

    // چون Thread فیلد author/role ندارد،
    // یک مقدار پیش‌فرض قابل‌نمایش می‌گذاریم
    author: "Community member",
    role: undefined,

    createdAt: thread.createdAt.toISOString(),
    replies:
      (thread.repliesList?.length as number | undefined) ??
      (thread.replies as number | undefined) ??
      0,
    likes: thread.likes ?? 0,
  };
}

export default async function CommunityPage() {
  // مستقیم از Prisma و جدول Thread می‌خوانیم
  const threads = await prisma.thread.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      repliesList: true, // برای شمارش ریپلای‌ها
    },
    take: 50, // برای MVP کافی است
  });

  const items: CommunityItem[] = threads.map(mapThreadToCommunityItem);

  return (
    <div className="container-page py-12">
      <PageHeader
        eyebrow="Community"
        title="Ask, answer, learn from the field"
        text="Questions, case studies and news from mining and water engineers."
      />
      <div className="mt-10">
        <CommunityClient initialItems={items} />
      </div>
    </div>
  );
}
