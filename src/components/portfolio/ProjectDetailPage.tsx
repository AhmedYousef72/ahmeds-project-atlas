import { useMemo, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ExternalLink, Github, Play } from "lucide-react";
import { motion } from "motion/react";
import type { Project, Screenshot } from "@/data/portfolio";
import { projects, uiCopy } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { SmartImage } from "./SmartImage";
import { Reveal } from "./Reveal";

function youtubeEmbed(url: string) {
  const match = url.match(/(?:youtu\.be\/|v=)([^&]+)/);
  return match?.[1] ? `https://www.youtube-nocookie.com/embed/${match[1]}` : "";
}

function StorySection({ id, number, title, children }: { id: string; number: string; title: string; children: ReactNode }) {
  return (
    <Reveal>
      <section id={id} className="detail-section scroll-mt-40">
        <div className="detail-number">{number}</div>
        <div className="min-w-0">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">{title}</h2>
          <div className="mt-6 text-base leading-8 text-muted-foreground">{children}</div>
        </div>
      </section>
    </Reveal>
  );
}

function groupScreens(screens: Screenshot[]) {
  const map = new Map<string, Screenshot[]>();
  for (const s of screens) {
    const key = s.group ?? uiCopy.screenshots;
    map.set(key, [...(map.get(key) ?? []), s]);
  }
  return [...map.entries()];
}

