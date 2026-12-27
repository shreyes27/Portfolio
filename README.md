# Shreyes Kanchan | Full-Stack AI Engineer

**[View my portfolio ↗](https://shreyeskanchan.vercel.app/)**

I’m a Full-Stack AI Engineer based in Kanpur. I build tools that help developers find their way through unfamiliar codebases. I care deeply about UI/UX, and I enjoy working through both sides of a project: how the system arrives at an answer and how someone finds that answer on screen.

This repository contains the React source for my personal portfolio, including project walkthroughs, screenshot galleries, practical work, and my experience and education.

## Featured projects

### AI Codebase Onboarder

A developer can paste a public GitHub repository URL and get an onboarding guide covering entry points, modules, and execution flow. The pipeline selects source files for the language model, then checks that the paths mentioned in the guide exist in the repository.

In a benchmark on the React repository, the pipeline scanned **7,213 files**, identified **4,897 relevant files**, and selected **up to 40** for model context. Validation reduced unsupported path references from **6 to 0** in the tested output.

[Live demo](https://ai-codebase-onboarder.vercel.app/) · [Source code](https://github.com/shreyes27/ai-codebase-onboarder)

### GitNexus

A GitHub repository analysis dashboard and local Model Context Protocol (MCP) server. Developers can explore reports in the dashboard, while coding assistants can run the same analyses through six read-only tools covering repository health, duplicate issues, commit impact, CI failures, pull request reviews, and contributor activity.

[Live dashboard](https://gitnexus-delta.vercel.app/) · [Source code](https://github.com/shreyes27/GitNexus)

## Practical work

**Excel Product Catalogue Automation** reconciles supplier delivery records with an existing catalogue when the files lack a shared item code. It checks product names, units, and pack sizes before applying price and stock updates. Ambiguous matches go into a review report.

In the assignment dataset, the workflow compared **9 supplier records** against **814 catalogue entries**. It matched 3 automatically, flagged 2 for review, and recorded 4 as unmatched.

## Portfolio stack

| Technology | Role |
| --- | --- |
| React and JavaScript | Page sections, navigation, theme state, and gallery controls |
| CSS | Responsive layouts, portrait styling, and light and dark themes |
| Framer Motion | Scroll reveals, project metrics, and gallery transitions |
| Simple Icons | Technology and GitHub icons |
| Vite | Local development server and production build |
| Vercel | Production hosting at [shreyeskanchan.vercel.app](https://shreyeskanchan.vercel.app/) |

## Run locally

With Node.js and npm installed, run:

```powershell
git clone https://github.com/shreyes27/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open the local URL printed by Vite.

To test the production build locally:

```powershell
npm run build
npm run preview
```

## Where to edit

| Path | Contents |
| --- | --- |
| `src/App.jsx` | Page composition and section order |
| `src/layers/` | Top section, Projects, Practical Work, Skills, Experience & Education, About, and Contact |
| `src/layers/02-projects/projects.js` | Featured project descriptions, metrics, screenshot order, and links |
| `src/styles/` | Shared styles and theme variables |
| `public/projects/` | Project screenshots served by the galleries |

To add a gallery image, place it in `public/projects/` and add its path to the relevant project’s `images` array. For example, `public/projects/dashboard.webp` is referenced as `projects/dashboard.webp`. Array order determines gallery order.

## Deployment

The production site is hosted on Vercel from the `main` branch.

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Project root | `./` |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |

## Contact

[Portfolio](https://shreyeskanchan.vercel.app/) · [GitHub](https://github.com/shreyes27) · [Email](mailto:shreyes828@gmail.com)