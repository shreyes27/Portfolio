# Shreyes Kanchan · Full-Stack AI Engineer

I build AI developer tools that help people find their way through unfamiliar codebases. My work spans repository analysis, LLM integration, API design, and the interfaces that bring those systems together.

This repository contains my personal portfolio, built with React and Vite. It includes project walkthroughs with screenshots and live demos, practical automation work, and my background in Computer Science and Engineering (AI) at UIET, CSJMU Kanpur.

[Featured projects](#featured-projects) · [Practical work](#practical-work) · [Run locally](#run-locally) · [Maintenance guide](#maintenance-guide) · [Contact](#contact)

## Featured projects

### AI Codebase Onboarder

AI Codebase Onboarder takes a public GitHub repository and generates a guide to its entry points, modules, and execution flow. The main engineering challenge was deciding which files to give the language model while retaining enough context to explain how the project works.

| React repository benchmark | Result |
| --- | ---: |
| Files scanned | 7,213 |
| Relevant files identified | 4,897 |
| Maximum files selected for model context | 40 |
| Clone time before and after optimization | 82.85 s → 7.48 s |
| Unsupported path references before and after validation | 6 → 0 |

The pipeline validates generated file references against the repository. It supports Groq for cloud inference, Ollama for local inference, and Gemini as an alternative provider.

[Open live demo](https://ai-codebase-onboarder.vercel.app/) · [View source code](https://github.com/shreyes27/ai-codebase-onboarder)

### GitNexus

GitNexus provides two ways to inspect a GitHub repository. Developers can explore reports in a web dashboard, and coding assistants can access the same analysis services through a local Model Context Protocol (MCP) server.

Its six read-only tools cover repository health, duplicate issues, commit impact, CI failures, pull request reviews, and contributor activity. The backend uses FastAPI and FastMCP, with GitHub REST API integration, Firebase authentication, and user-scoped report storage.

[Open live dashboard](https://gitnexus-delta.vercel.app/) · [View source code](https://github.com/shreyes27/Gitnexus)

## Practical work

**Excel Product Catalogue Automation** matches supplier delivery records to catalogue items when the supplier sheet lacks a shared item code. It compares product names, units, and pack sizes before updating prices and stock. Ambiguous and unmatched records go into a review report.

In the assignment dataset, the workflow checked **9 supplier records against 814 catalogue entries**. Three records matched automatically, two needed manual review, and four had no suitable match.

## Portfolio stack

| Technology | Use in this repository |
| --- | --- |
| React and JavaScript | Page sections, navigation, theme state, and gallery controls |
| Vite | Local development server and production build |
| CSS | Responsive layouts, section styling, and light and dark themes |
| Framer Motion | Viewport reveals, animated project metrics, and screenshot transitions |
| Simple Icons | Technology logos in the skills section and project links |

## Run locally

Install Node.js and npm, then run these commands in PowerShell:

```powershell
git clone https://github.com/shreyes27/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open the local URL printed by Vite. `npm ci` installs the dependency versions recorded in `package-lock.json`.

### Preview the production build

```powershell
npm run build
npm run preview
```

Vite writes the production site to `dist/`. Open the preview URL to check the built version before deployment.

## Maintenance guide

The page is organized into seven layers under `src/layers/`. Each layer owns its section components and styling, while `src/App.jsx` controls the page order.

| Layer | What to edit here |
| --- | --- |
| Top | Navbar, theme toggle, hero introduction, and profile portrait |
| Projects | Featured case studies, screenshot galleries, benchmarks, and demo links |
| Practical Work | Excel automation walkthrough |
| Skills | Skill groups, technology names, and available logos |
| Experience & Education | Internship and degree entries, dates, and timeline styling |
| About | Personal background and approach to engineering and UI/UX |
| Contact | Contact details, social links, and footer |

### Update a featured project

1. Open `src/layers/02-projects/projects.js`.
2. Update the project’s summary, engineering decisions, evidence, statistics, tags, or links.
3. Place new gallery images in `public/projects/`.
4. Add each image path to the project’s `images` array in display order. For example, `public/projects/dashboard.webp` is referenced as `projects/dashboard.webp`.
5. Run the production preview and check that the gallery arrows, image indicators, and external links work.

### Deployment settings

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Project root | Repository root (`./`) |
| Build command | `npm run build` |
| Output directory | `dist` |

Before publishing an update, check both themes, mobile navigation, project screenshots, and the Experience and Education anchor links in the production preview.

## Contact

**Shreyes Kanchan** · Kanpur, India  
[GitHub](https://github.com/shreyes27) · [Email](mailto:shreyes828@gmail.com)