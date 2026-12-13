# Pocket · E-commerce cart

A responsive phone shop built with **React, Redux Toolkit and Vite**. Browse a five-phone catalogue, compare prices and edit a cart that survives a page refresh.

![Pocket catalogue on desktop](docs/catalogue.jpg)

[Mobile catalogue](docs/mobile.jpg) · [Cart and order summary](docs/cart.jpg)

## Try it locally

Use Node.js 22.13+ and npm.

```sh
npm ci
npm run dev
```

Open the address printed by Vite. Filter the catalogue by brand, sort by price and add a phone twice. Reload the cart to see the saved quantity, then review or cancel a demo order.

## How the cart works

- The Redux slice stores quantities by product ID. Adding a phone twice updates one line.
- A memoized selector derives item counts and totals from the current catalogue. The browser only saves IDs and quantities.
- Cart restoration drops unknown IDs, non-integers and out-of-range quantities. Use Remove to delete a line.
- The product illustrations are CSS. Sample USD prices, specifications and artwork are for demonstration.

The checkout dialog clears local state on confirmation. It does not process a payment, send an order or collect personal information.

## Checks

```sh
npm test
npm run build
npm run preview
```

Tests cover totals, repeated adds, removal, clearing, quantity limits and invalid stored data. For static hosting, rewrite browser routes such as `/cart` to `index.html`.
