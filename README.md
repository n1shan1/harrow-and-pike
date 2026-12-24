# Harrow & Pike Roofing

A website for a roofing company that explains the roof before it asks for the job. A homeowner checks the service area, sees what a roof is made of, and requests an inspection in three short steps.

**Live:** https://harrow.nishantdev.online. The form there checks the answers, saves nothing and says so, because the dashboard isn’t online yet.

**Concept project.** The company is invented, the phone number is not real, and every picture was made on a computer. There are no reviews, license numbers or awards. On a client's site, the verified ones would go in those places.

Built with Next.js 16 (App Router), React 19, TypeScript, plain CSS and Zod.

## Run it

You need Node.js 24 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3006. No settings are needed. Without them, the form checks the answers, saves nothing and says so.

### Connect it to the owner dashboard

Requests can go to [the owner dashboard](https://github.com/n1shan1/sunup) or to Docket. Both accept the same format. Copy `.env.example` to `.env.local` and fill in:

| Setting | Value on this machine |
|---|---|
| `LEADS_URL` | `http://localhost:3007/api/enquiries` |
| `LEADS_FORM_ID` | `00000000-0000-4000-8000-000000000008` |
| `DASHBOARD_URL` | `http://localhost:3007` |
| `LEADS_KEY` | Optional here. Use it in production: 24 characters or more, the same value as `WEBSITE_KEY` in the dashboard |

## Check it

```bash
npm run typecheck
npm run lint
npm test
npx playwright install chromium-headless-shell
npm run test:e2e
```

- `npm test` checks the rules of the form, what is sent to the lead system and what happens when it fails, and the content: no claims a made-up company can't make, no garbled characters, a picture behind every address.
- `npm run test:e2e` builds the site and tests it in a browser: every page at 360, 768 and 1440 pixels with an accessibility check, every link, the form by mouse, by keyboard, without JavaScript and with a failing lead system, and the scroll animation with and without reduced motion.

GitHub runs all of these on every push to `main`.

## A two-minute tour

1. **Home.** Drag the handle on the picture of the storm-damaged roof, or focus it and use the arrow keys.
2. **Replacement.** Scroll through "The six layers we build". The roof is built from the boards to the ridge, one layer for each paragraph.
3. **Service area.** Type 43017, then 90210.
4. **Request an inspection.** Go to the last step, press the browser's back button, and reload. The answers are still there.
5. **Send it.** With the dashboard connected, the last page links to the request in your own demo.

## Decisions

- **The roof is the one bold idea.** Headline text follows the slope of the roof beside it, and one roof is taken apart layer by layer. Layout, type and motion around it stay quiet.
- **The pictures are drawn from code, not by an image model and not bought.** A small path tracer in `render/` draws roofs from code, so slate, copper and flashing sit where they would on a real roof. Before and after are the same roof, seen from the same place. Making all of them takes about 20 minutes on an Apple M2.
- **Plain CSS.** The site has a few elements that repeat, so one stylesheet (`src/app/globals.css`) is shorter than utility classes would be.
- **The scroll animation is CSS only.** It uses view timelines, so it adds no script and never takes over scrolling. Browsers without them, and people who ask for less motion, see the finished roof and a normal list.
- **The form works without JavaScript.** Then it is one long page. The same server function checks both.
- **One request, however often it is sent.** Each form carries its own number. Clicking twice, or trying again after a timeout, saves it once.
- **An error never loses an answer.** If the lead system fails, the page says that nothing was saved and shows the phone number. Answers also survive a reload: they stay in the browser tab until the request is sent.
- **No structured data for a local business.** Search engines would take it for a real company.

## Speed

Measured with Lighthouse on 24 December 2026, on this production build and one computer, with Lighthouse's own slow phone and connection. The home page is the middle one of three runs, the others are single runs.

| Page | Performance | Accessibility | Best practices | SEO | Largest picture or text appears |
|---|---|---|---|---|---|
| Home | 100 | 100 | 100 | 100 | 1.7 s |
| Roof replacement | 100 | 100 | 100 | 100 | 1.4 s |
| Request an inspection | 100 | 100 | 100 | 100 | 0.8 s |

Nothing moves while the pages load (layout shift 0). An earlier single run of the home page gave 95 and 2.4 s. The live site gave 100 in all four categories on the same three pages, with 0.9 to 1.2 s. These are tests, not measurements of real visitors.

## Put it online

It runs on Vercel at https://harrow.nishantdev.online. `SITE_URL` holds that address. Any other host that runs Next.js will do too: import the repository and deploy it. Without settings, the form saves nothing and says so. To receive requests, add the four settings above, with a dashboard that is online. Set `SITE_URL` again if the address changes.

## Make the pictures again

```bash
cd render
npm install
npm run all
```

It needs `cwebp` (`brew install webp`) and a graphics card. `scenes.js` holds the roofs, `lib.js` the materials and `all.sh` the camera for each picture. The site itself needs none of this.

`npm run assets` makes the screenshots and the recording in `docs/`. Run it against a production build.

## Sources

The ranges in the comparison of coverings are typical values, rounded:

- Lifetime: [This Old House](https://www.thisoldhouse.com/roofing/how-long-does-a-roof-last) and [EcoWatch](https://www.ecowatch.com/roofing/how-long-does-a-roof-last)
- Weight for each 100 square feet: [Roof Observations](https://roofobservations.com/weight-of-roofing-materials) and [Roof Online](https://roofonline.com/weight-of-roofing-materials)

A client's own figures should replace them.

## Known limits

- The site sends no email or text message. It hands the request to the lead system.
- The service area is a list of ZIP codes in `src/content/area.ts`. The map is a drawing, not to be used for directions.
- The roof only builds itself in browsers with scroll-driven animations.
- The browser tests run in Chromium only.
