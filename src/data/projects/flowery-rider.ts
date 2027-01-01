import type { Project } from "../types";

export const floweryRider: Project = {
  id: "2", slug: "flowery-rider", name: "Flowery Rider App",
  tagline: "The delivery-driver app of the Flowery flower-shop system, built by a team.",
  description: "A team-built driver app: login, driver application, pending and past orders, order details, delivery status and map tracking.",
  longDescription: "Flowery Rider is the driver app that pairs with the Flowery customer app. Drivers log in or apply to become a driver, see pending orders, accept or reject them, follow a delivery through its status steps, and track it on a map backed by Cloud Firestore. This was a team project built in my Elevate training, and my own parts are listed under My role.",
  problem: "", solution: "",
  role: "Team project. I built the screens listed below. Other features of the app were built by my teammates.",
  features: ["Login, forgot-password and OTP screens", "Apply-as-driver form with vehicle info and photo upload", "Pending orders with accept and reject", "Order history with completed and cancelled orders", "Order details with addresses, items, total and payment method", "Delivery status steps and live map tracking", "Arabic and English with right-to-left layout"],
  techStack: ["Flutter", "Dart", "Cubit", "Dio", "Retrofit", "Firebase"],
  techGroups: [
    { group: "Languages and platform", items: ["Dart", "Flutter"] },
    { group: "Architecture and state", items: ["Clean Architecture (feature-first)", "Cubit", "get_it and injectable"] },
    { group: "Backend and data", items: ["REST API with Dio and Retrofit", "Cloud Firestore"] },
    { group: "Quality", items: ["Unit and widget tests", "GitHub Actions checks"] },
  ],
  category: "Mobile", coverImage: "", screenshots: [], videoUrl: "https://www.youtube.com/watch?v=59NdRJoXVfI",
  githubUrl: "https://github.com/momenhaitham/flowery_rider_application", liveUrl: "", featured: true,
  status: "Team",
  contribution: ["Login screen", "Apply-as-driver UI", "Driver orders screen", "Order details screen"],
};
