# G.L.O.B.L.E. Solutions Inc.

International charity website for the United States, United Kingdom and Nigeria.

This repository contains the static source of the current website, including the original supplied company branding, regional programme content, US operating mandates and housing feasibility comparison.

## Run locally

No Node.js dependencies or build step are required. From the repository root:

```sh
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000/ in a browser. Choose the country using the header selector, or use `?country=usa`, `?country=uk` or `?country=nigeria`.

## Structure

- `dist/index.html` — page structure and content
- `dist/style.css` — responsive design and corporate palette
- `dist/regions.js` — country-specific programme and governance information
- `dist/app.js` — country selection, donation preview, artwork viewer and housing model comparison
- `dist/assets/` — images, company artwork and favicon

## Deployment

Serve the contents of `dist/` on any static hosting platform. The existing private ChatGPT Site remains independently managed at https://globle-solution-uk.funbun2048.chatgpt.site. Hosting credentials, deployment-specific metadata and original reference documents are not stored here.

## Review status

Donation and enquiry controls are previews only. Optional Stripe sandbox links support one-off test checkouts in USD, GBP and NGN, and fixed monthly test checkouts for each regional preset; custom monthly amounts do not have a checkout. No real money is collected. One-off amounts and preferred causes are not passed to Stripe, and no Gift Aid declaration is collected. Use Stripe test cards only. Complete and verify the payment flows, receiving arrangements, policies and Stripe activation before a live launch.

UK and Nigeria initiatives are presented as developing plans. US housing feasibility and operational targets are not claims of confirmed project approvals, current service capacity or achieved results. Verify registrations, policies, supplier arrangements, contacts and permissions before a public launch.
