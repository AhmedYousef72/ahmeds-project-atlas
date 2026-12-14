import { certificates, projects } from "@/data/portfolio";
import { useProfile } from "@/hooks/useProfile";
import { useSkills } from "@/hooks/useSkills";
import { useLocale } from "@/lib/i18n";
import { TechIcon } from "../TechIcon";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";
export function About({ number }: { number: string }) {
  const { profileCopy, languages } = useProfile(); const { lang, t } = useLocale();
  const stats = [{ label: t.statProjects, value: projects.length }, { label: t.statCertificates, value: certificates.length }];
  return <section id="about" className="section-shell"><div className="mx-auto max-w-7xl px-5 sm:px-8"><SectionHeading number={number} title={t.aboutTitle} />
    <div className="grid gap-12 lg:grid-cols-[1.2fr_.8fr]"><Reveal><p className="text-lg leading-8 text-muted-foreground">{profileCopy[lang].longBio}</p>
      <dl className="mt-8 grid grid-cols-2 gap-px border border-border bg-border">{stats.map(s => <div key={s.label} className="bg-background p-5"><dt className="mono-label">{s.label}</dt><dd className="mt-2 font-display text-4xl font-bold">{s.value}</dd></div>)}</dl></Reveal>
      <Reveal delay={0.1}><h3 className="mono-label">{t.languagesTitle}</h3><ul className="mt-4 border-t border-border">{languages.map(l => <li key={l.name.en} className="flex justify-between border-b border-border py-3"><span className="font-medium">{l.name[lang]}</span><span className="text-muted-foreground">{l.level[lang]}</span></li>)}</ul></Reveal></div>
  </div></section>;
}
export function Skills({ number }: { number: string }) {
  const skills = useSkills(); const { t } = useLocale();
  return <section id="skills" className="section-shell"><div className="mx-auto max-w-7xl px-5 sm:px-8"><SectionHeading number={number} title={t.skillsTitle} />
    <div className="grid gap-px border border-border bg-border md:grid-cols-2 xl:grid-cols-3">{skills.map(g => <div key={g.category} className="bg-background p-6"><h3 className="mono-label">{g.category}</h3><div className="mt-4 flex flex-wrap gap-2">{g.items.map(i => <span key={i.name} className="tech-chip gap-1.5"><TechIcon name={i.iconName} className="size-3.5" />{i.name}</span>)}</div></div>)}</div>
  </div></section>;
}
