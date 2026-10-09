# Add Real Photo, CV, Islami Cover and Certificates

## What you will see
- **Profile photo**: your photo goes in the round hero frame and the About section, cropped around your face.
- **Download CV**: the button downloads `Resume_FV.pdf`, saved as "Ahmed-Yousef-CV.pdf".
- **Islami App**: the splash mockup becomes the Islami project card cover and the top image on its case-study page. This is the sample of how every project will look. The other projects keep their neat placeholders until you send their images.
- **Screenshots**: a project with no screenshots hides the Screenshots section, so you won't see empty boxes.

## New Certificates section (like Youssef's site)
- **Home page**: a "Certificates" section after Experience with the 3 newest certificates and a "View all certificates" link. "Certificates" is added to the top menu.
- **New `/certificates` page**: a header, filter tabs by provider (All, NTI, Orange, Elevate, Other) and a grid of cards.
- **Each card shows**: a preview of the first page, the certificate title, the provider, the date and a "View certificate" button that opens the PDF in a new tab.
- **Content**: I read the 3 certificate PDFs (Elevate, NTI/Orange, and the Arabic career-planning course) to fill in the title, provider and date. If something isn't printed on a certificate, I'll mark it so you can correct it.
- All certificate text lives in the same content file, ready to move into the database later.

## Check
- I test on desktop and mobile: the photo, Islami cover, CV download, the certificates page and how the PDFs open.

## Technical details
- Upload the photo, the Islami PNG, the CV and the certificate PDFs with `lovable-assets`. Pointers live in `src/assets/` and their URLs go into `src/data/portfolio.ts`.
- For each certificate, render page 1 to a JPG thumbnail in /tmp using pdftoppm, then upload it as an asset.
- Add a `Certificate` type and `certificates[]` to `portfolio.ts`, plus `uiCopy` strings, a nav item and a `src/routes/certificates.tsx` route with head metadata.
- Add a `certificates` row type to `src/types/database.ts` for Phase 2.
- In `ProjectDetailPage`, render the Screenshots section only when it has screenshots.
