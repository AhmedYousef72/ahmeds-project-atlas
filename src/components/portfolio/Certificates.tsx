import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Award, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { certificateFilters, certificates, uiCopy, type Certificate } from "@/data/portfolio";
import { SmartImage } from "./SmartImage";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const sorted = [...certificates].sort((a, b) => b.sortDate.localeCompare(a.sortDate));

export function CertificateCard({ certificate }: { certificate: Certificate }) {
  return (
    <motion.article layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} className="project-card group flex flex-col">
      <a href={certificate.fileUrl} target="_blank" rel="noreferrer" className="block overflow-hidden border-b border-border bg-surface-deep">
        <SmartImage src={certificate.previewImage} alt={`${certificate.title} certificate`} className="aspect-[16/11]" imageClassName="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]" />
      </a>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="tech-chip"><Award className="size-3.5" />{certificate.provider}</span>
          <span className="font-mono text-xs text-muted-foreground">{certificate.date}</span>
        </div>
        <h3 className="mt-4 text-lg font-bold leading-snug text-foreground">{certificate.title}</h3>
        <p className="mt-1 text-sm text-primary">{certificate.issuer}</p>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{certificate.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">{certificate.skills.map((s) => <span key={s} className="tech-chip">{s}</span>)}</div>
        <div className="mt-auto pt-5">
          <Button asChild variant="outline" size="sm"><a href={certificate.fileUrl} target="_blank" rel="noreferrer">{uiCopy.viewCertificate}<ExternalLink /></a></Button>
        </div>
      </div>
    </motion.article>
  );
}

export function CertificatesPreview() {
  return (
    <section id="certificates" className="section-shell">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow={uiCopy.certificatesEyebrow} title={uiCopy.certificatesTitle} />
            <Button asChild variant="outline" className="mb-10 md:mb-14"><Link to="/certificates">{uiCopy.viewAllCertificates}<ArrowRight /></Link></Button>
          </div>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {sorted.slice(0, 3).map((c) => <CertificateCard key={c.id} certificate={c} />)}
        </div>
      </div>
    </section>
  );
}

export function CertificatesPage() {
  const [filter, setFilter] = useState<(typeof certificateFilters)[number]>("All");
  const visible = useMemo(() => (filter === "All" ? sorted : sorted.filter((c) => c.provider === filter)), [filter]);
  return (
    <motion.main className="pb-20 pt-28" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Button asChild variant="ghost"><Link to="/"><ArrowLeft />{uiCopy.backHome}</Link></Button>
        <header className="pb-10 pt-10">
          <p className="font-mono text-xs uppercase tracking-[.18em] text-primary">{uiCopy.certificatesEyebrow}</p>
          <h1 className="mt-4 text-4xl font-extrabold text-foreground sm:text-6xl">{uiCopy.certificatesTitle}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">{uiCopy.certificatesIntro}</p>
          <div className="mt-8 flex flex-wrap gap-2" role="tablist">
            {certificateFilters.map((f) => (
              <Button key={f} size="sm" variant={filter === f ? "hero" : "outline"} onClick={() => setFilter(f)} role="tab" aria-selected={filter === f}>{f}</Button>
            ))}
          </div>
        </header>
        <motion.div layout className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">{visible.map((c) => <CertificateCard key={c.id} certificate={c} />)}</AnimatePresence>
        </motion.div>
      </div>
    </motion.main>
  );
}
