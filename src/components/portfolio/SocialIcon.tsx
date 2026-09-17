import { Github, Linkedin, Mail } from "lucide-react";
import type { Social } from "@/data/portfolio";
const icons = { GitHub: Github, LinkedIn: Linkedin, Email: Mail };
export function SocialIcon({ social, className="" }: { social:Social; className?:string }) { const Icon=icons[social.platform]; return <Icon aria-hidden className={className}/>; }
