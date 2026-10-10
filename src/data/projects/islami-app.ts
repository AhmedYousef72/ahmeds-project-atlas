import type { Project } from "../types";
import cover from "@/assets/projects/islami/cover.png.asset.json";
import quranList from "@/assets/projects/islami/quran-list.png.asset.json";
import quranReader from "@/assets/projects/islami/quran-reader.png.asset.json";
import hadithList from "@/assets/projects/islami/hadith-list.png.asset.json";
import hadithDetails from "@/assets/projects/islami/hadith-details.png.asset.json";
import tasbeeh from "@/assets/projects/islami/tasbeeh.png.asset.json";
import radio from "@/assets/projects/islami/radio.png.asset.json";

export const islamiApp: Project = {
  id: "4",
  slug: "islami-app",
  name: "Islami App",
  tagline: "Quran, Hadith, Tasbeeh, and radio in one calm experience.",
  description: "A multilingual Islamic companion combining reading, reflection, and live audio features.",
  longDescription:
    "Islami brings essential daily faith resources into a cohesive mobile application. The experience balances content density with calm navigation across Quran reading, Hadith, digital Tasbeeh, and radio listening — with both dark and light themes.",
  role: "Built the full Flutter app: tab navigation, Quran and Hadith readers, Tasbeeh counter, radio player, dark/light theming and Arabic/English localization with RTL.",
  problem:
    "Faith resources are often spread across separate tools with inconsistent navigation, visual noise, and limited localization support.",
  solution:
    "A unified, localized Flutter interface organizes each practice into a dedicated flow while preserving consistent navigation and accessible reading patterns.",
  features: [
    "Quran chapters with verse counts and a focused reader",
    "Hadith collection list and detail reading",
    "Interactive digital Tasbeeh counter",
    "Islamic radio playback",
    "Dark and light themes",
    "Arabic and English localization with RTL support",
  ],
  techStack: ["Flutter", "Dart", "Provider", "Localization", "RTL/LTR", "Material Design"],
  techGroups: [
    { group: "Languages", items: ["Dart"] },
    { group: "Platforms", items: ["Flutter"] },
    { group: "State management", items: ["Provider"] },
    { group: "Experience & UI", items: ["Material Design", "Dark/Light themes", "Localization", "RTL/LTR"] },
  ],
  category: "Mobile",
  coverImage: cover.url,
  screenshots: [
    { imageUrl: cover.url, label: "Splash — dark & light", group: "Splash" },
    { imageUrl: quranList.url, label: "Surah list", group: "Quran" },
    { imageUrl: quranReader.url, label: "Surah reader", group: "Quran" },
    { imageUrl: hadithList.url, label: "Hadith list", group: "Hadith" },
    { imageUrl: hadithDetails.url, label: "Hadith details", group: "Hadith" },
    { imageUrl: tasbeeh.url, label: "Tasbeeh counter", group: "Tasbeeh" },
    { imageUrl: radio.url, label: "Quran radio", group: "Radio" },
  ],
  videoUrl: "",
  githubUrl: "https://github.com/AhmedYousef72/Islami_App",
  liveUrl: "",
  featured: true,
};
