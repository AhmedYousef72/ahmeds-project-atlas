import { useState } from "react";
import { cn } from "@/lib/utils";
export function SmartImage({ src, alt, className, imageClassName }: { src: string; alt: string; className?: string; imageClassName?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) return <div role="img" aria-label={alt} className={cn("bg-muted", className)} />;
  return <div className={cn("overflow-hidden", className)}><img src={src} alt={alt} loading="lazy" className={cn("h-full w-full object-cover", imageClassName)} onError={() => setFailed(true)} /></div>;
}
