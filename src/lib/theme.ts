import { useEffect, useState } from "react";
export type Theme = "light" | "dark";

/** Runs in <head> before paint: applies saved theme (or system) and saved language. */
export const bootScript = `(function(){try{var e=document.documentElement;var t=localStorage.getItem('theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;e.classList.toggle('dark',d);e.style.colorScheme=d?'dark':'light';if(localStorage.getItem('lang')==='ar'){e.lang='ar';e.dir='rtl'}}catch(_){}})()`;

function apply(theme: Theme) { const e = document.documentElement; e.classList.toggle("dark", theme === "dark"); e.style.colorScheme = theme; }

export function useTheme() {
  const [theme, setTheme] = useState<Theme>("light");
  useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => { if (!localStorage.getItem("theme")) { const next = e.matches ? "dark" : "light"; apply(next); setTheme(next); } };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  const toggle = () => { const next: Theme = theme === "dark" ? "light" : "dark"; apply(next); localStorage.setItem("theme", next); setTheme(next); };
  return { theme, toggle };
}
