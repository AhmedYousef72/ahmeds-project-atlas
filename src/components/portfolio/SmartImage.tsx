import { ImageIcon } from "lucide-react";
import { useState } from "react";
import { uiCopy } from "@/data/portfolio";
import { cn } from "@/lib/utils";
export function SmartImage({ src, alt, className, imageClassName }: { src:string; alt:string; className?:string; imageClassName?:string }) {
  const [failed,setFailed]=useState(false);
  if (failed) return <div role="img" aria-label={`${alt} placeholder`} className={cn("relative flex min-h-48 items-center justify-center overflow-hidden bg-placeholder",className)}><div className="absolute inset-0 placeholder-grid"/><div className="relative flex flex-col items-center gap-3 text-muted-foreground"><ImageIcon className="size-8"/><span className="font-mono text-[10px] tracking-[0.16em]">{uiCopy.imagePlaceholder}</span></div></div>;
  return <div className={cn("overflow-hidden",className)}><img src={src} alt={alt} className={cn("h-full w-full object-cover",imageClassName)} onError={()=>setFailed(true)} /></div>;
}
