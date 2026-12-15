# Ahmeds Project Atlas

Build a professional developer portfolio website inspired by this reference design: https://youssefsalem.dev/en

I am a Flutter Developer. This is Phase 1 (Portfolio only). Phase 2 will be a Supabase-powered Admin Panel — so structure ALL content data (bio, skills, projects, etc.) in centralized data files (e.g., src/data/portfolio.ts) that can later be easily replaced with Supabase queries. Do NOT hardcode text inside components.

═══════════════════════════════════════
TECH STACK
═══════════════════════════════════════
- React + TypeScript + Vite
- Tailwind CSS
- Framer Motion (scroll animations, page transitions)
- React Router (for individual project detail pages)
- Lucide React for icons
- react-icons for tech logos (Flutter, Dart, Firebase, etc.)
- Prepare Supabase client setup file (empty for now — commented placeholders)

═══════════════════════════════════════
DESIGN SYSTEM
═══════════════════════════════════════
- Dark theme (background: near-black #0A0A0F with subtle gradients)
- Accent colors: Blue-to-purple gradient (#3B82F6 → #8B5CF6)
- Typography: Inter or Poppins for body, larger bold for headings
- Glassmorphism nav bar (backdrop-blur)
- Animated gradient background in Hero (particles or floating shapes)
- Smooth scroll behavior
- Fully responsive (mobile-first)
- Scroll-triggered animations (fade-up, stagger) using Framer Motion
- Hover effects on cards (lift, glow, border-gradient)
- Language toggle EN/AR in navbar (RTL support for Arabic) — prepare structure, English content only for now

═══════════════════════════════════════
DATA STRUCTURE (create src/data/portfolio.ts)
═══════════════════════════════════════
Export these typed objects:
- personalInfo: { name, title, shortBio, longBio, email, phone, location, cvUrl, profileImage }
- socials: array of { platform, url, icon }
- skills: array of { category, items: [{name, iconName}] }
- projects: array of { id, slug, name, tagline, description, longDescription, features[], techStack[], category, coverImage, screenshots[], videoUrl, githubUrl, liveUrl, featured }
- stats: array of { label, value } (e.g., "8+ Projects", "2+ Years Experience")

═══════════════════════════════════════
PAGES & ROUTES
═══════════════════════════════════════
1. "/"  → Main portfolio (all sections scrolling)
2. "/projects/:slug" → Individual project detail page (like https://youssefsalem.dev/en/projects/nokta-app)

═══════════════════════════════════════
NAVIGATION BAR (sticky, glassmorphism)
═══════════════════════════════════════
- Left: "AY" logo (gradient text) or "Ahmed Yousef"
- Center/Right: Home, About, Skills, Projects, Experience, Contact
- Right corner: Language switcher (EN/AR), CV download button (gradient)
- Mobile: Hamburger menu with slide-in drawer

═══════════════════════════════════════
SECTION 1 — HERO
═══════════════════════════════════════
Left side:
- Small badge: "Available for opportunities" (green dot pulse)
- H1: "Hi, I'm Ahmed Yousef" (gradient on name)
- Animated typewriter subtitle rotating: "Software Engineer" / "Flutter Developer" / "Mobile App Developer"
- Paragraph: "I'm a Computer Science graduate from Nile University specializing in Flutter mobile development. I turn designs into polished, responsive apps — built with clean architecture, BLoC, and offline-first patterns, and delivered through internships, freelance work, and apps published on Google Play & the App Store."
- Two buttons: 
    Primary "View My Work" (gradient) → scrolls to Projects
    Secondary "Download CV" (outlined) → downloads /cv.pdf
- Social icons row: GitHub, LinkedIn, Email

Right side:
- Circular profile photo with animated gradient ring/glow
- Placeholder path: /images/profile.jpg
- Floating tech-stack badges around it (Flutter, Dart, Firebase)

Background: animated particle/mesh gradient

═══════════════════════════════════════
SECTION 2 — ABOUT ME
═══════════════════════════════════════
Heading: "About Me" (with small gradient line accent)
Left: Secondary photo or illustration (placeholder /images/about.jpg)
Right: 
- Detailed paragraph (use longBio from data)
- Grid of 4 stat cards: "8+ Projects", "2+ Years Experience", "10+ Technologies", "Multiple Apps Published"
- Languages row with proficiency bars: Arabic (Native), English (Professional), German (Beginner)

═══════════════════════════════════════
SECTION 3 — SKILLS
═══════════════════════════════════════
Heading: "Skills & Technologies"
Category tabs or grouped cards for these categories (use my exact data below):

Mobile: Flutter, Responsive UI, Adaptive UI
Languages: Dart, Python, C++, Java, TypeScript, SQL
State Management: BLoC, Cubit, Provider, GetX
Architecture: Clean Architecture, SOLID, MVVM, Dependency Injection
Backend & APIs: REST APIs, Dio, JWT, OAuth, Google Sign-In
Firebase: Authentication, Firestore, Messaging, Crashlytics
Storage: SharedPreferences, Secure Storage, Hive, Supabase
Tools: Git, GitHub, GitHub Actions, Postman, VS Code, Cursor, Android Studio, Jira, Slack
Localization: Arabic/English, RTL/LTR, Material Design, Dark Mode
Design: Figma, Responsive UI, Animations, Stitch

Each skill = small card with icon (from react-icons) + name, hover glow effect. Grouped by category with category heading.

═══════════════════════════════════════
SECTION 4 — PROJECTS
═══════════════════════════════════════
Heading: "Featured Projects"
Filter tabs on top: All / Mobile / AI-ML / Backend
Grid: 3 columns desktop, 2 tablet, 1 mobile

Each project card:
- Cover image (placeholder)
- Category badge (top-left overlay)
- Project name
- Short tagline (1-2 lines)
- Tech stack chips (first 4, "+N more")
- Two buttons: "View Details" (→ /projects/:slug) and "GitHub"
- Hover: card lifts, gradient border glow, image zooms slightly

Include these 8 projects (all details in data file):

1. Flowery Store App (E-commerce) — https://github.com/AhmedYousef72/e_commerce_app
2. Flowery Rider App (Delivery Driver) — https://github.com/AhmedYousef72/flowery_rider_application
3. Todo App (Firebase Real-time) — https://github.com/AhmedYousef72/todo
4. Islami App (Quran, Hadith, Tasbeeh, Radio) — https://github.com/AhmedYousef72/Islami_App
5. Sportify - Court Reservation — https://github.com/AhmedYousef72/CourtReservation
6. E-Commerce Flutter App — https://github.com/AhmedYousef72/E_Commerce-App
7. Word Frequency Analyzer (Python CLI+GUI) — https://github.com/AhmedYousef72/Word-Frequency-Analyzer
8. EmoSense (Graduation Project - Multimodal AI Sentiment Analysis) — https://github.com/YoussefSalem582/Emosense-App (Video: https://www.youtube.com/watch?v=dENKfUHi_dg)

For each project, prepare the data structure with: name, tagline, longDescription, features array, techStack array, category, githubUrl, liveUrl/videoUrl, coverImage placeholder, screenshots array (empty for now — I will fill later).

═══════════════════════════════════════
SECTION 5 — INDIVIDUAL PROJECT DETAIL PAGE (/projects/:slug)
═══════════════════════════════════════
Layout must match: https://youssefsalem.dev/en/projects/osta-car-services-marketplace

Structure:
- Back button to /#projects
- Project title + tagline
- Hero cover image
- Two buttons: GitHub + Live Demo/Video
- Section "01 - Overview": long description
- Section "02 - The Problem": problem statement
- Section "03 - The Solution": solution + full tech stack chips
- Section "04 - Key Features": bullet list
- Section "05 - Screenshots": grid gallery of individual phone-mockup screens (with category labels like "Onboarding", "Home", "Cart" — exactly like the Onboarding image style I have)
- Section "06 - Video Demo": embedded YouTube/video player
- Prev / Next project navigation at bottom

═══════════════════════════════════════
SECTION 6 — EXPERIENCE / TIMELINE (on main page)
═══════════════════════════════════════
Vertical timeline showing education + internships (leave placeholder entries: "Nile University - BSc Computer Science", "Flutter Internship - Company Name" — I will edit later)

═══════════════════════════════════════
SECTION 7 — CONTACT
═══════════════════════════════════════
Heading: "Get In Touch"
Two columns:
Left: Contact info
- Email: ahmed.yf.el.sayed@gmail.com
- Phone: +20 106 403 8881
- Location: Egypt
- Social icons (GitHub, LinkedIn)

Right: Contact form
- Fields: Name, Email, Subject, Message
- Submit button (gradient)
- Form should call a placeholder function `submitContact()` (prepare for Supabase integration — comment TODO)
- Show success toast on submit

═══════════════════════════════════════
FOOTER
═══════════════════════════════════════
- Left: "Ahmed Yousef © 2025"
- Center: Quick nav links
- Right: Social icons + "Back to top" button
- Small line: "Built with React, TypeScript & Tailwind"

═══════════════════════════════════════
SUPABASE PREPARATION (for Phase 2)
═══════════════════════════════════════
Create these files (empty scaffolding with comments — no active connection yet):

1. src/lib/supabase.ts → Supabase client init (commented)
2. src/types/database.ts → Type definitions matching this future schema:

Tables to plan for (write them as comments in the file):
- profile (id, name, title, short_bio, long_bio, email, phone, location, cv_url, profile_image)
- socials (id, platform, url, icon, order)
- skills (id, category, name, icon, order)
- projects (id, slug, name, tagline, description, long_description, cover_image, video_url, github_url, live_url, category, featured, order)
- project_features (id, project_id, feature_text, order)
- project_tech (id, project_id, tech_name)
- project_screenshots (id, project_id, image_url, label, order)
- experience (id, title, company, start_date, end_date, description, order)
- stats (id, label, value, order)
- contact_messages (id, name, email, subject, message, created_at, is_read)

3. src/hooks/ → prepare empty hooks: useProfile.ts, useProjects.ts, useSkills.ts (return static data from portfolio.ts for now, but structured so we can swap to Supabase fetch later)

═══════════════════════════════════════
PERSONAL DATA TO INSERT INTO src/data/portfolio.ts
═══════════════════════════════════════
name: "Ahmed Yousef El Sayed"
title: "Software Engineer | Flutter Developer"
shortBio: "Flutter Developer crafting polished mobile apps with clean architecture."
longBio: [full paragraph from above]
email: "ahmed.yf.el.sayed@gmail.com"
phone: "+20 106 403 8881"
location: "Egypt"
github: "https://github.com/AhmedYousef72"
linkedin: "https://www.linkedin.com/in/ahmed-youssef-2b0239227/"

═══════════════════════════════════════
IMAGE PLACEHOLDERS
═══════════════════════════════════════
Use placeholder image paths and clearly log in console which images I need to upload. Structure:
/public/images/profile.jpg
/public/images/about.jpg
/public/images/projects/[project-slug]/cover.jpg
/public/images/projects/[project-slug]/screens/01-onboarding.jpg (etc.)
/public/cv.pdf

Show a small "IMAGE PLACEHOLDER" label on each unfilled image in dev mode.

═══════════════════════════════════════
DELIVERABLE
═══════════════════════════════════════
A fully working, animated, responsive portfolio matching Youssef's style but with MY data, MY projects, and structured so I can:
1. Easily add my images by dropping them in /public/images/
2. Easily connect Supabase in Phase 2 without refactoring
3. Build an Admin Panel in Phase 3 that writes to the same Supabase tables

Do NOT ask me for images or content now — use the data above and placeholders for images. Focus on structure, design, and animations matching the reference.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/8087db8d-b8ef-462d-b8a6-289f315d368c).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
