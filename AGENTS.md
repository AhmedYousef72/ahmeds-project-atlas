<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Content data lives in `src/data/`, one file per data set (profile, skills, experience, certificates, site, ui-copy, types), with one file per project in `src/data/projects/` and their order set in `projects/index.ts`. `portfolio.ts` re-exports everything. Why: each data set maps to its own future Cloud table and is easy to find.
- Uploaded media are CDN pointers in `src/assets/<area>/` (profile, certificates, projects/<slug>). Why: keeps binaries out of the repo.
