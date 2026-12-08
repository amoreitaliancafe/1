# Amore Italian Cafe — Website

Responsive multi-page website for **Amore Italian Cafe** (Plot 133-134, Pocket 10, Sector 24, Rohini, Delhi 110085), built with plain HTML5, CSS3, and Vanilla JavaScript for deployment on GitHub Pages.

## Pages

- **`index.html`** — Home page with hero navigation (`Eat`, `Drink`, `Story`, `Visit`), opening hours (`Monday to Sunday, 11 am to 11 pm`), reservation CTA, and embedded Google Map & contact details.
- **`menu.html`** — Menu hub linking to **Eat Menu**, **Drink Menu**, and **Download Menu** (`Amore-Menu.pdf`).
- **`eat.html`** — Food menu separated into Pizza, Pasta, Lasagna, Garlic Breads, Salads, Toast, Winter Specials (`Mushroom Soup`), Fries, Sandwich, and Dessert, with dish photos, prices, category jump links, cover intro, and contact section.
- **`drink.html`** — Beverage menu separated into Coffee (`Black Coffee`, `Hot Coffee`, `Cold Coffee`), Coolers, Shakes, Slush, Winter Specials (`Hot Chocolate`, `Lemon Mint Tea`), and Beverages, with drink photos, prices, category jump links, cover intro, and contact section.
- **`story.html`** — Cafe introduction and links to Menu and Table Booking.
- **`gallery.html`** — Responsive photo grid featuring the cafe interior, artwork, and signature menu items.
- **`visit.html`** — Dedicated Visit & Table Booking page with WhatsApp reservation form (guest quick-select buttons, date, time, WhatsApp link builder), phone call link, Google Map, and address.

## Folder Structure

```text
.
├── index.html
├── menu.html
├── eat.html
├── drink.html
├── story.html
├── gallery.html
├── visit.html
├── style.css
├── script.js
├── Amore-Menu.pdf
├── README.md
├── .gitignore
└── images/
    ├── amore-logo.png
    ├── hero-interior.jpg
    ├── menu-cover-bg.jpg
    ├── visit-painting.jpg
    └── menu/
        └── (57 dish, drink, coffee, and cover catalogue images)
```

## Technologies Used

- **HTML5** — Semantic structure across all 7 pages.
- **CSS3 (`style.css`)** — Mobile-first responsive layout using Flexbox, CSS Grid, and `min-width` media queries (`768px` and `1024px`) with Amore's red (`#8E1B2D` / `#5E1220`) and cream/beige (`#FBF6EE` / `#F3E8D8`) palette and `Playfair Display` headings.
- **Vanilla JavaScript (`script.js`)** — Mobile navigation toggle and live WhatsApp reservation message builder on `visit.html`.

## Running Locally & Deploying to GitHub Pages

1. Open `index.html` directly in any browser (or use VS Code Live Server).
2. To host on **GitHub Pages**:
   - Create a public GitHub repository and push all files in this folder (keeping `index.html` at the repository root).
   - Open **Settings → Pages**, set **Source** to **Deploy from a branch**, choose **`main`** and **`/ (root)`**, and click **Save**.
