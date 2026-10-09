import profileAsset from "@/assets/profile.jpg.asset.json";
import cvAsset from "@/assets/cv.pdf.asset.json";
import islamiCover from "@/assets/islami-cover.png.asset.json";
import ntiPdf from "@/assets/certificates/nti.pdf.asset.json";
import ntiPreview from "@/assets/certificates/nti-preview.jpg.asset.json";
import orangePdf from "@/assets/certificates/orange.pdf.asset.json";
import orangePreview from "@/assets/certificates/orange-preview.jpg.asset.json";
import elevatePdf from "@/assets/certificates/elevate.pdf.asset.json";
import elevatePreview from "@/assets/certificates/elevate-preview.jpg.asset.json";
import careerPdf from "@/assets/certificates/career.pdf.asset.json";
import careerPreview from "@/assets/certificates/career-preview.jpg.asset.json";

export type Social = { platform: "GitHub" | "LinkedIn" | "Email"; url: string; icon: string };
export type SkillItem = { name: string; iconName: string };
export type SkillGroup = { category: string; items: SkillItem[] };
export type Screenshot = { imageUrl: string; label: string };
export type ProjectCategory = "Mobile" | "AI-ML" | "Backend";
export type Project = {
  id: string; slug: string; name: string; tagline: string; description: string;
  longDescription: string; problem: string; solution: string; features: string[];
  techStack: string[]; category: ProjectCategory; coverImage: string;
  screenshots: Screenshot[]; videoUrl: string; githubUrl: string; liveUrl: string; featured: boolean;
};
export type Stat = { label: string; value: string };
export type TimelineItem = { title: string; company: string; period: string; description: string; type: "Education" | "Experience" };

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

const skillItems = (items: Array<[string, string]>): SkillItem[] => items.map(([name, iconName]) => ({ name, iconName }));

export const skills: SkillGroup[] = [
  { category: "Mobile", items: skillItems([["Flutter","flutter"],["Responsive UI","smartphone"],["Adaptive UI","panels"]]) },
  { category: "Languages", items: skillItems([["Dart","dart"],["Python","python"],["C++","cplusplus"],["Java","java"],["TypeScript","typescript"],["SQL","database"]]) },
  { category: "State Management", items: skillItems([["BLoC","bloc"],["Cubit","cubit"],["Provider","provider"],["GetX","getx"]]) },
  { category: "Architecture", items: skillItems([["Clean Architecture","layers"],["SOLID","blocks"],["MVVM","workflow"],["Dependency Injection","gitbranch"]]) },
  { category: "Backend & APIs", items: skillItems([["REST APIs","api"],["Dio","dio"],["JWT","key"],["OAuth","shield"],["Google Sign-In","google"]]) },
  { category: "Firebase", items: skillItems([["Authentication","firebase"],["Firestore","firebase"],["Messaging","message"],["Crashlytics","activity"]]) },
  { category: "Storage", items: skillItems([["SharedPreferences","storage"],["Secure Storage","lock"],["Hive","hive"],["Supabase","supabase"]]) },
  { category: "Tools", items: skillItems([["Git","git"],["GitHub","github"],["GitHub Actions","githubactions"],["Postman","postman"],["VS Code","vscode"],["Cursor","cursor"],["Android Studio","androidstudio"],["Jira","jira"],["Slack","slack"]]) },
  { category: "Localization", items: skillItems([["Arabic/English","languages"],["RTL/LTR","arrowleft-right"],["Material Design","material"],["Dark Mode","moon"]]) },
  { category: "Design", items: skillItems([["Figma","figma"],["Responsive UI","smartphone"],["Animations","sparkles"],["Stitch","stitch"]]) },
];

