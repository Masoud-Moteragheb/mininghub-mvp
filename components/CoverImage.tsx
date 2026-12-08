import type { CoverImage as Cover } from "@/lib/images";

type Props = {
  image: Cover;
  className?: string;
  priority?: boolean;
  showCredit?: boolean;
};

// Plain <img>: the pictures come from Wikimedia Commons, already resized there.
export default function CoverImage({ image, className = "", priority = false, showCredit = false }: Props) {
  return (
    <figure className={`relative overflow-hidden bg-paper-tint ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.src}
        alt={image.alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover"
      />
      {showCredit && (
        <figcaption className="absolute bottom-2 right-2 max-w-[90%] truncate rounded-md bg-black/55 px-2 py-1 text-[11px] text-white/90">
          Photo:{" "}
          <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
            {image.author}
          </a>{" "}
          · {image.license}
        </figcaption>
      )}
    </figure>
  );
}
