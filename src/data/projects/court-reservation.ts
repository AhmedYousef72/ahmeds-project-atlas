import type { Project } from "../types";

export const courtReservation: Project = {
  id: "5", slug: "court-reservation", name: "Court Reservation",
  tagline: "Browse sports courts and book a time slot, backed by Firebase.",
  description: "A Flutter app for finding sports courts and reserving them, built on my own during my NTI training.",
  longDescription: "Users sign up, browse the available courts, filter them by sport and availability, open a court to see its pricing, amenities and ratings, and make a reservation. Sign-in and court data run on Firebase, and screen state is managed with BLoC.",
  problem: "", solution: "",
  role: "Solo project. I built the whole app myself during my NTI training.",
  features: ["Sign-up and login with Firebase Authentication", "Browse courts with live data from Cloud Firestore", "Filter by sport type and availability", "Court details: pricing, amenities and ratings", "Reservations and favorites", "Profile screen", "Light and dark themes"],
  techStack: ["Flutter", "Dart", "BLoC", "Firebase Auth", "Cloud Firestore", "get_it"],
  techGroups: [
    { group: "Languages and platform", items: ["Dart", "Flutter"] },
    { group: "State and structure", items: ["BLoC", "get_it", "Presentation / logic / data layers"] },
    { group: "Backend", items: ["Firebase Authentication", "Cloud Firestore"] },
  ],
  category: "Mobile", coverImage: "", screenshots: [], videoUrl: "",
  githubUrl: "https://github.com/AhmedYousef72/CourtReservation", liveUrl: "", featured: true,
  status: "Solo",
};
