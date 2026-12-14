import { Link } from "@tanstack/react-router";
import { Download, Languages, Menu, Moon, Sun } from "lucide-react";
import { navItems, personalInfo } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useLocale } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

export function Navbar() {
  const { lang, setLang, t } = useLocale();
  const { theme, toggle } = useTheme();
  return <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
    <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-5 sm:px-8" aria-label="Primary">
      <Link to="/" className="flex items-center gap-3" aria-label={t.homeLabel}>
        <span className="flex size-8 items-center justify-center border border-foreground font-display text-sm font-bold">{personalInfo.initials}</span>
        <span className="hidden font-display text-sm font-semibold sm:block">{personalInfo.displayName}</span>
      </Link>
      <div className="hidden items-center gap-7 lg:flex">{navItems.map(i => <a key={i.key} href={`/${i.href}`} className="nav-link">{t.nav[i.key]}</a>)}</div>
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="sm" onClick={() => setLang(lang === "en" ? "ar" : "en")} aria-label={t.languageLabel}><Languages /><span>{t.switchLanguage}</span></Button>
        <Button variant="ghost" size="icon" onClick={toggle} aria-label={theme === "dark" ? t.themeToLight : t.themeToDark}>{theme === "dark" ? <Sun /> : <Moon />}</Button>
        <Button asChild variant="hero" size="sm" className="hidden sm:inline-flex"><a href={personalInfo.cvUrl} download={personalInfo.cvFileName}><Download />{t.downloadCv}</a></Button>
        <Sheet>
          <SheetTrigger asChild><Button variant="ghost" size="icon" className="lg:hidden" aria-label={t.menu}><Menu /></Button></SheetTrigger>
          <SheetContent side={lang === "ar" ? "left" : "right"} className="bg-background">
            <SheetHeader><SheetTitle>{personalInfo.displayName}</SheetTitle><SheetDescription>{personalInfo.title}</SheetDescription></SheetHeader>
            <div className="mt-8 flex flex-col">{navItems.map(i => <SheetClose asChild key={i.key}><a href={`/${i.href}`} className="border-b border-border px-2 py-4 text-lg font-medium">{t.nav[i.key]}</a></SheetClose>)}</div>
            <Button asChild variant="hero" className="mt-8 w-full"><a href={personalInfo.cvUrl} download={personalInfo.cvFileName}><Download />{t.downloadCv}</a></Button>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  </header>;
}
