import { useState } from "react";
import { cn } from "@/lib/utils";
/** Real image when available, otherwise a monochrome typographic cover. */
export function ProjectCover({ src, name, number, className }: { src: string; name: string; number?: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <div className={cn("typo-cover", className)} role="img" aria-label={name}>{number && <span className="section-marker">{number}</span>}<span className="font-display text-3xl font-bold leading-tight sm:text-5xl">{name}</span></div>;
  return <div className={cn("overflow-hidden bg-muted", className)}><img src={src} alt={name} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" /></div>;
}
