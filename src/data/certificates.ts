import ntiPdf from "@/assets/certificates/nti.pdf.asset.json";
import ntiPreview from "@/assets/certificates/nti-preview.jpg.asset.json";
import orangePdf from "@/assets/certificates/orange.pdf.asset.json";
import orangePreview from "@/assets/certificates/orange-preview.jpg.asset.json";
import elevatePdf from "@/assets/certificates/elevate.pdf.asset.json";
import elevatePreview from "@/assets/certificates/elevate-preview.jpg.asset.json";
import careerPdf from "@/assets/certificates/career.pdf.asset.json";
import careerPreview from "@/assets/certificates/career-preview.jpg.asset.json";
import type { Certificate } from "./types";

export const certificateFilters = ["All","NTI","Orange","Elevate","Other"] as const;
export const certificates: Certificate[] = [
  { id:"elevate-flutter-advanced", title:"Flutter Advanced Bootcamp", issuer:"Elevate Tech", provider:"Elevate", date:"Oct 2025 – Mar 2026", sortDate:"2026-03-01", description:"Advanced Flutter bootcamp training program certified by Elevate Tech.", skills:["Flutter","Clean Architecture","BLoC"], previewImage:elevatePreview.url, fileUrl:elevatePdf.url },
  { id:"nti-mobile-app-development", title:"Mobile App Development — Digital Egypt Youth", issuer:"NTI · Ministry of Communications and IT", provider:"NTI", date:"Jul 2025 – Sep 2025", sortDate:"2025-09-10", description:"90 technical hours plus 30 freelancing coaching hours. Score: 90%.", skills:["Flutter","Mobile Development","Freelancing"], previewImage:ntiPreview.url, fileUrl:ntiPdf.url },
  { id:"orange-flutter-course", title:"Flutter Course", issuer:"Orange Digital Center", provider:"Orange", date:"Jan 2025 – Mar 2025", sortDate:"2025-03-01", description:"96-hour course covering cross-platform development, state management, API integration, Firebase, Dart and UI/UX. Grade: 90%.", skills:["Flutter","Dart","Firebase","State Management"], previewImage:orangePreview.url, fileUrl:orangePdf.url },
  { id:"career-planning", title:"How to Plan for Your Career", issuer:"Almadrasa", provider:"Other", date:"Date to confirm", sortDate:"2024-01-01", description:"Soft-skills course on planning a professional career path.", skills:["Career Planning","Soft Skills"], previewImage:careerPreview.url, fileUrl:careerPdf.url },
];
