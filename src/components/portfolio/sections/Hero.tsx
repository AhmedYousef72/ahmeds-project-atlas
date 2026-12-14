import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProfile } from "@/hooks/useProfile";
import { useLocale } from "@/lib/i18n";
import { SocialIcon } from "../SocialIcon";
import { Reveal } from "../Reveal";
export function Hero() {
  const { personalInfo, profileCopy, socials } = useProfile(); const { lang, t } = useLocale(); const c = profileCopy[lang];
  return <section id="top" className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.3fr_.7fr] lg:pt-24">
    <Reveal>
      <span className="status-pill"><span className="size-2 rounded-full bg-signal" />{t.availability}</span>
      <p className="mt-8 mono-label">{personalInfo.displayName} / {c.location}</p>
      <h1 className="mt-4 max-w-3xl font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">{c.headline}</h1>
      <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">{c.intro}</p>
      <div className="mt-8 flex flex-wrap gap-3"><Button asChild variant="hero" size="lg"><a href="#work">{t.seeWork}<ArrowRight className="rtl:-scale-x-100" /></a></Button><Button asChild variant="outline" size="lg"><a href="#contact"><Mail />{t.contactMe}</a></Button></div>
      <div className="mt-6 flex gap-1">{socials.map(s => <Button asChild key={s.platform} variant="ghost" size="icon"><a href={s.url} target={s.platform === "Email" ? undefined : "_blank"} rel="noreferrer" aria-label={s.platform}><SocialIcon social={s} /></a></Button>)}</div>
    </Reveal>
    <Reveal delay={0.1} className="mx-auto w-full max-w-sm"><div className="border border-border p-2"><img src={personalInfo.profileImage} alt={personalInfo.name} className="aspect-[4/5] w-full object-cover object-[50%_30%]" /></div></Reveal>
  </section>;
}
