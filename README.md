# Shreyes Kanchan — Portfolio

A local, responsive React + Vite portfolio built with JavaScript and plain CSS.

## Start locally

In Windows PowerShell, from this folder:

```powershell
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`). For a production build, run `npm run build`; to serve that build locally, run `npm run preview`.

## Handoff for Astra High

- Replace or extend [HeroVisual.jsx](src/layers/01-top/HeroVisual.jsx) with the final hero art. Direction: an asymmetrical glass-and-metal sculpture with thin blueprint lines and a one-time SK monogram reveal. Use smoked glass with an indigo edge in dark mode and frosted glass with cobalt details in light mode. After the reveal, settle into subtle reflections while the name and CTAs stay visible. Keep the concept free of cats and vortexes. Leave WebGL and final animation to Astra High.
- Theme colors, surfaces, spacing, radii, and layout width live in [tokens.css](src/styles/tokens.css). Shared layout and responsive rules live in [globals.css](src/styles/globals.css).
- Personal details and résumé availability live in [profile.js](src/data/profile.js).
- Skill marks are bundled from `simple-icons`; labels remain visible when a concept has no suitable logo.
- Contact cards use Email and GitHub from `profile.js`. Add real `linkedin` and `phone` values there to activate those cards; missing values stay non-clickable.

## Where to edit

| Layer folder | Responsibility |
| --- | --- |
| `src/layers/01-top/` | Navbar, hero, portrait, and their styles |
| `src/layers/02-projects/` | Featured project cards and editable project data |
| `src/layers/03-practical-work/` | Excel Automation section and editable data |
| `src/layers/04-skills/` | Skills section, logos, and editable skill data |
| `src/layers/05-experience/` | Internship and education timeline |
| `src/layers/06-about/` | Personal introduction and design principles |
| `src/layers/07-contact/` | Contact cards and footer |

## Résumé

No résumé PDF was present in the workspace. Add it as `public/Shreyes-Kanchan-Resume.pdf`, then set `resumeAvailable: true` in `src/data/profile.js` to show the navbar and hero links. There is no LinkedIn profile URL, mobile number, or Excel Automation project URL in the workspace, so those links are not activated.
