import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ExternalLink, Github, Play } from "lucide-react";
import type { Project, Screenshot } from "@/data/portfolio";
import { projects } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useLocale } from "@/lib/i18n";
import { ProjectCover } from "./ProjectCover";
import { Contribution, StatusBadge } from "./StatusBadge";
import { Reveal, PageTransition } from "./Reveal";

function youtubeEmbed(url: string) { const m = url.match(/(?:youtu\.be\/|v=)([^&]+)/); return m?.[1] ? `https://www.youtube-nocookie.com/embed/${m[1]}` : ""; }
function Section({ id, number, title, children }: { id: string; number: string; title: string; children: ReactNode }) {
  return <Reveal><section id={id} className="grid scroll-mt-32 gap-4 border-t border-border py-12 sm:grid-cols-[5rem_1fr]"><span className="section-marker">{number}</span><div className="min-w-0"><h2 className="font-display text-2xl font-bold sm:text-3xl">{title}</h2><div className="mt-5 leading-8 text-muted-foreground">{children}</div></div></section></Reveal>;
}
export function ProjectDetailPage({ project }: { project: Project }) {
  const { t } = useLocale();
  const i = projects.findIndex(p => p.id === project.id);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const [open, setOpen] = useState<Screenshot | null>(null);
  const groups = [...project.screenshots.reduce((m, s) => m.set(s.group ?? t.screenshots, [...(m.get(s.group ?? t.screenshots) ?? []), s]), new Map<string, Screenshot[]>())];
  const techGroups = project.techGroups ?? (project.techStack.length ? [{ group: t.stack, items: project.techStack }] : []);
  const blocks: { id: string; title: string; body: ReactNode }[] = [
    { id: "overview", title: t.overview, body: <p>{project.longDescription}</p> },
    ...(project.problem ? [{ id: "problem", title: t.problem, body: <p>{project.problem}</p> }] : []),
    ...(project.solution ? [{ id: "solution", title: t.solution, body: <p>{project.solution}</p> }] : []),
    ...(project.contribution?.length || project.role ? [{ id: "role", title: t.myRole, body: <>{project.role && <p>{project.role}</p>}{project.contribution && <Contribution items={project.contribution} />}</> }] : []),
    ...(project.features.length ? [{ id: "features", title: t.keyFeatures, body: <ul className="grid gap-2 sm:grid-cols-2">{project.features.map(f => <li key={f} className="border border-border p-4 text-foreground">{f}</li>)}</ul> }] : []),
    ...(techGroups.length ? [{ id: "tech", title: t.technologies, body: <div className="grid gap-4 sm:grid-cols-2">{techGroups.map(g => <div key={g.group}><h3 className="mono-label">{g.group}</h3><div className="mt-2 flex flex-wrap gap-2">{g.items.map(x => <span key={x} className="tech-chip">{x}</span>)}</div></div>)}</div> }] : []),
    ...(groups.length ? [{ id: "gallery", title: t.screenshots, body: <div className="space-y-10">{groups.map(([g, shots]) => <div key={g}><div className="flex justify-between border-b border-border pb-2"><h3 className="font-semibold text-foreground">{g}</h3><span className="mono-label">{shots.length} {t.images}</span></div><div className="mt-4 grid gap-4 sm:grid-cols-2">{shots.map(s => <figure key={s.imageUrl} className="border border-border"><button type="button" onClick={() => setOpen(s)} className="block w-full cursor-zoom-in" aria-label={s.label}><img src={s.imageUrl} alt={s.label} loading="lazy" className="aspect-[4/3] w-full bg-muted object-contain" /></button><figcaption className="border-t border-border px-3 py-2 mono-label">{s.label}</figcaption></figure>)}</div></div>)}</div> }] : []),
    ...(project.videoUrl ? [{ id: "video", title: t.video, body: <div className="aspect-video border border-border">{youtubeEmbed(project.videoUrl) ? <iframe className="h-full w-full" src={youtubeEmbed(project.videoUrl)} title={`${project.name} video`} allowFullScreen /> : <a href={project.videoUrl} target="_blank" rel="noreferrer" className="flex h-full items-center justify-center gap-2"><Play />{t.videoDemo}</a>}</div> }] : []),
  ];
  return <PageTransition><div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8">
    <Button asChild variant="ghost"><a href="/#work"><ArrowLeft className="rtl:-scale-x-100" />{t.backWork}</a></Button>
    <header className="py-10">{project.status && <StatusBadge status={project.status} />}<h1 className="mt-4 font-display text-4xl font-bold sm:text-6xl">{project.name}</h1><p className="mt-4 max-w-3xl text-lg text-muted-foreground">{project.tagline}</p>
      <div className="mt-6 flex flex-wrap gap-3">{project.links?.length ? project.links.map((l, i) => <Button key={l.url} asChild variant={i === 0 ? "hero" : "outline"}><a href={l.url} target="_blank" rel="noreferrer"><Github />{l.label}</a></Button>) : project.githubUrl && <Button asChild variant="hero"><a href={project.githubUrl} target="_blank" rel="noreferrer"><Github />{t.sourceCode}</a></Button>}{project.liveUrl && <Button asChild variant="outline"><a href={project.liveUrl} target="_blank" rel="noreferrer">{t.liveDemo}<ExternalLink /></a></Button>}</div></header>
    <ProjectCover src={project.coverImage} name={project.name} className="aspect-[16/9] border border-border" />
    <nav aria-label={t.projectSections} className="sticky top-16 z-30 mt-8 flex gap-1 overflow-x-auto border-y border-border bg-background/95 py-2">{blocks.map(b => <a key={b.id} href={`#${b.id}`} className="shrink-0 px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground">{b.title}</a>)}</nav>
    <div className="mt-6">{blocks.map((b, n) => <Section key={b.id} id={b.id} number={String(n + 1).padStart(2, "0")} title={b.title}>{b.body}</Section>)}</div>
    <nav className="mt-16 grid gap-4 border-t border-border pt-8 sm:grid-cols-2" aria-label="Projects">{prev && <Link to="/projects/$slug" params={{ slug: prev.slug }} className="border border-border p-5 hover:bg-muted"><span className="mono-label flex items-center gap-2"><ArrowLeft className="size-4 rtl:-scale-x-100" />{t.previous}</span><strong className="mt-2 block">{prev.name}</strong></Link>}{next && <Link to="/projects/$slug" params={{ slug: next.slug }} className="border border-border p-5 text-end hover:bg-muted"><span className="mono-label flex items-center justify-end gap-2">{t.next}<ArrowRight className="size-4 rtl:-scale-x-100" /></span><strong className="mt-2 block">{next.name}</strong></Link>}</nav>
  </div>
  <Dialog open={!!open} onOpenChange={v => !v && setOpen(null)}><DialogContent className="max-w-3xl p-2"><DialogTitle className="sr-only">{open?.label}</DialogTitle>{open && <img src={open.imageUrl} alt={open.label} className="max-h-[85vh] w-full object-contain" />}</DialogContent></Dialog>
  </PageTransition>;
}
