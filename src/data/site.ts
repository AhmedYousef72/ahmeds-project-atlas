export const navItems = [
  { key: "work", href: "#work" },
  { key: "about", href: "#about" },
  { key: "experience", href: "#experience" },
  { key: "certificates", href: "#certificates" },
  { key: "contact", href: "#contact" },
] as const;
export type NavKey = (typeof navItems)[number]["key"];
