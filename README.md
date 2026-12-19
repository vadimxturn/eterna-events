# Eterna Events

Marketing site for **Eterna Events**: weddings, corporate events and private celebrations.
It's a React + Vite app deployed on Vercel (Turn Media team).

## Links

| What | Where |
|---|---|
| Production | https://eterna-events-sigma.vercel.app |
| Vercel project | `turn-media / eterna-events` |
| Repo | `vadimxturn/eterna-events` |
| Mood board | https://www.pinterest.com/brianatokar/eterna-brand/ |

## Brand / design notes

- **Mood board:** https://www.pinterest.com/brianatokar/eterna-brand/
  This is the source of truth for the look of the site: colors, type, photography and overall feel.
  Check it before any design work, and update the tokens in `src/index.css` to match.
- The current styling (dark background, gold accent, serif headings) is a **placeholder**
  until it's matched to the mood board.
- Copy style: simple, clear benefits, no fluff. Structure: Hook → Problem → Solution → Proof → CTA.

## Stack

- React 18 + Vite 5
- Plain CSS with CSS variables (`src/index.css`)
- Vercel for hosting (framework preset: Vite, output: `dist`)

## Project structure

```
index.html            # HTML shell + meta tags
src/
  main.jsx            # React entry
  App.jsx             # Page layout
  index.css           # Global styles + design tokens
  components/
    Header.jsx
    Hero.jsx
    Services.jsx
    Contact.jsx       # Lead form (TODO: wire to GoHighLevel)
public/
  favicon.svg
vercel.json           # Vercel build + SPA rewrites
```

## Local development

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build to dist/
npm run preview   # preview the production build
```

## Deploys

- Push to `main` → production deploy on Vercel
- Push any other branch / open a PR → preview URL

## To do

- [ ] Restyle to match the Pinterest mood board
- [ ] Connect the contact form to a GoHighLevel webhook
- [ ] Add real photos, testimonials and gallery
- [ ] Connect custom domain in Vercel
- [ ] Add analytics (Vercel Analytics / Meta Pixel / GA4)
