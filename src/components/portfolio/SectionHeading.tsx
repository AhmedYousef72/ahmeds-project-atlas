export function SectionHeading({ number, title }: { number: string; title: string }) {
  return <div className="mb-10 flex items-baseline gap-4 border-t border-border pt-6 md:mb-14"><span className="section-marker">{number}</span><h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">{title}</h2></div>;
}
