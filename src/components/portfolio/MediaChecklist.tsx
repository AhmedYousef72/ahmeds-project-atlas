import { useEffect } from "react";
import { personalInfo, projects } from "@/data/portfolio";
export function MediaChecklist(){ useEffect(()=>{ if(import.meta.env.DEV){ console.info("[Portfolio] Upload these media files when ready:",[personalInfo.profileImage,personalInfo.aboutImage,personalInfo.cvUrl,...projects.flatMap(p=>[p.coverImage,...p.screenshots.map(s=>s.imageUrl)])].join("\n")); } },[]); return null; }
