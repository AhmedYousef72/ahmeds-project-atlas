export function SectionHeading({ eyebrow, title }: { eyebrow:string; title:string }) {
  return <div className="mb-10 md:mb-14"><p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-primary">{eyebrow}</p><h2 className="text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">{title}</h2><span className="mt-5 block h-0.5 w-16 bg-brand-gradient" /></div>;
}
