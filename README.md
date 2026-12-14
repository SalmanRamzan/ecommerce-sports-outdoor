# PACEFIELD — Sports & outdoors storefront

A frontend-only ecommerce concept built with Next.js App Router, TypeScript, Tailwind CSS v4, shadcn/ui components and a free shadcn login block, daisyUI, Lucide icons, clsx, and tailwind-merge.

## Pages

- Home: announcement bar, sticky navigation, hero carousel, category bento, product selections, story, services, FAQ, newsletter, footer, and back-to-top
- Shop with search, category filters, price range, and sorting
- Category and product details with related products
- Cart, wishlist, and checkout preview
- Sign in, sign up, and password reset previews
- About, contact, privacy, terms, shipping, and returns

## Run locally

Install with npm ci and start with npm run dev. Run npm run lint, npx tsc --noEmit, and npm run build for checks.

All product data lives in src/data/site.json. The cart and wishlist use browser local storage. Forms, checkout, accounts, prices, and policies are demos: no messages, orders, payments, or credentials are sent to a server. The product and category SVGs are generated sample artwork.

The hero photo source is credited in [IMAGE_CREDITS.md](IMAGE_CREDITS.md).
