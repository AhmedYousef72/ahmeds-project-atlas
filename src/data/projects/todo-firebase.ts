import type { Project } from "../types";

export const todoFirebase: Project = {
  id: "3", slug: "todo-firebase", name: "Todo App",
  tagline: "A task manager with Firebase sign-in and real-time sync, in English and Arabic.",
  description: "A solo Flutter app to create and track tasks by date, with Firebase login, live Cloud Firestore sync, dark mode and Arabic right-to-left support.",
  longDescription: "A task manager built from a Figma design. You pick a day on a date timeline, add, edit and complete tasks, and everything syncs through Cloud Firestore. Users sign in with Firebase Authentication. The app has light and dark themes, switches between English and Arabic at runtime with a right-to-left layout, and remembers both choices.",
  problem: "", solution: "",
  role: "Solo project. I built the app from a Figma design.",
  features: ["Create, edit, delete and complete tasks", "Date timeline to view tasks by day", "Real-time sync with Cloud Firestore", "Login and sign-up with Firebase Authentication", "Light and dark themes, remembered between sessions", "English and Arabic with right-to-left layout", "Swipeable task cards"],
  techStack: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore", "Provider"],
  techGroups: [
    { group: "Languages and platform", items: ["Dart", "Flutter"] },
    { group: "State and settings", items: ["Provider", "shared_preferences", "easy_localization"] },
    { group: "Backend", items: ["Firebase Authentication", "Cloud Firestore"] },
    { group: "UI", items: ["Material Design 3", "easy_date_timeline", "flutter_slidable"] },
  ],
  category: "Backend", coverImage: "", screenshots: [], videoUrl: "",
  githubUrl: "https://github.com/AhmedYousef72/todo", liveUrl: "", featured: true,
  status: "Solo",
};
