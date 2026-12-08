# ThreadLock D2C storefront — Next.js starter

This is the first storefront rebuild based on the uploaded static ThreadLock website.

## Run locally
1. Install Node.js 20 or newer.
2. In this folder, run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:3000.

## Flat folder layout
All files sit in this one folder (no subfolders). Files named like `app__about__page.tsx` are copied into the `app/about/page.tsx` structure that Next.js needs by `setup.js`, which runs automatically on `npm run dev` / `build` / `start`. Edit the flat `app__*` files; the `app/` folder is regenerated from them.

## Current scope
- Premium minimal storefront visual system
- Responsive homepage
- Shop / pre-launch collection preview
- About page
- Responsibility page
- Product concept cards and responsive layouts

## Important
This is a frontend starter, not a live store. Product concepts, prices, stock and availability are placeholders. There is no working cart, payment processing, customer account, inventory database, shipping integration or order management yet. Connect a commerce backend (e.g. Shopify) before accepting orders.

The original website described ThreadLock's smart-textile concept. This rebuild preserves that technology heritage as part of the brand story while shifting the main experience to premium clothing.
