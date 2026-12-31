import type { Project } from "../types";

export const ecommerceFlutter: Project = {
  id: "6", slug: "ecommerce-flutter", name: "E-Commerce Flutter App",
  tagline: "A shopping app UI with sign-in, product browsing, cart and a card checkout form.",
  description: "My graduation project for the Orange Digital Center Flutter course: onboarding, authentication screens, product browsing, cart and a card checkout form.",
  longDescription: "A modular shopping app built on my own as the graduation project of the Orange Digital Center Flutter course, where I learned BLoC, Cubit and Clean Architecture. It covers the onboarding flow, login, registration, password reset and OTP screens, product browsing and selection with quantity, a cart, and a credit-card checkout form. It is a UI and state-management project: the checkout is a form screen, not a real payment.",
  problem: "", solution: "",
  role: "Solo project, my graduation project for the Orange Digital Center Flutter course. I built all screens, the reusable widgets and the BLoC state management myself.",
  features: ["Splash and onboarding screens", "Login, register, password reset and OTP verification screens", "Product list and product selection with quantity", "Cart with selected items, prices and totals", "Credit-card checkout form (UI only)", "Reusable buttons, text fields and modals", "Central colors and text styles"],
  techStack: ["Flutter", "Dart", "BLoC", "Equatable", "Google Fonts", "SVG assets"],
  techGroups: [
    { group: "Languages and platform", items: ["Dart", "Flutter"] },
    { group: "State", items: ["BLoC", "Equatable"] },
    { group: "UI", items: ["Google Fonts", "flutter_svg", "Reusable widgets"] },
  ],
  category: "Mobile", coverImage: "", screenshots: [], videoUrl: "",
  githubUrl: "https://github.com/AhmedYousef72/E_Commerce-App", liveUrl: "", featured: true,
  status: "Solo",
};
