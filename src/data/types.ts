/** Shared content types. Mirrors the planned Lovable Cloud tables. */
export type Social = { platform: "GitHub" | "LinkedIn" | "Email"; url: string; icon: string };
export type SkillItem = { name: string; iconName: string };
export type SkillGroup = { category: string; items: SkillItem[] };
export type Screenshot = { imageUrl: string; label: string; group?: string };
export type TechGroup = { group: string; items: string[] };
export type ProjectStatus = "Team" | "Solo" | "Academic";
export type Lang = "en" | "ar";
export type Localized = Record<Lang, string>;
export type ProjectCategory = "Mobile" | "AI-ML" | "Backend";
export type Project = {
  id: string; slug: string; name: string; tagline: string; description: string;
  longDescription: string; problem: string; solution: string; features: string[];
  techStack: string[]; category: ProjectCategory; coverImage: string;
  screenshots: Screenshot[]; videoUrl: string; githubUrl: string; liveUrl: string; featured: boolean;
  role?: string; techGroups?: TechGroup[];
  /** Only set when known. */
  status?: ProjectStatus; date?: string;
  /** Extra labeled repository links, shown instead of the single source button. */
  links?: { label: string; url: string }[];
  /** Screens/features I personally built (team projects). */
  contribution?: string[];
};
export type TimelineItem = { title: string; company: string; period: string; description: string; type: "Education" | "Experience" };
export type CertificateProvider = "NTI" | "Orange" | "Elevate" | "Other";
export type Certificate = { id:string; title:string; issuer:string; provider:CertificateProvider; date:string; sortDate:string; description:string; skills:string[]; previewImage:string; fileUrl:string };
