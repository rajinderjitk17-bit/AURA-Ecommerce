# AURA Project Audit & Change Log

Audit basis: the uploaded `EcommerceWebsite-main.zip` source archive.

## Changes applied

1. Added the missing direct `framer-motion` dependency using the compatible version already present in the lockfile (`6.5.1`), and synchronized the package and lockfile names/dependency declarations.
2. Fixed cart quantity handling. Adding a product now respects the quantity selected on the product detail page, and repeated variants aggregate correctly.
3. Reworked cart totals to derive from cart line items, added a remove-one-quantity action, and persisted the cart in `localStorage`.
4. Added `clearCart` and made the checkout screen explicitly identify itself as a demo. It no longer claims an order was placed, an email sent, or a tracking number created. No payment is collected.
5. Removed password retention from the demo authentication state. Only a display name and image are stored in session storage; logout removes only the AURA demo session key rather than clearing all session storage.
6. Fixed category collection loading on direct visits and refreshes by loading the route's category when the collection page mounts or the category changes.
7. Fixed direct product URL/refresh lookup by resolving product IDs against the full local catalog.
8. Fixed unmatched category search so it shows an empty result instead of silently redirecting to T-Shirts. Search remains category-based, not full-text product search.
9. Removed the misleading Wishlist link that actually opened Dresses; it is now labelled as a Dresses shortcut.
10. Switched from `BrowserRouter` to `HashRouter` for GitHub Pages route compatibility.
11. Added GitHub Pages deployment configuration, including `homepage: "."`, a GitHub Actions workflow, and optional `gh-pages` scripts.
12. Updated page metadata, README, and `.gitignore`; removed the Vercel-specific rewrite configuration because GitHub Pages is the selected host.

## Validation performed

- 25 JavaScript/JSX source files passed a TypeScript transpilation syntax check with zero syntax diagnostics.
- All relative source imports resolved to existing files.
- All statically referenced local image/asset paths checked were present.
- `package.json` and `package-lock.json` names and direct dependency declarations are synchronized.

## Validation not completed

A full Create React App production build could not be run in this environment because `npm ci` / package installation timed out while attempting dependency retrieval. Therefore the production build and browser-level interactions still need to be verified on your computer or by the included GitHub Actions workflow. Do not treat the project as fully build-verified until the workflow succeeds.

## Demo-only limitations (intentional)

- No backend, database, or real account authentication.
- Login is a client-side demonstration; do not use real credentials.
- Checkout is simulated and does not process payments or create real orders.
- Product data is local sample data.
- Search matches categories only.
- Wishlist functionality is not implemented as a saved-items feature.
