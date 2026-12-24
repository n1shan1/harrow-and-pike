# A roofing website that shows what you pay for

**Concept project** | Website

I built this for roofing companies whose site says little more than "call us". It explains the roof, answers the first questions, and makes asking for an inspection a matter of three short steps.

Live demo: https://harrow-and-pike.vercel.app | [One-minute video](demo.webm) | Source code: private

![The home page. The headline follows the slope of a slate roof with a copper edge](images/desktop-home.png)

## The problem

A homeowner with a leak has one question: who can come, and can I trust them? Many roofing sites answer with stock photos and a long form. The company gets half the facts it needs and has to call back.

## What I built

- A before and after picture of the same roof, moved by hand
- A roof that is built layer by layer while you scroll
- Four coverings compared with their drawbacks
- A ZIP code check for the service area
- A request form in three steps that hands over to the owner's dashboard

![The six layers of a roof, with slate being laid](images/desktop-layers.png)

## Try it

1. On the home page, drag the handle across the storm-damaged roof.
2. Open **Replacement** and scroll through the six layers.
3. Request an inspection, and reload the page halfway. The answers are still there.

## Key decisions

**The pictures are drawn from code.** A made-up company has no photos, and stock photos would show someone else's work. A small path tracer draws each roof instead, so before and after match exactly. The pictures took far longer than buying some would have.

**Nothing is invented to look trustworthy.** There are no reviews, license numbers or awards. The site loses the usual trust signals, and says plainly why.

## What went wrong

React clears a form after it was sent, even if sending failed. The box for consent came back empty, and the second try was refused. A browser test with a failing lead system found it. The page now keeps every answer until the request is saved.

## Results I measured

| Check | Result | How it was tested |
|---|---|---|
| Lighthouse, home page | 100 for performance, accessibility, best practices and SEO | Middle of 3 runs on the live site with a simulated phone, Dec 24, 2026 |
| Main picture or text appears | 1.2 s on the home page | The same runs |
| Accessibility problems found | 0 on every page | axe-core at 360, 768 and 1440 px, Dec 24, 2026 |
| Rules of the form and content | 49 unit and 25 browser tests pass | Local run, Dec 24, 2026 |

These are tests on one computer. No real visitor has been timed, and I make no claim about more requests.

## What a client version would add

- Their photos, reviews, license numbers and guarantees
- Their service area, prices and wording
- Email or text message when a request arrives

## Built with

Next.js, TypeScript, CSS, Three.js for the pictures, Vitest and Playwright
