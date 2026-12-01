# AURA — Fashion Ecommerce Frontend Demo

AURA is a React-based fashion storefront built as a frontend demonstration. It includes curated product collections, category browsing, product detail pages, size and color selection, a shopping cart, demo login, and a simulated checkout experience.

> **Demo notice:** This project has no production backend. Login is a client-side demonstration, checkout does not process payments, and no real orders, accounts, or confirmation emails are created. Do not enter real passwords or payment details.

## Tech stack

- React 18 / Create React App
- React Router (HashRouter for GitHub Pages compatibility)
- Redux Toolkit and React Redux
- Tailwind CSS
- Framer Motion
- Lucide React
- Lottie React

## Run locally

Requirements: Node.js 18 or newer and npm.

```bash
npm install
npm start
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
```

The optimized static site is generated in the `build/` directory.

## Deploy to GitHub Pages (recommended: GitHub Actions)

1. Create a GitHub repository (for example, `EcommerceWebsite`).
2. Push this project to the repository's `main` branch.
3. Open **Settings → Pages** and choose **GitHub Actions** as the deployment source.
4. The included `.github/workflows/deploy.yml` workflow will install dependencies, build the app, and publish the site whenever you push to `main`. You can also run it manually from the repository's **Actions** tab.
5. After the workflow succeeds, your website will be available at `https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY-NAME/`.

The app uses `HashRouter`, so category and product routes continue to work when opened directly or refreshed on GitHub Pages. `homepage: "."` configures relative asset paths for project-site deployment.

### Alternative: deploy from your computer

If you prefer the `gh-pages` command instead of the included Actions workflow, run `npm install` and then `npm run deploy`. This publishes the `build/` folder to a `gh-pages` branch. In **Settings → Pages**, choose **Deploy from a branch**, select `gh-pages`, and select `/ (root)`. Use either this method or GitHub Actions; GitHub Actions is the recommended option for this prepared project.

## Features

- Responsive fashion storefront and category navigation
- Product listing and product detail views
- Category-based search
- Gender, color, size and price sorting controls
- Product variant and quantity selection
- Cart with quantity aggregation, subtotal calculation and browser persistence
- Demo-only login state stored without retaining passwords
- Clearly labelled simulated checkout

## Known limitations

- Product catalog is local sample data.
- Search currently matches product categories, not arbitrary product names.
- Login is not real authentication.
- Checkout does not create an order or process a payment.
- Cart persistence uses the browser's local storage on the current device/browser.
- Wishlist and other UI-only promotional elements may be illustrative rather than connected to a backend.

## License

This repository is provided for educational and portfolio demonstration purposes. Check image and asset licenses before using the project commercially.

### Automatic deployment (GitHub Actions)

A workflow is included at `.github/workflows/deploy.yml`. After pushing to `main`, GitHub Actions installs dependencies, builds the app, and publishes the `build/` folder. In the repository's **Settings → Pages**, choose **GitHub Actions** as the build and deployment source. You can then deploy future updates simply by pushing commits to `main`.
