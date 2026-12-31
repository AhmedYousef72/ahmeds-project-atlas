import type { Project } from "../types";

export const emosense: Project = {
  id: "8", slug: "emosense", name: "EmoSense",
  tagline: "An emotion-analysis platform for customer feedback, built by a team of five.",
  description: "My graduation project at Nile University, built with a team of five. A Flutter app backed by AI models that analyze emotion in customer feedback.",
  longDescription: "EmoSense is a graduation project at Nile University, built by a team of five. The Flutter app has admin and employee portals, text-analysis screens and analytics dashboards, and it talks to AI models served through a FastAPI backend. The app's code is hosted on a teammate's GitHub account, and my own parts are listed under My role.",
  problem: "", solution: "",
  role: "Team project (five people), my graduation project at Nile University. The whole team worked together on every phase, from design and models to backend, app, presentation and deployment. My parts are listed below.",
  features: ["Text emotion analysis screens", "Admin screens", "Employee portal with role-based access", "Analytics dashboards", "AI models served through a FastAPI backend"],
  techStack: ["Flutter", "Dart", "BLoC", "Dio", "Retrofit", "get_it", "Python", "FastAPI"],
  techGroups: [
    { group: "Mobile app", items: ["Dart", "Flutter", "BLoC", "get_it"] },
    { group: "Networking", items: ["Dio and Retrofit"] },
    { group: "AI and backend", items: ["Python", "FastAPI", "Text emotion model"] },
  ],
  category: "AI-ML", coverImage: "", screenshots: [], videoUrl: "https://www.youtube.com/watch?v=dENKfUHi_dg",
  githubUrl: "https://github.com/Youssef-Salem-Hassan/Emosense-App", liveUrl: "", featured: true,
  status: "Team",
  contribution: ["Flutter text-analysis screens", "Flutter admin screens", "Connected the AI models to the app through a FastAPI backend", "Helped train and build the text data model"],
};
