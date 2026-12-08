# Tech Haven — React rebuild of my USERDES project

Tech Haven is the tech store for both newbies and enthusiasts (phones, laptops, computers, consoles and games).
This is the **ReactJS + Tailwind CSS** version of my USERDES wireframe, rebuilt from the static Bootstrap site.

## Tech stack

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- [Tailwind CSS v4](https://tailwindcss.com) via the `@tailwindcss/vite` plugin (brand colours and fonts are defined once in `src/index.css`)
- [lucide-react](https://lucide.dev) icons, `@fontsource` for Inter and Silkscreen (the pixel font)
- Oxlint for linting

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

## What is in it

| Requirement | Where |
| --- | --- |
| Components in `src/components/` | `Navbar`, `SearchBox`, `CategoryNav`, `Hero`, `ProductSection`, `ProductCard`, `CartDrawer`, `NewsletterForm`, `Footer` |
| Props with destructuring | every component, e.g. `ProductCard({ product, quantityInCart, onAdd, liked, onToggleLike })` |
| Array of objects + `.map()` with `key` | `src/data/products.js` (categories, 25 products, footer links) and `src/data/slides.js`; rendered in `App`, `ProductSection`, `Hero`, `CategoryNav`, `CartDrawer`, `Footer` |
| `useState` feature 1 — live search + category filter | `App` holds `search` and `activeCategory`, `SearchBox` and `CategoryNav` change them, the list is filtered before `.map()` |
| `useState` feature 2 — cart | `App` holds the cart; add / change quantity / remove / checkout; `Navbar` badge and `CartDrawer` totals are derived from it |
| `useState` feature 3 — toggles | mobile menu (`Navbar`), hero carousel slide (`Hero`), wishlist hearts (`App` → `ProductCard`) |
| `useState` feature 4 — controlled form | `NewsletterForm` with validation and success state |
| Lifting state up | search, category, cart and wishlist all live in `App` and flow down as props |
| Responsive, mobile-first | Tailwind breakpoints (`md:`, `lg:`); the category bar becomes a hamburger menu on phones |

## Folder structure

```text
src/
  components/   reusable UI pieces
  data/         products.js, slides.js (the arrays that get .map()'d)
  utils/        formatPeso() and img() helpers
  App.jsx       owns the shared state
  index.css     Tailwind import + brand theme tokens
public/images/  logo, banners and product photos exported from the USERDES wireframe
```

## Credits

Design: my USERDES wireframe (Figma). Product photos and banners come from that wireframe and belong to their respective brands; this is a class project and not a real store.
