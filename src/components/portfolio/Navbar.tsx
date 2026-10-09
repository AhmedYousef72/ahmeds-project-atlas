import { Link } from "@tanstack/react-router";
import { Download, Languages, Menu } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { navItems, personalInfo, uiCopy } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  const [language,setLanguage]=useState<"EN"|"AR">("EN");
  const changeLanguage=()=>{ const next=language==="EN"?"AR":"EN"; setLanguage(next); document.documentElement.dir=next==="AR"?"rtl":"ltr"; document.documentElement.lang=next==="AR"?"ar":"en"; if(next==="AR") toast.info(uiCopy.arabicSoon); };
  const navLinks=navItems.map((item)=><a key={item.href} href={`/${item.href}`} className="nav-link">{item.label}</a>);
  return <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
    <nav className="glass-nav mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-5" aria-label="Primary navigation">
      <Link to="/" className="flex items-center gap-3" aria-label={`${personalInfo.displayName} home`}>
        <span className="flex size-9 items-center justify-center rounded-md border border-primary/30 bg-primary/10 font-bold text-primary">{personalInfo.initials}</span>
        <span className="hidden text-sm font-semibold text-foreground sm:block">{personalInfo.displayName}</span>
      </Link>
      <div className="hidden items-center gap-6 lg:flex">{navLinks}</div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" onClick={changeLanguage} aria-label={uiCopy.language}><Languages/><span>{language}</span></Button>
        <Button asChild variant="hero" size="sm" className="hidden sm:inline-flex"><a href={personalInfo.cvUrl} download={personalInfo.cvFileName}><Download/>{uiCopy.downloadCv}</a></Button>
        <Sheet>
          <SheetTrigger asChild><Button variant="ghost" size="icon" className="lg:hidden" aria-label={uiCopy.menu}><Menu/></Button></SheetTrigger>
          <SheetContent className="border-border/70 bg-background/95 backdrop-blur-xl">
            <SheetHeader><SheetTitle>{personalInfo.displayName}</SheetTitle><SheetDescription>{personalInfo.title}</SheetDescription></SheetHeader>
            <div className="mt-10 flex flex-col gap-1">{navItems.map(item=><SheetClose asChild key={item.href}><a href={`/${item.href}`} className="rounded-md px-4 py-3 text-lg font-medium text-foreground hover:bg-accent">{item.label}</a></SheetClose>)}</div>
            <Button asChild variant="hero" className="mt-8 w-full"><a href={personalInfo.cvUrl} download={personalInfo.cvFileName}><Download/>{uiCopy.downloadCv}</a></Button>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  </header>;
}
