// Hero carousel content. `kind` decides which layout Hero.jsx uses for the slide.
export const slides = [
  {
    id: 'gpu',
    kind: 'banner',
    image: 'hero-gpu.png',
    alt: 'GeForce RTX 3080 — performance upgrade',
  },
  {
    id: 'brand',
    kind: 'brand',
    cta: { label: 'Start your Setup', category: 'all' },
  },
  {
    id: 'overwhelming',
    kind: 'text',
    title: 'Tech can feel overwhelming, we make it easier.',
    body: "Whether you're building your first setup or upgrading like a pro, we've got you covered.",
    cta: { label: 'Start your Setup', category: 'all' },
  },
  {
    id: 'victus',
    kind: 'promo',
    badge: 'FREE with every purchase',
    title: 'HP Victus 15 — comes with MS Office, a 16" briefcase and a printer',
    specs: 'Ryzen 7 · RTX 4050 · 16 GB DDR5 · 512 GB SSD',
    image: 'victus-main.png',
    cta: { label: 'See the deal', category: 'laptop' },
  },
]
