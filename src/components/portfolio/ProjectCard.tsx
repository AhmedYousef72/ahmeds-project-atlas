import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Github } from "lucide-react";
import { motion } from "motion/react";
import type { Project } from "@/data/portfolio";
import { uiCopy } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { SmartImage } from "./SmartImage";
export function ProjectCard({ project, index }: {project:Project;index:number}) { const shown=project.techStack.slice(0,4); const extra=project.techStack.length-shown.length; return <motion.article layout initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:index*.05}} className="project-card group">
  <div className="relative aspect-[16/10] overflow-hidden"><SmartImage src={project.coverImage} alt={`${project.name} cover`} className="h-full" imageClassName="transition-transform duration-500 group-hover:scale-105"/><span className="absolute left-4 top-4 rounded-md border border-primary/25 bg-background/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-primary backdrop-blur-md">{project.category}</span></div>
  <div className="flex flex-1 flex-col p-5 sm:p-6"><h3 className="text-xl font-bold text-foreground">{project.name}</h3><p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">{project.tagline}</p><div className="mt-5 flex flex-wrap gap-2">{shown.map(t=><span className="tech-chip" key={t}>{t}</span>)}{extra>0&&<span className="tech-chip">+{extra} {uiCopy.more}</span>}</div><div className="mt-auto flex gap-2 pt-6"><Button asChild variant="hero" size="sm" className="flex-1"><Link to="/projects/$slug" params={{slug:project.slug}}>{uiCopy.details}<ArrowUpRight/></Link></Button><Button asChild variant="outline" size="icon"><a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`${project.name} ${uiCopy.github}`}><Github/></a></Button></div></div>
</motion.article> }
