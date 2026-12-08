# Manifest

Manifest is a three-page manifestation practice: **Sound → Affirm → Align**.
Choose an intention and a browser-generated soundscape, move through calm,
spiritual affirmations, visualization, gratitude, and a four-phrase
Ho'oponopono-inspired reflection, then shape an optional action for daily life.

The experience is designed around the user's own beliefs and wording. Sound,
visualization, and frequency language are presented as personal practices that
support focus, intention, and reflection; outcomes unfold through individual
circumstances and action. Health content supports reflection alongside guidance
from a qualified care professional.

## The journey

1. **Sound** — choose soulful tones, an ocean-like soundscape, or a forest
   ambience with synthesized birdlike calls; then choose money, health, love,
   purpose, confidence, or peace as an intention.
2. **Affirm** — move through calm, spiritual identity, and intention statements,
   followed by a guided visualization, gratitude, and the four phrases:
   “I'm sorry. Please forgive me. Thank you. I love you.”
3. **Align** — optionally write a practical next step, record what you noticed,
   and save a mood check-in. Review saved practices, mark actions complete, or
   export and clear your local data.

The soundscapes are synthesized in the browser with the Web Audio API. Audio
starts after the user presses the play or begin button. The four phrases are
offered as a personal reflection inspired by the user's wording.

## Design and research notes

The practice pairs desired outcomes with concrete action and leaves room for
statements to feel personal and believable. This approach is informed by:

- Oettingen & Mayer, “The motivating function of thinking about the future:
  Expectations versus fantasies,” *Journal of Personality and Social
  Psychology* (2002). [DOI: 10.1037/0022-3514.83.5.1198](https://doi.org/10.1037/0022-3514.83.5.1198)
- Wood, Perunovic & Lee, “Positive self-statements: Power for some, peril for
  others,” *Psychological Science* (2009).
  [DOI: 10.1111/j.1467-9280.2009.02370.x](https://doi.org/10.1111/j.1467-9280.2009.02370.x)
- Wang, Wang & Gai, “A Meta-Analysis of the Effects of Mental Contrasting With
  Implementation Intentions on Goal Attainment,” *Frontiers in Psychology*
  (2021). [DOI: 10.3389/fpsyg.2021.565202](https://doi.org/10.3389/fpsyg.2021.565202)

These sources inform the product's reflective structure. Wealth, health, and
other outcomes also involve individual circumstances, support, and action.

## Privacy

Journey drafts, saved practices, and settings are stored in local storage in the
current browser profile. This is local to the device and browser; anyone with
access to that profile can view the entries. The app stores data locally in this
browser profile. Use the export control to keep a backup and the clear-data
control to remove entries from this browser.

## Run locally

```sh
npm ci
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`.

## GitHub Pages

The site is configured for
`https://iamkamlesh18.github.io/manifestation/`. The GitHub Actions workflow in
`.github/workflows/deploy.yml` builds and deploys after each push to `main` and
can also be started manually. In repository settings, choose **Pages → Build
and deployment → Source → GitHub Actions**.

The Vite base path and hash-based routing support GitHub Pages project URLs.