const project = (value: Project) => value;
export const projects: Project[] = [
  project({ id:"1", slug:"flowery-store", name:"Flowery Store App", tagline:"A refined mobile flower-shopping experience from discovery to checkout.", description:"A scalable Flutter commerce app with polished catalog, cart, checkout, and account journeys.", longDescription:"Flowery Store is a full e-commerce mobile experience designed around quick discovery and a frictionless purchase journey. The app applies clean architecture and predictable state management to keep catalog, cart, checkout, and user flows maintainable as the product grows.", problem:"Flower shoppers need a fast, trustworthy way to browse a rich catalog, understand product options, and complete an order without a fragmented mobile journey.", solution:"A layered Flutter application separates presentation, domain, and data concerns while responsive components, clear loading states, and resilient API handling keep the experience dependable.", features:["Product discovery and category browsing","Search, filtering, and product details","Persistent cart and checkout flow","Authentication and customer profile","Responsive states for loading, errors, and empty results"], techStack:["Flutter","Dart","BLoC","Clean Architecture","REST APIs","Dio","Dependency Injection"], category:"Mobile", coverImage:"/images/projects/flowery-store/cover.jpg", screenshots:[{imageUrl:"/images/projects/flowery-store/screens/01-onboarding.jpg",label:"Onboarding"},{imageUrl:"/images/projects/flowery-store/screens/02-home.jpg",label:"Home"},{imageUrl:"/images/projects/flowery-store/screens/03-cart.jpg",label:"Cart"}], videoUrl:"", githubUrl:"https://github.com/AhmedYousef72/e_commerce_app", liveUrl:"", featured:true }),
  project({ id:"2", slug:"flowery-rider", name:"Flowery Rider App", tagline:"A focused delivery workflow for drivers, from assignment to completion.", description:"A driver companion that organizes delivery tasks, statuses, and route-ready order context.", longDescription:"Flowery Rider turns the operational side of flower delivery into a clear mobile workflow. Drivers can review assignments, understand each stop, update delivery status, and keep the fulfillment team informed through a dependable state-driven interface.", problem:"Delivery drivers need timely order context and unambiguous status controls while working in changing network conditions and time-sensitive environments.", solution:"The app presents a task-first workflow backed by structured state transitions, concise order details, and resilient handling for in-progress delivery updates.", features:["Assigned delivery queue","Order and customer details","Delivery status progression","Route-ready location context","Clear completion and exception states"], techStack:["Flutter","Dart","Cubit","REST APIs","Dio","Clean Architecture"], category:"Mobile", coverImage:"/images/projects/flowery-rider/cover.jpg", screenshots:[{imageUrl:"/images/projects/flowery-rider/screens/01-orders.jpg",label:"Orders"},{imageUrl:"/images/projects/flowery-rider/screens/02-details.jpg",label:"Details"},{imageUrl:"/images/projects/flowery-rider/screens/03-status.jpg",label:"Delivery Status"}], videoUrl:"", githubUrl:"https://github.com/AhmedYousef72/flowery_rider_application", liveUrl:"", featured:true }),
  project({ id:"3", slug:"todo-firebase", name:"Todo App", tagline:"Real-time task organization powered by Firebase.", description:"A responsive task manager with synchronized updates and a straightforward daily workflow.", longDescription:"This Todo app explores real-time data synchronization in a practical productivity experience. Tasks remain current across sessions while focused interactions make creating, tracking, and completing daily work feel immediate.", problem:"Personal task lists quickly become unreliable when changes are not synchronized or common actions require too many steps.", solution:"Firebase-powered real-time updates pair with a concise Flutter interface to keep task state current and everyday actions direct.", features:["Create, edit, and complete tasks","Real-time Firestore synchronization","Authentication-ready user boundaries","Task status and date organization","Responsive empty and loading states"], techStack:["Flutter","Dart","Firebase","Firestore","Authentication"], category:"Backend", coverImage:"/images/projects/todo-firebase/cover.jpg", screenshots:[{imageUrl:"/images/projects/todo-firebase/screens/01-tasks.jpg",label:"Tasks"},{imageUrl:"/images/projects/todo-firebase/screens/02-create.jpg",label:"Create Task"}], videoUrl:"", githubUrl:"https://github.com/AhmedYousef72/todo", liveUrl:"", featured:true }),
  project({ id:"4", slug:"islami-app", name:"Islami App", tagline:"Quran, Hadith, Tasbeeh, and radio in one calm experience.", description:"A multilingual Islamic companion combining reading, reflection, and live audio features.", longDescription:"Islami brings essential daily faith resources into a cohesive mobile application. The experience balances content density with calm navigation across Quran reading, Hadith, digital Tasbeeh, and radio listening.", problem:"Faith resources are often spread across separate tools with inconsistent navigation, visual noise, and limited localization support.", solution:"A unified, localized Flutter interface organizes each practice into a dedicated flow while preserving consistent navigation and accessible reading patterns.", features:["Quran chapters and verse reading","Hadith collection browsing","Interactive digital Tasbeeh","Islamic radio playback","Arabic and English localization with RTL support"], techStack:["Flutter","Dart","Provider","Localization","RTL/LTR","Material Design"], category:"Mobile", coverImage:islamiCover.url, screenshots:[], videoUrl:"", githubUrl:"https://github.com/AhmedYousef72/Islami_App", liveUrl:"", featured:true }),
  project({ id:"5", slug:"sportify", name:"Sportify", tagline:"Court discovery and reservation built for fast decisions.", description:"A mobile reservation journey for discovering sports venues and securing available time slots.", longDescription:"Sportify simplifies the path from deciding to play to confirming a court. Users can explore venues, compare useful details, choose an available slot, and manage bookings in one mobile-first flow.", problem:"Finding available sports courts often requires calls, scattered social pages, and unclear pricing or schedule information.", solution:"A searchable reservation experience centralizes venue context and availability, then guides users through a clear booking and confirmation flow.", features:["Court and venue discovery","Availability and time-slot selection","Reservation confirmation","Booking history and status","Responsive venue detail screens"], techStack:["Flutter","Dart","BLoC","REST APIs","Clean Architecture","Figma"], category:"Mobile", coverImage:"/images/projects/sportify/cover.jpg", screenshots:[{imageUrl:"/images/projects/sportify/screens/01-discover.jpg",label:"Discover"},{imageUrl:"/images/projects/sportify/screens/02-court.jpg",label:"Court Details"},{imageUrl:"/images/projects/sportify/screens/03-booking.jpg",label:"Booking"}], videoUrl:"", githubUrl:"https://github.com/AhmedYousef72/CourtReservation", liveUrl:"", featured:true }),
  project({ id:"6", slug:"ecommerce-flutter", name:"E-Commerce Flutter App", tagline:"A modular shopping app focused on reusable Flutter foundations.", description:"A commerce application exploring scalable UI composition, product flows, and maintainable state.", longDescription:"This e-commerce project focuses on reusable Flutter foundations for product-led applications. Modular screens and predictable state create a clean base for catalog, favorites, cart, and checkout capabilities.", problem:"Commerce prototypes often become difficult to extend when interface, business rules, and data access are tightly coupled.", solution:"Reusable widgets and separated layers provide a maintainable foundation where features can evolve without destabilizing the complete shopping flow.", features:["Reusable product catalog components","Product details and favorites","Cart quantity management","Checkout-ready architecture","Modular data and presentation layers"], techStack:["Flutter","Dart","Clean Architecture","Cubit","REST APIs"], category:"Mobile", coverImage:"/images/projects/ecommerce-flutter/cover.jpg", screenshots:[{imageUrl:"/images/projects/ecommerce-flutter/screens/01-catalog.jpg",label:"Catalog"},{imageUrl:"/images/projects/ecommerce-flutter/screens/02-product.jpg",label:"Product"},{imageUrl:"/images/projects/ecommerce-flutter/screens/03-checkout.jpg",label:"Checkout"}], videoUrl:"", githubUrl:"https://github.com/AhmedYousef72/E_Commerce-App", liveUrl:"", featured:true }),
  project({ id:"7", slug:"word-frequency-analyzer", name:"Word Frequency Analyzer", tagline:"Text analysis across command-line and graphical Python interfaces.", description:"A Python utility that turns unstructured text into clear word-frequency insights.", longDescription:"Word Frequency Analyzer provides both CLI and GUI ways to inspect text, normalize tokens, and understand the most frequent terms. It demonstrates practical parsing, data transformation, and desktop interface fundamentals.", problem:"Reviewing large text samples manually makes recurring terms and distribution patterns difficult to identify quickly.", solution:"A Python analysis pipeline cleans and counts tokens, then presents ranked results through both terminal and graphical workflows.", features:["Text file parsing and normalization","Ranked word-frequency results","Command-line workflow","Graphical desktop interface","Clear handling for invalid or empty input"], techStack:["Python","CLI","GUI","Text Processing"], category:"Backend", coverImage:"/images/projects/word-frequency-analyzer/cover.jpg", screenshots:[{imageUrl:"/images/projects/word-frequency-analyzer/screens/01-cli.jpg",label:"CLI"},{imageUrl:"/images/projects/word-frequency-analyzer/screens/02-gui.jpg",label:"Desktop GUI"}], videoUrl:"", githubUrl:"https://github.com/AhmedYousef72/Word-Frequency-Analyzer", liveUrl:"", featured:true }),
  project({ id:"8", slug:"emosense", name:"EmoSense", tagline:"Multimodal AI sentiment analysis for richer emotional understanding.", description:"A graduation project combining multiple input signals to interpret sentiment beyond text alone.", longDescription:"EmoSense is a multimodal sentiment-analysis graduation project that explores how distinct signals can work together to provide a richer emotional interpretation. The mobile experience translates a complex AI workflow into clear input, processing, and result states.", problem:"Emotion is nuanced, and single-mode analysis can miss context present across text, voice, or visual expression.", solution:"A multimodal AI pipeline combines complementary signals while the app presents capture, processing, and sentiment results in an understandable mobile journey.", features:["Multimodal sentiment input","AI-powered emotion classification","Clear processing and confidence states","Mobile-first analysis workflow","Video demonstration of the complete experience"], techStack:["Flutter","Dart","Python","AI/ML","REST APIs","Multimodal Analysis"], category:"AI-ML", coverImage:"/images/projects/emosense/cover.jpg", screenshots:[{imageUrl:"/images/projects/emosense/screens/01-input.jpg",label:"Input"},{imageUrl:"/images/projects/emosense/screens/02-analysis.jpg",label:"Analysis"},{imageUrl:"/images/projects/emosense/screens/03-results.jpg",label:"Results"}], videoUrl:"https://www.youtube.com/watch?v=dENKfUHi_dg", githubUrl:"https://github.com/YoussefSalem582/Emosense-App", liveUrl:"", featured:true }),
];

