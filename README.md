# TS-ADVERTISING

Front end of the TS-ADVERTISING website. TS-ADVERTISING is an advertising agency. The site uses simple English.

Built with React (the front end of the MERN stack), TypeScript, Vite and Tailwind CSS. Right now the site is front end only. Forms are demos and do not save data. Node, Express and MongoDB can be added later.

## Run it

```sh
bun install
bun run dev        # start the dev server
bun run build      # build the site for deploy
bun run typecheck  # check types
```

## Pages

| Path | What it is |
|---|---|
| `/` | Home page |
| `/services` | Social media, brand and design, digital ads, print and outdoor |
| `/pricing` | Plans, budget planner and plan comparison |
| `/about` | Story, team, values and open roles |
| `/blog`, `/blog/:slug` | Blog list and articles |
| `/contact` | Contact form (demo) |
| `/login`, `/signup` | Demo login and start-a-project screens |
| `/styleguide` | Design system page |

## Edit it

- `src/content.ts` holds every text, number, price and link.
- `src/sections/*` are the home page sections. `src/pages/*` are the other pages.
- `src/styles.css` holds the colour and motion tokens. The brand colour comes from the logo (`#5c54e4`).
- `public/ts-advertising-logo.png` (full logo), `public/ts-advertising-lockup.png` (top bar logo), `public/ts-advertising-mark.png` (mark only) and `public/favicon.png` are made from the company logo file.
