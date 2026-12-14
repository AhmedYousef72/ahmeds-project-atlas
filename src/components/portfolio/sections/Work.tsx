import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { useProjects } from "@/hooks/useProjects";
import { useLocale } from "@/lib/i18n";
import { ProjectCover } from "../ProjectCover";
import { Contribution, StatusBadge } from "../StatusBadge";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";
const pad = (n: number) => String(n).padStart(2, "0");
function ProjectRow({ project, index }: { project: Project; index: number }) {
  const { t } = useLocale();
  return <Reveal><article className="group grid gap-6 border-t border-border py-10 md:grid-cols-12 md:gap-10">
    <Link to="/projects/$slug" params={{ slug: project.slug }} className={`block border border-border md:col-span-7 ${index % 2 ? "md:order-last" : ""}`} tabIndex={-1} aria-hidden><ProjectCover src={project.coverImage} name={project.name} className="aspect-[16/10]" /></Link>
    <div className="flex flex-col gap-4 md:col-span-5">
      <div className="flex flex-wrap items-center gap-3"><span className="section-marker">{pad(index + 1)}</span>{project.date && <span className="mono-label">{project.date}</span>}{project.status && <StatusBadge status={project.status} />}</div>
      <h3 className="font-display text-2xl font-bold sm:text-3xl">{project.name}</h3>
      <p className="leading-7 text-muted-foreground">{project.tagline}</p>
      {project.contribution && <Contribution items={project.contribution} />}
      <div className="flex flex-wrap gap-2">{project.techStack.slice(0, 5).map(x => <span key={x} className="tech-chip">{x}</span>)}</div>
      <Link to="/projects/$slug" params={{ slug: project.slug }} className="mt-2 inline-flex items-center gap-2 self-start border-b border-foreground pb-0.5 text-sm font-semibold">{t.viewCaseStudy}<ArrowRight className="size-4 rtl:-scale-x-100" /></Link>
    </div>
  </article></Reveal>;
}
export function Work({ number }: { number: string }) {
  const projects = useProjects(); const { t } = useLocale();
  return <section id="work" className="section-shell"><div className="mx-auto max-w-7xl px-5 sm:px-8"><SectionHeading number={number} title={t.workTitle} />{projects.map((p, i) => <ProjectRow key={p.id} project={p} index={i} />)}</div></section>;
}
