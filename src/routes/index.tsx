import { createFileRoute } from "@tanstack/react-router";
import { PortfolioPage } from "@/components/portfolio/PortfolioPage";
export const Route=createFileRoute("/")({
  head:()=>({meta:[{title:"Ahmed Yousef — Flutter Developer"},{name:"description",content:"Computer Science graduate from Nile University. I build Flutter apps with BLoC/Cubit and Firebase, and work in teams with Git and pull requests."},{property:"og:title",content:"Ahmed Yousef — Flutter Developer"},{property:"og:description",content:"Explore Ahmed Yousef's Flutter projects, skills, and mobile development experience."},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary_large_image"}]}),
  component:PortfolioPage,
});