export const stats: Stat[] = [
  { label:"Projects", value:"8+" }, { label:"Years Experience", value:"2+" },
  { label:"Technologies", value:"10+" }, { label:"Apps Published", value:"Multiple" },
];
export const languages = [
  { name:"Arabic", level:"Native", value:100 }, { name:"English", level:"Professional", value:85 }, { name:"German", level:"Beginner", value:30 },
];
export const experience: TimelineItem[] = [
  { title:"BSc Computer Science", company:"Nile University", period:"Education", description:"Computer Science foundation with a focus on software engineering and applied mobile development.", type:"Education" },
  { title:"Flutter Internship", company:"Company Name", period:"Experience", description:"Built and refined Flutter features in a collaborative product environment. Placeholder details ready to update.", type:"Experience" },
];
export const roleTitles = ["Software Engineer", "Flutter Developer", "Mobile App Developer"];
export const projectFilters = ["All", "Mobile", "AI-ML", "Backend"] as const;
export const navItems = [
  {label:"Home",href:"#home"},{label:"About",href:"#about"},{label:"Skills",href:"#skills"},{label:"Projects",href:"#projects"},{label:"Experience",href:"#experience"},{label:"Certificates",href:"#certificates"},{label:"Contact",href:"#contact"},
];
export const uiCopy = {
  availability:"Available for opportunities", greeting:"Hi, I'm", viewWork:"View My Work", downloadCv:"Download CV",
  aboutEyebrow:"My story", aboutTitle:"About Me", skillsEyebrow:"My toolkit", skillsTitle:"Skills & Technologies",
  projectsEyebrow:"Selected work", projectsTitle:"Featured Projects", experienceEyebrow:"My journey", experienceTitle:"Experience & Education",
  contactEyebrow:"Let's build something", contactTitle:"Get In Touch", contactIntro:"Have a role, product, or mobile idea in mind? I'd love to hear about it.",
  form:{name:"Name",email:"Email",subject:"Subject",message:"Message",submit:"Send Message",sending:"Sending…",success:"Thanks — your message is ready for Phase 2 delivery."},
  details:"View Details", github:"GitHub", liveDemo:"Live Demo", videoDemo:"Video Demo", sourceCode:"Source Code", more:"more",
  backProjects:"Back to projects", overview:"Overview", problem:"The Problem", solution:"The Solution", keyFeatures:"Key Features", screenshots:"Screenshots", video:"Video Demo",
  previous:"Previous project", next:"Next project", noProject:"Project not found", noProjectBody:"This project may have moved or is not available.",
  language:"Language", arabicSoon:"Arabic content coming soon", menu:"Open navigation menu", closeMenu:"Close navigation menu",
  footerCopyright:"Ahmed Yousef © 2025", footerBuilt:"Built with React, TypeScript & Tailwind", backTop:"Back to top",
  imagePlaceholder:"IMAGE PLACEHOLDER",
  certificatesEyebrow:"Always learning", certificatesTitle:"Certificates", certificatesIntro:"Courses and programs I've completed to sharpen my Flutter and professional skills.",
  viewCertificate:"View certificate", viewAllCertificates:"View all certificates", backHome:"Back to home", techOrbit:["Flutter","Dart","Firebase"],
};

