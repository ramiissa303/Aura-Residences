# AURA RESIDENCES

**Architectural Masterpieces. Timeless Living.**

A premium luxury real estate landing page built as a single-file, zero-dependency frontend project. Designed to showcase high-end properties with cinematic animations, a fully responsive layout, and a polished consultation flow.

---

## Live Demo

> Deploy to GitHub Pages or Netlify for a live URL.  
> Open `index.html` directly in any modern browser — no build step required.

---

## Screenshots

| Hero Section | Property Cards | Consultation Form |
|:---:|:---:|:---:|
| ![Hero](https://images.unsplash.com/photo-1613977257363-707ba9348227?w=400&q=80&auto=format&fit=crop) | ![Cards](https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=80&auto=format&fit=crop) | ![Form](https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80&auto=format&fit=crop) |

---

## Features

- **Full-bleed hero** with staggered entrance animations and a smart property search bar
- **Responsive property grid** — 3 curated listing cards with hover zoom, status badges, and specs
- **The Aura Standard** — animated 4-pillar feature section with on-hover reveals
- **Scrolling marquee strip** — seamless infinite ticker respecting `prefers-reduced-motion`
- **Private consultation form** — client-side validation, loading state, and success toast
- **Property inquiry modal** — triggered by card CTA, keyboard-accessible (Escape to close)
- **Scroll reveal animations** via `IntersectionObserver`
- **Navbar glass effect** — transparent to frosted-glass on scroll
- **Mobile-responsive navigation** with animated drawer
- **Accessible markup** — semantic HTML5, ARIA roles, labels, and `aria-live` regions
- **SEO-ready** — meta description and Open Graph tags included

---

## Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Semantic markup, accessibility landmarks |
| Tailwind CSS (CDN) | Utility-first styling |
| Vanilla JavaScript (ES6+) | Interactions, animations, form handling |
| Google Fonts | Playfair Display (serif) + Inter (sans) |
| Unsplash | High-quality placeholder imagery |

No build tools, no frameworks, no npm — opens instantly in any browser.

---

## Project Structure

```
AuraResidences/
├── index.html      # Complete single-page application
├── .gitignore      # Standard ignores for OS/editor files
├── LICENSE         # MIT License
└── README.md       # This file
```

---

## Getting Started

### View locally

```bash
# Clone the repository
git clone https://github.com/ramiissa303/AuraResidences.git

# Open in your browser
open AuraResidences/index.html
# or on Windows:
start AuraResidences/index.html
```

No server required. No dependencies to install.

### Deploy to GitHub Pages

1. Push the repository to GitHub
2. Go to **Settings → Pages**
3. Set source to **Deploy from a branch → main → / (root)**
4. Your site will be live at `https://ramiissa303.github.io/AuraResidences/`

### Deploy to Netlify

Drag and drop the project folder onto [app.netlify.com/drop](https://app.netlify.com/drop).

---

## Sections

| Section | Description |
|---|---|
| Navigation | Fixed navbar with scroll glass effect and mobile drawer |
| Hero | Full-screen hero with property search and key stats |
| Featured Properties | 3-card grid with property details and inquiry flow |
| The Aura Standard | 4-pillar brand values with animated hover reveals |
| Marquee Strip | Decorative category ticker |
| Consultation Form | Lead capture with validation, loading state, and toast |
| Footer | Brand info, navigation links, and social icons |

---

## Future Improvements

- [ ] Extract CSS into a dedicated `styles.css` file as the project scales
- [ ] Add a property detail page (`/property/[slug].html`)
- [ ] Integrate a backend or form service (e.g., Formspree, EmailJS) for real submissions
- [ ] Add a filterable property gallery powered by the search bar
- [ ] Implement a dark/light mode toggle
- [ ] Add structured data (`application/ld+json`) for real estate SEO
- [ ] Replace Tailwind CDN with a production build for smaller bundle size

---

## License

This project is licensed under the [MIT License](LICENSE).

---

## Author

**Rami Issa**  
Frontend Developer · UI/UX · Luxury Brand Design

- GitHub: [@ramiissa303](https://github.com/ramiissa303)
- Upwork: [upwork.com/freelancers/your-profile](https://upwork.com)
- Email: ramiissa303@gmail.com
