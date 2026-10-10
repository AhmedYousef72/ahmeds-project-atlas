/**
 * Content barrel. Each data set lives in its own file:
 *   types.ts · profile.ts · skills.ts · experience.ts · certificates.ts
 *   site.ts (nav, filters, roles) · ui-copy.ts · projects/<slug>.ts
 * Phase 2 swaps these modules for Lovable Cloud queries.
 */
export * from "./types";
export * from "./profile";
export * from "./skills";
export * from "./experience";
export * from "./certificates";
export * from "./site";
export * from "./ui-copy";
export * from "./projects";