export type CertificateProvider = "NTI" | "Orange" | "Elevate" | "Other";
export type Certificate = { id:string; title:string; issuer:string; provider:CertificateProvider; date:string; sortDate:string; description:string; skills:string[]; previewImage:string; fileUrl:string };
export const certificateFilters = ["All","NTI","Orange","Elevate","Other"] as const;
export const certificates: Certificate[] = [
  { id:"elevate-flutter-advanced", title:"Flutter Advanced Bootcamp", issuer:"Elevate Tech", provider:"Elevate", date:"Oct 2025 – Mar 2026", sortDate:"2026-03-01", description:"Advanced Flutter bootcamp training program certified by Elevate Tech.", skills:["Flutter","Clean Architecture","BLoC"], previewImage:elevatePreview.url, fileUrl:elevatePdf.url },
  { id:"nti-mobile-app-development", title:"Mobile App Development — Digital Egypt Youth", issuer:"NTI · Ministry of Communications and IT", provider:"NTI", date:"Jul 2025 – Sep 2025", sortDate:"2025-09-10", description:"90 technical hours plus 30 freelancing coaching hours. Score: 90%.", skills:["Flutter","Mobile Development","Freelancing"], previewImage:ntiPreview.url, fileUrl:ntiPdf.url },
  { id:"orange-flutter-course", title:"Flutter Course", issuer:"Orange Digital Center", provider:"Orange", date:"Jan 2025 – Mar 2025", sortDate:"2025-03-01", description:"96-hour course covering cross-platform development, state management, API integration, Firebase, Dart and UI/UX. Grade: 90%.", skills:["Flutter","Dart","Firebase","State Management"], previewImage:orangePreview.url, fileUrl:orangePdf.url },
  { id:"career-planning", title:"How to Plan for Your Career", issuer:"Soft skills course", provider:"Other", date:"Date to confirm", sortDate:"2024-01-01", description:"Soft-skills course on planning a professional career path.", skills:["Career Planning","Soft Skills"], previewImage:careerPreview.url, fileUrl:careerPdf.url },
];
