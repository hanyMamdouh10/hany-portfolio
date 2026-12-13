# Hany Mamdouh: Portfolio

**Live site: https://hanymamdouh10.github.io/hany-portfolio/**

A Next.js portfolio for a Cloud & Infrastructure Engineer, built around one idea: instead of describing systems in bullet points, let a visitor run them. Three interactive simulators (zero-trust subnet isolation, an AI CLI guardrail, an egress-isolated container stack) sit next to the hardening scripts and Docker configs they come from.

## Sections

- **Hero and stack strip**: current focus and tooling at a glance.
- **Approach**: multi-cloud and hybrid design, trade-offs, enterprise Linux and containers, security by design.
- **Live system simulators**: NovaTech policy drift, NovaShell guardrail checks, SmartPDF egress isolation, each with a trade-off panel and a link to the real config.
- **Projects**: NovaTech Solutions, NovaShell, SmartPDF.
- **Training and education**: NTI Cloud Solutions Architect program, CCNA, cloud and network security training, degree.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4, lucide-react
- Security headers in `next.config.ts` (CSP, HSTS, frame options, referrer policy, permissions policy)
- Static export, deployed to GitHub Pages

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build and deploy

```bash
npm run build
```

`.github/workflows/deploy-pages.yml` builds the site and publishes it to GitHub Pages on every push to `main`. `scripts/prepare-pages-build.mjs` prepares the static export for the Pages subpath.

## Layout

```
src/app/          pages, layout and metadata
src/components/   sections and interactive simulators
src/data/         project and training content
public/           images and static assets
scripts/          Pages build preparation
Containerfile     multi-stage Node 20 Alpine image (npm start on port 3000)
```

## Links

- Live site: https://hanymamdouh10.github.io/hany-portfolio/
- Projects: [NovaTech](https://github.com/hanyMamdouh10/novatech-enterprise-infrastructure) · [NovaShell](https://github.com/hanyMamdouh10/novashell) · [SmartPDF](https://github.com/hanyMamdouh10/Final-Project)
- Contact: hanymmdouh55@gmail.com
