import type { Project } from "../types";

export const examApp: Project = {
  id: "9", slug: "exam-app", name: "Exam App",
  tagline: "A mobile exam app: browse subjects, open an exam and start answering, built by a team.",
  description: "A team-built Flutter exam app. Students sign up, browse subjects and their exams, and start an exam. I built the exams flow, the sign-up screen and the profile screens.",
  longDescription: "A Flutter app where students create an account, pick a subject from the Explore tab, see the exams for that subject, read the exam info and start answering questions. This was a team project built in my Elevate training, and my own parts are listed under My role.",
  problem: "", solution: "",
  role: "Team project. I built the parts listed below. The other screens and features were built by my teammates.",
  features: ["Subject exams list and exam cards", "Start-exam screen with exam info", "Sign-up screen with form validation", "Profile screen with edit profile", "Change-password screen", "Profile data connected to the backend API"],
  techStack: ["Flutter", "Dart", "BLoC", "Cubit", "Dio", "Retrofit", "get_it and injectable"],
  techGroups: [
    { group: "Languages and platform", items: ["Dart", "Flutter"] },
    { group: "State and structure", items: ["BLoC / Cubit", "get_it and injectable"] },
    { group: "Data", items: ["Dio and Retrofit", "sqflite", "flutter_secure_storage"] },
  ],
  category: "Mobile", coverImage: "", screenshots: [], videoUrl: "",
  githubUrl: "https://github.com/KhaledAboHalawa/exam_app", liveUrl: "", featured: true,
  status: "Team",
  contribution: ["Exams flow: subject exams screen, start-exam screen and exam card", "Sign-up screen with validation", "Profile screen and change-password screen, connected to the API"],
};
