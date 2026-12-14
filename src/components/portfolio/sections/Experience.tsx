import { useProfile } from "@/hooks/useProfile";
import { useLocale } from "@/lib/i18n";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";
export function Experience({ number }: { number: string }) {
  const { experience } = useProfile(); const { t } = useLocale();
  return <section id="experience" className="section-shell"><div className="mx-auto max-w-7xl px-5 sm:px-8"><SectionHeading number={number} title={t.experienceTitle} />
    <ol className="border-t border-border">{experience.map(e => <Reveal key={e.title}><li className="grid gap-2 border-b border-border py-6 md:grid-cols-[12rem_1fr]"><span className="mono-label">{t.type[e.type]}</span><div><h3 className="font-display text-xl font-bold">{e.title}</h3><p className="text-sm text-muted-foreground">{e.company}</p><p className="mt-2 max-w-2xl leading-7 text-muted-foreground">{e.description}</p></div></li></Reveal>)}</ol>
  </div></section>;
}
