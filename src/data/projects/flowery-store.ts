import type { Project } from "../types";

const appGroup = "Running app: screens I built";
const designGroup = "UI design (provided by the Elevate training)";

export const floweryStore: Project = {
  id: "1", slug: "flowery-store", name: "Flowery Store App",
  tagline: "The customer app of the Flowery flower-shop system, built by a team.",
  description: "A team-built Flutter app for a flower shop: browse by category and occasion, search products, and manage orders and notifications.",
  longDescription: "Flowery Store is the customer app of the Flowery flower-shop system. Users browse products by category and occasion, search the catalog, use a cart and checkout flow, and follow their orders and notifications, in English and Arabic. This was a team project built in my Elevate training, and my own parts are listed under My role.",
  problem: "", solution: "",
  role: "Team project. I built the screens listed below, each with unit tests. The other screens and features were built by my teammates.",
  features: ["Browse products by category and by occasion", "Real-time product search", "Shopping cart and checkout flow", "Orders screen with Active and Completed tabs", "Notifications screen with read and unread state", "English and Arabic localization"],
  techStack: ["Flutter", "Dart", "BLoC / Cubit", "Retrofit", "injectable", "Firebase", "Localization"],
  techGroups: [
    { group: "Languages and platform", items: ["Dart", "Flutter"] },
    { group: "Architecture and state", items: ["Clean Architecture (presentation / domain / data)", "BLoC / Cubit", "injectable"] },
    { group: "Data and backend", items: ["Retrofit", "JSON serialization", "Cloud Firestore for live order tracking"] },
    { group: "Quality", items: ["Unit tests for the screens I built"] },
  ],
  category: "Mobile",
  coverImage: "/projects/flowery-store/cover.webp",
  screenshots: [
    { imageUrl: "/projects/flowery-store/app-occasion.webp", label: "Occasion screen with tabs and filtered products", group: appGroup },
    { imageUrl: "/projects/flowery-store/app-search.webp", label: "Real-time search: results and empty state", group: appGroup },
    { imageUrl: "/projects/flowery-store/app-orders-notifications.webp", label: "Orders and notifications", group: appGroup },
    { imageUrl: "/projects/flowery-store/onboarding.webp", label: "Login, sign up and forgot password", group: designGroup },
    { imageUrl: "/projects/flowery-store/shopping.webp", label: "Home, product details and cart", group: designGroup },
    { imageUrl: "/projects/flowery-store/checkout-delivery.webp", label: "Checkout and delivery tracking", group: designGroup },
    { imageUrl: "/projects/flowery-store/profile-notifications.webp", label: "Profile and notifications", group: designGroup },
  ],
  videoUrl: "",
  githubUrl: "https://github.com/IslamRamzy444/flowery_store_app", liveUrl: "", featured: true,
  links: [
    { label: "Team repository", url: "https://github.com/IslamRamzy444/flowery_store_app" },
    { label: "My repository (README and screens)", url: "https://github.com/AhmedYousef72/e_commerce_app" },
  ],
  status: "Team",
  contribution: ["Occasion screen: tabs loaded from the API, products filtered per occasion (PR #7)", "Real-time product search (PR #35)", "Orders screen with Active and Completed tabs (PR #39)", "Notifications screen (PR #41)"],
};