export function ProjectDetailPage({ project }: { project: Project }) {
  const index = projects.findIndex((p) => p.id === project.id);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const embed = youtubeEmbed(project.videoUrl);
  const groups = useMemo(() => groupScreens(project.screenshots), [project.screenshots]);
  const techGroups = project.techGroups ?? [{ group: uiCopy.techUsed, items: project.techStack }];
  const techCount = new Set(techGroups.flatMap((g) => g.items)).size;
  const [open, setOpen] = useState<Screenshot | null>(null);

  const sections = [
    { id: "overview", label: uiCopy.overview },
    { id: "problem", label: uiCopy.problem },
    { id: "solution", label: uiCopy.solution },
    { id: "features", label: uiCopy.keyFeatures },
    ...(project.screenshots.length ? [{ id: "gallery", label: uiCopy.screenshots }] : []),
    ...(project.videoUrl ? [{ id: "video", label: uiCopy.video }] : []),
  ];
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <motion.main className="pb-20 pt-28" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Button asChild variant="ghost"><a href="/#projects"><ArrowLeft />{uiCopy.backProjects}</a></Button>

        <header className="pb-10 pt-10">
          <div className="flex flex-wrap gap-2">
            <span className="tech-chip">{project.category}</span>
            {project.techStack.slice(0, 3).map((t) => <span className="tech-chip" key={t}>{t}</span>)}
          </div>
          <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-tight text-foreground sm:text-6xl">{project.name}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">{project.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="hero"><a href={project.githubUrl} target="_blank" rel="noreferrer"><Github />{uiCopy.sourceCode}</a></Button>
            {project.liveUrl && <Button asChild variant="outline"><a href={project.liveUrl} target="_blank" rel="noreferrer">{uiCopy.liveDemo}<ExternalLink /></a></Button>}
            {project.videoUrl && <Button asChild variant="outline"><a href="#video">{uiCopy.videoDemo}<Play /></a></Button>}
          </div>
        </header>

        <SmartImage src={project.coverImage} alt={`${project.name} cover`} className="aspect-[16/9] rounded-lg border border-border shadow-elevated sm:aspect-[16/8]" />

        <nav aria-label="Project sections" className="glass-nav sticky top-24 z-30 mt-10 flex gap-1 overflow-x-auto px-2 py-2">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="shrink-0 rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">{s.label}</a>
          ))}
        </nav>

        <div className="mx-auto mt-12 max-w-4xl">
          <StorySection id="overview" number={num()} title={uiCopy.overview}>
            <p>{project.longDescription}</p>
            {project.role && (
              <div className="mt-6 rounded-lg border border-border bg-card p-5">
                <h3 className="font-mono text-xs uppercase tracking-[.16em] text-primary">{uiCopy.myRole}</h3>
                <p className="mt-2 text-foreground/90">{project.role}</p>
              </div>
            )}
          </StorySection>
          <StorySection id="problem" number={num()} title={uiCopy.problem}><p>{project.problem}</p></StorySection>
          <StorySection id="solution" number={num()} title={uiCopy.solution}>
            <p>{project.solution}</p>
            <div className="mt-8 flex items-baseline gap-3">
              <h3 className="text-sm font-semibold text-foreground">{uiCopy.techUsed}</h3>
              <span className="font-mono text-xs text-primary">{techCount}</span>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {techGroups.map((g) => (
                <div key={g.group} className="rounded-lg border border-border bg-card p-4">
                  <h4 className="font-mono text-[11px] uppercase tracking-[.14em] text-muted-foreground">{g.group}</h4>
                  <div className="mt-3 flex flex-wrap gap-2">{g.items.map((t) => <span className="tech-chip" key={t}>{t}</span>)}</div>
                </div>
              ))}
            </div>
          </StorySection>
          <StorySection id="features" number={num()} title={uiCopy.keyFeatures}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.features.map((f) => <li className="feature-item" key={f}><span className="feature-check">✓</span><span>{f}</span></li>)}
            </ul>
          </StorySection>
        </div>

        {groups.length > 0 && (
          <section id="gallery" className="mt-20 scroll-mt-40">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[.18em] text-primary">{num()}</p>
              <h2 className="mt-3 text-3xl font-bold text-foreground">{uiCopy.gallery}</h2>
            </Reveal>
            <div className="mt-10 space-y-12">
              {groups.map(([group, shots]) => (
                <Reveal key={group}>
                  <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
                    <h3 className="text-xl font-semibold text-foreground">{group}</h3>
                    <span className="font-mono text-xs text-muted-foreground">{shots.length} {uiCopy.images}</span>
                  </div>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {shots.map((s) => (
                      <figure className="screenshot-card" key={s.imageUrl}>
                        <button type="button" onClick={() => setOpen(s)} className="block w-full cursor-zoom-in" aria-label={`${uiCopy.screenshots}: ${s.label}`}>
                          <SmartImage src={s.imageUrl} alt={`${project.name} ${s.label}`} className="aspect-[4/5]" imageClassName="transition-transform duration-500 hover:scale-[1.03]" />
                        </button>
                        <figcaption>{s.label}</figcaption>
                      </figure>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {project.videoUrl && (
          <Reveal>
            <section id="video" className="mt-20 scroll-mt-40">
              <p className="font-mono text-xs uppercase tracking-[.18em] text-primary">{num()}</p>
              <h2 className="mt-3 text-3xl font-bold text-foreground">{uiCopy.video}</h2>
              <div className="mt-8 aspect-video overflow-hidden rounded-lg border border-border bg-card">
                {embed ? (
                  <iframe className="h-full w-full" src={embed} title={`${project.name} video demo`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                ) : (
                  <a href={project.videoUrl} target="_blank" rel="noreferrer" className="flex h-full items-center justify-center gap-2 text-primary"><Play />{uiCopy.videoDemo}</a>
                )}
              </div>
            </section>
          </Reveal>
        )}

        <nav className="mt-24 grid gap-4 border-t border-border pt-8 sm:grid-cols-2" aria-label="Project navigation">
          {prev && <Link to="/projects/$slug" params={{ slug: prev.slug }} className="project-nav-link"><span><ArrowLeft />{uiCopy.previous}</span><strong>{prev.name}</strong></Link>}
          {next && <Link to="/projects/$slug" params={{ slug: next.slug }} className="project-nav-link items-end text-right"><span>{uiCopy.next}<ArrowRight /></span><strong>{next.name}</strong></Link>}
        </nav>
      </div>

      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-w-3xl border-border bg-card p-2">
          <DialogTitle className="sr-only">{open?.label}</DialogTitle>
          {open && <img src={open.imageUrl} alt={`${project.name} ${open.label}`} className="max-h-[85vh] w-full rounded-md object-contain" />}
        </DialogContent>
      </Dialog>
    </motion.main>
  );
}
