import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { uiCopy, type Copy, type Lang } from "@/data/portfolio";

type LocaleCtx = { lang: Lang; setLang: (lang: Lang) => void; t: Copy };
const LocaleContext = createContext<LocaleCtx | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => { const saved = localStorage.getItem("lang"); if (saved === "ar" || saved === "en") setLangState(saved); }, []);
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"; }, [lang]);
  const setLang = (next: Lang) => { setLangState(next); localStorage.setItem("lang", next); };
  return <LocaleContext.Provider value={{ lang, setLang, t: uiCopy[lang] }}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside LocaleProvider");
  return ctx;
}
