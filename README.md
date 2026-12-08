# Manifest

A calm, responsive reflection and action app built with React, Vite, and Recharts.
Each short session can connect a goal, affirmative wording, focused thought,
visualization, gratitude, an optional next step, and a note about what the user
noticed or learned.

## Privacy and product behavior

The app opens directly in the browser. Goals, sessions, mood check-ins, and
preferences live in browser local storage on the current device. Anyone using that
browser profile can view the entries. Export or clear local data in Settings.

The default currency for new money goals is INR; USD, EUR, and GBP are also
available. Each saved amount keeps its selected currency. Affirmations support
reflection and intentional action; outcomes also involve circumstances, timing, and
other people. For health decisions, guidance from a qualified professional can offer
personalized support.

## Pages

- **Today** — optional mood check-in, editable affirmation, reflection prompt, and
  optional action in 2, 5, or 10 minutes.
- **Goals** — reason, optional target date, next step, and completion status.
- **Affirmation library** — filter by theme, stretch level, and tone; favorite or hide
  statements and choose one for Today.
- **Evidence** — return to actions and record what happened or what was learned.
- **Rituals**, **Thought practice**, **Insights**, and **Settings** support the rest of the
  reflection-to-action journey.

## Run locally

```sh
npm ci
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`.

## GitHub Pages

The site is configured for the project URL `https://iamkamlesh18.github.io/manifestation/`.
The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys on
every push to `main` (and can also be started manually). In the repository settings,
set **Pages → Build and deployment → Source** to **GitHub Actions**.

Navigation uses hash-based routes for reliable GitHub Pages routing.
