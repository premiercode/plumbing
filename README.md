# Wrenfield Plumbing design preview

Design preview prepared by Premier Code Inc.

Three homepage directions for a residential plumber in Fort Worth, TX. Wrenfield Plumbing is a
fictional company made for this demo; every company detail on the pages is a labeled sample.
Nothing on the pages is functional: the form shows "Preview only. Nothing was sent." and sends
nothing.

**Preview URL:** https://plumbing.premiercodeinc.com/

| Option | Concept | Link |
|---|---|---|
| Option A | Emergency first: navy and safety orange, the 817 number as the headline over rippling water, a "Do this first" card and a printable shutoff card | https://plumbing.premiercodeinc.com/option-a/ |
| Option B | Neighborhood shop: cream and teal handbill, hand-drawn line illustrations, a family-business voice | https://plumbing.premiercodeinc.com/option-b/ |
| Option C | Craftsman copper: dark slate editorial layout, Bodoni display type, close-up copper photography | https://plumbing.premiercodeinc.com/option-c/ |

Switch between them with the Option A / B / C control at the bottom-left of every page.
Photo credits: https://plumbing.premiercodeinc.com/credits.html

## Confirm with the client (every `PLACEHOLDER`)

Each item below is marked `<!-- PLACEHOLDER -->` in the HTML and must be replaced with the
client's real, verified details before launch.

| Item | Sample value now | Options |
|---|---|---|
| Company name | Wrenfield Plumbing (fictional) | A, B, C |
| Phone number | (817) 555-0143 | A, B, C |
| Responsible Master Plumber name and TSBPE license number | Jordan Example, M-00000 | A, B, C |
| City of Fort Worth contractor registration | P-00000 | B |
| Insurance statement | Certificate on file with the TSBPE | B, C |
| TCEQ backflow tester license | BP00000 | A, B, C |
| Hours | Emergency line answered 24/7; office Mon–Sat, 7 am–6 pm | A, B, C |
| Email | hello@example.com | A, C (B shows it unmarked in the footer and water heater note) |
| Pricing promise, after-hours policy, warranty and financing terms | Upfront flat-rate, no after-hours surcharge, 1-year labor warranty, financing on approved credit | A, B, C |
| Membership plan name, price and benefits | Home Plumbing Plan, $149/yr | A, B, C |
| Coupons and fine print | $50 off $250+, $89 drain clearing, free second opinion | A, B, C |
| Reviews | Four sample reviews; replace with real reviews the client has permission to publish | A, B, C |
| Social links | Facebook, Nextdoor, Google Business Profile (`#`) | A, B, C |
| reCAPTCHA v3 | Placeholder comment in each form | A, B, C |
| Third-party phone lines | 123-555-1234 (sample) for the gas utility, city water emergency line and the Board | A, B, C |

Also confirm: the service-area cities, the services the client actually offers (slab leak repair,
tankless, backflow testing, gas lines), and that the TSBPE line and license number appear on the
client's vehicles, invoices and ads (22 TAC §367.10).

## Remove at launch

- The option switcher: the block between `<!-- REMOVE AT LAUNCH: option switcher -->` and
  `<!-- /REMOVE AT LAUNCH -->` at the end of each option page.
- The two options the client did not choose, the root redirect page, and the "Design preview"
  bar at the top of the chosen option.
- `<meta name="robots" content="noindex, nofollow">` on every page.
- The `robots.txt` block (`Disallow: /`).

Do not remove `noindex` until the client has a signed project.

## Structure

```
index.html      redirects to option-a/
credits.html    stock photo credits
robots.txt      Disallow: /
CNAME           plumbing.premiercodeinc.com
assets/img/     shared WebP photos
option-a/ option-b/ option-c/   index.html, styles.css, main.js
```

Static files, no build step. Hosted on GitHub Pages.
