// app/credits/page.tsx
import PageHeader from "@/components/PageHeader";
import CoverImage from "@/components/CoverImage";
import { ALL_IMAGES } from "@/lib/images";

export const metadata = { title: "Image credits" };

export default function CreditsPage() {
  return (
    <div className="container-page py-12">
      <PageHeader
        eyebrow="Credits"
        title="Image credits"
        text="Every photo on MiningHub is a freely licensed file from Wikimedia Commons. Thank you to the photographers."
      />
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {ALL_IMAGES.map((img) => (
          <li key={img.src} className="overflow-hidden rounded-2xl border border-paper-line bg-white">
            <CoverImage image={img} className="aspect-[16/10]" />
            <div className="space-y-1 p-4 text-sm">
              <p className="font-semibold">{img.alt}</p>
              <p className="text-ink-muted">
                {img.author} · {img.license}
              </p>
              <a href={img.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-copper hover:underline">
                View on Wikimedia Commons
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
