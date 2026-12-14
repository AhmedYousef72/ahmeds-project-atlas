import { ArrowUp } from "lucide-react";
import { navItems, socials } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/lib/i18n";
import { SocialIcon } from "./SocialIcon";
export function Footer() {
  const { t } = useLocale();
  return <footer className="border-t border-border"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-10 sm:px-8 md:flex-row">
    <p className="text-sm text-muted-foreground">{t.footerCopyright}</p>
    <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2" aria-label="Footer">{navItems.map(i => <a key={i.key} href={`/${i.href}`} className="text-xs text-muted-foreground hover:text-foreground">{t.nav[i.key]}</a>)}</nav>
    <div className="flex items-center gap-1">{socials.map(s => <Button asChild key={s.platform} variant="ghost" size="icon"><a href={s.url} target={s.platform === "Email" ? undefined : "_blank"} rel="noreferrer" aria-label={s.platform}><SocialIcon social={s} /></a></Button>)}<Button asChild variant="outline" size="icon"><a href="#top" aria-label={t.backTop}><ArrowUp /></a></Button></div>
  </div><p className="pb-8 text-center mono-label">{t.footerBuilt}</p></footer>;
}
