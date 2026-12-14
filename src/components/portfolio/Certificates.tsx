import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { certificateFilters, certificates, type Certificate } from "@/data/portfolio";
import { useLocale } from "@/lib/i18n";
import { SmartImage } from "./SmartImage";
import { Reveal, PageTransition } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
const sorted = [...certificates].sort((a, b) => b.sortDate.localeCompare(a.sortDate));
export function CertificateCard({ certificate }: { certificate: Certificate }) {
  const { t } = useLocale();
  return <article className="flex flex-col border border-border bg-background">
    <a href={certificate.fileUrl} target="_blank" rel="noreferrer" className="block border-b border-border bg-muted"><SmartImage src={certificate.previewImage} alt={certificate.title} className="aspect-[16/11]" imageClassName="object-contain p-3" /></a>
    <div className="flex flex-1 flex-col p-5"><div className="flex justify-between gap-3"><span className="mono-label">{certificate.provider}</span><span className="mono-label">{certificate.date}</span></div>
      <h3 className="mt-3 font-display text-lg font-bold">{certificate.title}</h3><p className="text-sm text-muted-foreground">{certificate.issuer}</p>
      <div className="mt-auto pt-5"><Button asChild variant="outline" size="sm"><a href={certificate.fileUrl} target="_blank" rel="noreferrer">{t.viewCertificate}<ExternalLink /></a></Button></div></div>
  </article>;
}
export function CertificatesPreview({ number }: { number: string }) {
  const { t } = useLocale();
  return <section id="certificates" className="section-shell"><div className="mx-auto max-w-7xl px-5 sm:px-8"><SectionHeading number={number} title={t.certificatesTitle} />
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{sorted.slice(0, 3).map(c => <Reveal key={c.id}><CertificateCard certificate={c} /></Reveal>)}</div>
    <Button asChild variant="outline" className="mt-8"><Link to="/certificates">{t.viewAllCertificates}<ArrowRight className="rtl:-scale-x-100" /></Link></Button>
  </div></section>;
}
export function CertificatesPage() {
  const { t } = useLocale(); const [filter, setFilter] = useState<(typeof certificateFilters)[number]>("All");
  const visible = useMemo(() => (filter === "All" ? sorted : sorted.filter(c => c.provider === filter)), [filter]);
  return <PageTransition><div className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8">
    <Button asChild variant="ghost"><Link to="/"><ArrowLeft className="rtl:-scale-x-100" />{t.backHome}</Link></Button>
    <h1 className="mt-8 font-display text-4xl font-bold sm:text-6xl">{t.certificatesTitle}</h1><p className="mt-4 max-w-2xl text-lg text-muted-foreground">{t.certificatesIntro}</p>
    <div className="mt-8 flex flex-wrap gap-2" role="tablist">{certificateFilters.map(f => <Button key={f} size="sm" variant={filter === f ? "hero" : "outline"} onClick={() => setFilter(f)} role="tab" aria-selected={filter === f}>{f === "All" ? t.all : f}</Button>)}</div>
    <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{visible.map(c => <CertificateCard key={c.id} certificate={c} />)}</div>
  </div></PageTransition>;
}
