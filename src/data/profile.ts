import profileAsset from "@/assets/profile/profile.jpg.asset.json";
import cvAsset from "@/assets/profile/cv.pdf.asset.json";
import type { Social, Stat } from "./types";

export const personalInfo = {
  name: "Ahmed Yousef El Sayed",
  displayName: "Ahmed Yousef",
  initials: "AY",
  title: "Software Engineer | Flutter Developer",
  shortBio: "Flutter Developer crafting polished mobile apps with clean architecture.",
  longBio: "I'm a Computer Science graduate from Nile University specializing in Flutter mobile development. I turn designs into polished, responsive apps — built with clean architecture, BLoC, and offline-first patterns, and delivered through internships, freelance work, and apps published on Google Play & the App Store.",
  email: "ahmed.yf.el.sayed@gmail.com",
  phone: "+20 106 403 8881",
  location: "Egypt",
  cvUrl: cvAsset.url,
  cvFileName: "Ahmed-Yousef-CV.pdf",
  profileImage: profileAsset.url,
  aboutImage: profileAsset.url,
};

export const socials: Social[] = [
  { platform: "GitHub", url: "https://github.com/AhmedYousef72", icon: "github" },
  { platform: "LinkedIn", url: "https://www.linkedin.com/in/ahmed-youssef-2b0239227/", icon: "linkedin" },
  { platform: "Email", url: `mailto:${personalInfo.email}`, icon: "mail" },
];

export const stats: Stat[] = [
  { label:"Projects", value:"8+" }, { label:"Years Experience", value:"2+" },
  { label:"Technologies", value:"10+" }, { label:"Apps Published", value:"Multiple" },
];
export const languages = [
  { name:"Arabic", level:"Native", value:100 }, { name:"English", level:"Professional", value:85 }, { name:"German", level:"Beginner", value:30 },
];
