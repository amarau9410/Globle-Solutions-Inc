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

Donation previews link to live Stripe checkouts for one-off donations in USD, GBP and NGN and fixed monthly donations for each regional preset. Custom monthly amounts do not have a checkout. The US parent organisation receives the payments. One-off amounts and preferred causes are not passed to Stripe, and no Gift Aid declaration is collected. Monthly donors can manage or cancel through the Stripe customer portal. The reported $1 live test has not been independently verified, and the draft privacy notice remains subject to legal review. Enquiries remain local drafts.

UK and Nigeria initiatives are presented as developing plans. US housing feasibility and operational targets are not claims of confirmed project approvals, current service capacity or achieved results. Verify registrations, policies, supplier arrangements, contacts and permissions before a public launch.
