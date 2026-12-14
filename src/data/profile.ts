import profileAsset from "@/assets/profile/profile.jpg.asset.json";
import cvAsset from "@/assets/profile/cv.pdf.asset.json";
import type { Lang, Localized, Social } from "./types";

export const personalInfo = {
  name: "Ahmed Yousef El Sayed",
  displayName: "Ahmed Yousef",
  initials: "AY",
  title: "Software Engineer | Flutter Developer",
  shortBio: "Flutter Developer crafting polished mobile apps with clean architecture.",
  longBio: "I'm a Computer Science graduate from Nile University specializing in Flutter mobile development. I turn designs into polished, responsive apps built with clean architecture, BLoC, and offline-first patterns.",
  email: "ahmed.yf.el.sayed@gmail.com",
  phone: "+20 106 403 8881",
  location: "Cairo, Egypt",
  cvUrl: cvAsset.url,
  cvFileName: "Ahmed-Yousef-CV.pdf",
  profileImage: profileAsset.url,
  aboutImage: profileAsset.url,
};

/** Localized profile text (EN/AR). */
export const profileCopy: Record<Lang, { headline: string; intro: string; longBio: string; location: string }> = {
  en: {
    headline: "I build Flutter apps with clean architecture.",
    intro: personalInfo.shortBio,
    longBio: personalInfo.longBio,
    location: personalInfo.location,
  },
  ar: {
    headline: "أبني تطبيقات Flutter ببنية نظيفة.",
    intro: "مطوّر Flutter أصنع تطبيقات جوال مصقولة ببنية برمجية نظيفة.",
    longBio: "أنا خريج علوم الحاسب من جامعة النيل، متخصص في تطوير تطبيقات الجوال باستخدام Flutter. أحوّل التصاميم إلى تطبيقات مصقولة ومتجاوبة، مبنية بمعمارية نظيفة وBLoC وأنماط العمل دون اتصال.",
    location: "القاهرة، مصر",
  },
};

export const socials: Social[] = [
  { platform: "GitHub", url: "https://github.com/AhmedYousef72", icon: "github" },
  { platform: "LinkedIn", url: "https://www.linkedin.com/in/ahmed-youssef-2b0239227/", icon: "linkedin" },
  { platform: "Email", url: `mailto:${personalInfo.email}`, icon: "mail" },
];

export const languages: { name: Localized; level: Localized }[] = [
  { name: { en: "Arabic", ar: "العربية" }, level: { en: "Native", ar: "اللغة الأم" } },
  { name: { en: "English", ar: "الإنجليزية" }, level: { en: "Professional", ar: "احترافي" } },
  { name: { en: "German", ar: "الألمانية" }, level: { en: "Beginner", ar: "مبتدئ" } },
];
