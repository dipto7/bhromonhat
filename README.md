# bhromonhat. — Tour package marketplace (Next.js)

Figma design (Desktop 1440 + Mobile 390, 20 screens) theke banano responsive frontend.
UI/UX design: Nahidul Islam · Frontend: Next.js 16 + Tailwind CSS 4 + TypeScript.

## Kivabe chalabo (How to run)

```bash
npm install
npm run dev      # development  -> http://localhost:3000
# or
npm run build && npm run start   # production -> http://localhost:3000
```

## Live site (GitHub Pages)

**https://dipto7.github.io/bhromonhat/**

`main` branch e push korlei `.github/workflows/deploy.yml` nije build kore GitHub Pages e deploy kore.
Prothombar repo-r **Settings → Pages → Source = GitHub Actions** select korte hobe.

Static build nije check korte:

```bash
GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/bhromonhat npm run build:pages   # -> out/
```

## Pages (Figma screen -> route)

| # | Screen | Route |
|---|--------|-------|
| 01 | Home | `/` |
| 02 | Destinations | `/destinations` |
| 03 | Destination guide | `/destinations/coxs-bazar` (6 ta destination) |
| 04 | Package list (+ 22 Filters sheet on mobile) | `/packages` |
| 05 | Package details | `/packages/coxs-bazar-standard` (15 ta package) |
| 06 | Booking review (dialog) | Package details -> "Send booking request" |
| 07 | Request sent | `/request-sent` |
| 08 | My requests | `/my-requests` |
| 09 | Write a review | `/my-requests/review` |
| 10 | Compare | `/compare` |
| 11 | Saved | `/saved` |
| 12 | Agencies | `/agencies` |
| 13 | Agency profile | `/agencies/nilachal-tours` (7 ta agency) |
| 14 | Join as agency (4-step form) | `/join` |
| 15 | Application received | `/join/received` |
| 16 | Contact | `/contact` |
| 17 | FAQ | `/faq` |
| 18 | Report agency | `/report` |
| 19 | About | `/about` |
| 20 | 404 | jekono vul link |
| 21 | Mobile menu | header-er ☰ button (mobile/tablet) |

## Ki ki vabe korechi (Banglish)

1. **Figma porechi** – Figma MCP diye file-er metadata theke 20 ta desktop + 22 ta mobile screen er
   structure ar sob text (script diye) ber korechi. Puro Figma code anle protita page-e 25k+ token
   lagto, tai text + screenshot dekhe nije clean component likhechi – token onek kom lageche.
2. **Design token** – Figma-r color variable (`primary/50, 700, 900`, `neutral/100-900`), Inter font,
   radius (12/16/24px), 1240px container – sob `src/app/globals.css` e Tailwind `@theme` hisebe rakha.
3. **Image** – Figma theke 6 ta destination photo download kore `public/img/` e rakhechi.
   Icon er jonno `lucide-react` (design er icon-er moto line icon).
4. **Component** – `src/components/` e Header (mobile menu shoho), Footer, PackageCard, PackageRow,
   AgencyCard, FAQ accordion, Breadcrumb, Button – reusable.
5. **Data** – sob sample data (package, agency, destination) `src/lib/data.ts` e ekjaygay.
6. **Interactive** – Save (heart), Compare (max 3), filters + sort, booking form validation +
   review dialog, multi-step join form, review stars, contact form – sob kaj kore.
   Saved/compare list browser er localStorage e thake.
7. **Responsive** – mobile-first Tailwind: 390px mobile, 768px tablet, 1024px+ desktop.
   Mobile e hamburger menu, filter bottom-sheet, horizontal scroll chips, stacked cards.
8. **Check** – `npm run lint` ar `npm run build` dutoi error chara pass (49 ta page static build).

> Note: Ratings, reviews, agency names sample data (design er motoi).
