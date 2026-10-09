# Finalize Portfolio: Real Assets, then Lovable Cloud

Recommended order: add your real images and CV first, then enable Lovable Cloud. That way the database is filled with your final file links instead of placeholders.

## Step 1 — You upload your files in chat
- Use the + button in the chat and choose Attach. You can drag files in too. Each message takes up to 10 files, max 20MB each.
- Name each file so I know where it goes, for example `flowery-store-cover.png`, `flowery-store-home.png`, `profile.jpg`, `cv.pdf`. Or write a short note like "these 3 are Flowery Rider screens".
- You can send several messages in a row. I'll collect them all.

## Step 2 — I connect the files to the site
- I store each image and your CV on Lovable's fast file hosting and link them in the portfolio content.
- I set each project's cover and screenshots, with labels such as Onboarding, Home and Cart.
- A project with no screenshots hides that section, so you never see empty boxes.
- A missing image shows a neat placeholder, never a broken image icon.
- The Download CV button downloads your real CV.

## Step 3 — Check everything
- I test on desktop and mobile: your profile photo, project covers, case-study pages, the CV download and the menu.

## Step 4 — Enable Lovable Cloud (database)
- I turn on Cloud and create tables for your profile, social links, skills, projects (with features, tech and screenshots), experience, stats and contact messages.
- I fill the tables with your current content, so nothing changes visually.
- I switch the site to read its content from the database.
- The contact form saves real messages. Only an admin can read them.
- This sets up Phase 3, the Admin Panel, where you edit everything without code.

## Technical details
- Assets are uploaded via `lovable-assets` from the chat uploads, and the `.asset.json` URLs go into `src/data/portfolio.ts`.
- Cloud: a migration with schema, RLS (public read for content, public insert-only for contact_messages) and seed INSERTs. The hooks swap to query loaders and `submitContact` inserts into `contact_messages`.
