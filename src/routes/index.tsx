import { createFileRoute } from "@tanstack/react-router";
import { PortfolioPage } from "@/components/portfolio/PortfolioPage";
export const Route=createFileRoute("/")({
  head:()=>({meta:[{title:"Ahmed Yousef — Flutter Developer"},{name:"description",content:"Flutter developer and software engineer building polished mobile apps with clean architecture, BLoC, and offline-first patterns."},{property:"og:title",content:"Ahmed Yousef — Flutter Developer"},{property:"og:description",content:"Explore Ahmed Yousef's Flutter projects, skills, and mobile development experience."},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary_large_image"}]}),
  component:PortfolioPage,
});
