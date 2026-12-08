# Manifest

A calm, responsive reflection and action app built with React, Vite, and Recharts.
Each short session can connect a goal, affirmative wording, focused thought,
visualization, gratitude, an optional next step, and a note about what the user
noticed or learned.

## Privacy and product behavior

The app does not require an account. Goals, sessions, mood check-ins, and preferences
are stored in the current browser's local storage and are not sent to a server. Local
browser storage is not encrypted; anyone with access to the browser profile may be
able to view it. Users can export or clear local data in Settings.

The default currency for new money goals is INR; USD, EUR, and GBP are also
available. Currency changes do not convert saved amounts, and affirmations do not
promise outcomes.
Health-related reflection includes a reminder that it is not medical advice.

## Pages

- **Today** — optional mood check-in, editable affirmation, reflection prompt, and
  optional action in 2, 5, or 10 minutes.
- **Goals** — reason, optional target date, next step, and completion status.
- **Affirmation library** — filter by theme, stretch level, and tone; favorite or hide
  statements and choose one for Today.
- **Evidence** — return to actions and record what happened or what was learned.
- **Rituals**, **Block helper**, **Insights**, and **Settings** support the rest of the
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

Navigation uses hash-based routes so direct navigation works on GitHub Pages without
requiring server-side rewrite rules.
