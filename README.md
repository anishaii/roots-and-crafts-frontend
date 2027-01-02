# Roots & Crafts - Frontend

Next.js + React + TypeScript + Tailwind website for Roots & Crafts, an online shop for handmade Nepali crafts.

Done so far: step 1 (setup, home page, sign up and log in), step 2 (catalogue), step 3 (product page), step 4 (maker pages and craft stories) and step 5 (favourites and cart).

## Run
You need Node 20.19 or newer, and the backend (`roots-and-crafts-backend`) running on http://localhost:5000.

1. `npm install`
2. `npm run dev`
3. Open http://localhost:3000

If the backend has another address, copy `.env.example` to a new file named `.env.local` and change the address there.

Checks: `npm run build`, `npx tsc --noEmit`, `npm run lint`.

## Structure
- `src/app/(main)`: pages with the header and footer. `src/app/(auth)`: log in and sign up.
- `src/components`: shared parts. `ui/` holds small building blocks, `landing/` the home page sections.
- `src/lib/api`: calls to the backend, one file per subject. `src/lib/actions`: server actions that forms use.
- `src/lib/routes.ts`: every page address, and which pages need a log in. `src/proxy.ts` applies it.
- `src/types`: types of the backend's data.

Data flow: form > server action > API function > backend. The log in token is kept in a cookie that the browser's JavaScript cannot read.

## Easy changes
- Hero pictures: replace `hero-1`, `hero-2` and `hero-3` in `public/images`. Keep the names.
- "Popular crafts" on the home page: `src/lib/constants.ts`.
- Catalogue: the sorting choices and the steps of the price slider are in `src/lib/catalogue.ts`.
- Colours: the top of `src/app/globals.css`.
