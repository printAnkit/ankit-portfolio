import Image from "next/image";

/** A real screenshot inside a plain browser frame with its address. */
export default function BrowserFrame({
  src,
  alt,
  host,
  preload = false,
  sizes = "(min-width: 1024px) 640px, 100vw",
  className = "",
}: {
  src: string;
  alt: string;
  host: string;
  preload?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[10px] border border-ink/15 bg-white shadow-[0_24px_60px_-30px_rgb(23_22_15/0.45)] ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-ink/10 bg-paper-deep px-3.5 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
        </span>
        <span className="truncate rounded-[5px] bg-paper px-2.5 py-0.5 font-mono text-[11px] text-muted">{host}</span>
      </div>
      <div className="overflow-hidden">
        <Image
          src={src}
          alt={alt}
          width={1440}
          height={900}
          sizes={sizes}
          preload={preload}
          fetchPriority={preload ? "high" : undefined}
          className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>
    </div>
  );
}
