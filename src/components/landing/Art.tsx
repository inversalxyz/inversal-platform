import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

const EXTENSIONS = ["webp", "jpg", "jpeg", "png"];

/**
 * Looks for public/images/art/<name>.(webp|jpg|jpeg|png). Dropping a file in
 * that folder is all it takes to switch a section from its CSS fallback to
 * the image; the lookup runs at build time.
 */
export function findArt(name: string): string | null {
  for (const ext of EXTENSIONS) {
    const rel = `/images/art/${name}.${ext}`;
    if (fs.existsSync(path.join(process.cwd(), "public", rel))) return rel;
  }
  return null;
}

export function Art({
  name,
  className = "",
  imgClassName = "",
  sizes = "100vw",
  priority,
}: {
  name: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const src = findArt(name);
  if (!src) return null;
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      <Image src={src} alt="" fill sizes={sizes} priority={priority} className={`object-cover ${imgClassName}`} />
    </div>
  );
}
