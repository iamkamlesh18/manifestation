# Manifest

Manifest is a complete, three-page manifestation practice: **Arrive → Become
→ Align**. Every affirmation, visualization, gratitude passage, and next step is
ready to experience. The journey uses selections and guided content, with no
journaling or write-in prompts.

## The guided sequence

1. **Arrive** — choose soulful tones, an ocean soundscape, or a jungle dawn;
   then select abundance, vitality, love, purpose, confidence, or inner peace.
2. **Become** — begin with gratitude, settle into calm, affirm Paramshiva and
   the chosen intention, see a first-person present-tense visualization, and
   feel the selected inner frequency.
3. **Align** — give thanks to the universe and God, read the four supplied
   Ho'oponopono phrases, and carry a complete intention-specific action into
   daily life.

For abundance, the affirmation is: “I am thankful to the universe and God that
I am earning lakhs of rupees every month.” The visualizations use first-person
present-tense language, helping the practice move from words to a scene, a
feeling, gratitude, and an aligned action.

The soundscapes are synthesized in the browser with the Web Audio API. The
frequency visual is an animated representation of the feeling named in the
practice. Health content supports reflection alongside guidance from a
qualified care professional.

## Design and research notes

The visual system pairs Cormorant Garamond with Manrope, a warm paper palette,
forest-green panels, responsive editorial layouts, and reduced-motion support.
The practice pairs intention with action and lets statements feel personal and
believable. This structure is informed by:

- Oettingen & Mayer, “The motivating function of thinking about the future:
  Expectations versus fantasies,” *Journal of Personality and Social
  Psychology* (2002). [DOI: 10.1037/0022-3514.83.5.1198](https://doi.org/10.1037/0022-3514.83.5.1198)
- Wood, Perunovic & Lee, “Positive self-statements: Power for some, peril for
  others,” *Psychological Science* (2009).
  [DOI: 10.1111/j.1467-9280.2009.02370.x](https://doi.org/10.1111/j.1467-9280.2009.02370.x)
- Wang, Wang & Gai, “A Meta-Analysis of the Effects of Mental Contrasting With
  Implementation Intentions on Goal Attainment,” *Frontiers in Psychology*
  (2021). [DOI: 10.3389/fpsyg.2021.565202](https://doi.org/10.3389/fpsyg.2021.565202)

These sources inform the reflective design. Wealth, health, and other outcomes
also involve individual circumstances, support, and action.

## Privacy

Completed practices and preferences are stored in local storage in the current
browser profile. Anyone with access to that profile can view the entries.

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
