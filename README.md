# Personal website

- `npm run dev` opens the site at http://localhost:4321, including draft posts.
- `src/data/profile.ts` holds your name, headline, email and links.
- `src/data/resume.ts` holds your jobs, education and certifications.
- `src/pages/` holds the text of the Home, Research and About pages.
- `src/content/blog/` holds blog posts. Copy the template there to start one.
- `npm run assets` remakes the resume PDF and link preview image. Run it after changing your resume.

Pushing to the `main` branch on GitHub publishes the site, once Pages is set to "GitHub Actions" in the repository settings. The repository must be named `<username>.github.io`.
