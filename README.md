# Personal website

- `npm run dev` opens the site at http://localhost:4321, including draft posts.
- `src/data/profile.ts` holds your name, email and the floating social buttons. Replace '#' with your link.
- `src/data/research.ts` holds your research and exhibits, shown on the home page under the intro.
- `src/data/resume.ts` holds your jobs (both the home page drop-downs and the resume), education and certifications.
- `src/pages/index.astro` holds the intro text on the home page.
- `src/content/blog/` holds blog posts. Copy the template there to start one.
- `npm run assets` remakes the resume PDF and link preview image. Run it after changing your resume.

Pushing to the `main` branch on GitHub publishes the site, once Pages is set to "GitHub Actions" in the repository settings. The repository must be named `<username>.github.io`. The site address is https://afzalurrahman.me (domain at GoDaddy, set in the Pages settings and `SITE_URL` in `.github/workflows/deploy.yml`).
