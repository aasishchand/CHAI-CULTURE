# Chai Culture — Premium E-Commerce Storefront

A premium, Shopify-caliber e-commerce storefront for **Chai Culture**, an Indian heritage tea brand. Built with React (Vite), Tailwind CSS, Framer Motion, and Express.

## Screenshots

| | | |
|:-------------------------:|:-------------------------:|:-------------------------:|
| ![Home / Hero](Screenshots/Screenshot%202026-01-29%20221256.png) | ![Home](Screenshots/Screenshot%202026-01-29%20221400.png) | ![Home](Screenshots/Screenshot%202026-01-29%20221436.png) |
| ![Shop / Collection](Screenshots/Screenshot%202026-01-29%20221524.png) | ![Product](Screenshots/Screenshot%202026-01-29%20221555.png) | ![Product](Screenshots/Screenshot%202026-01-29%20221643.png) |
| ![About](Screenshots/Screenshot%202026-01-29%20221729.png) | ![Contact](Screenshots/Screenshot%202026-01-29%20221805.png) | ![Scroll progress](Screenshots/Screenshot%202026-01-29%20221845.png) |
| ![Chai Culture](Screenshots/Screenshot%202026-01-29%20221912.png) | | |

## Quick Start

### Backend (API)

```bash
cd backend
npm install
npm run dev
```

Runs at **http://localhost:5000**. API base: `http://localhost:5000/api`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs at **http://localhost:5173**. Ensure the backend is running so the Shop and Home featured products load from the API.

## Project Structure

- **frontend/** — React 18 + Vite, Tailwind, Framer Motion, React Router, Lucide icons  
  - `src/components/` — layout (Header, Footer, Navigation), home (Hero, ComingSoonBanner, FeaturedSection), shop (ProductCard, ProductGrid, skeletons), ui (Button, Card, ScrollProgress)  
  - `src/pages/` — Home, Shop, About, Contact  
  - `src/services/api.js` — `getProducts()`, `getProductById()`  
- **backend/** — Express, CORS, JSON mock data  
  - `src/server.js` — app entry, CORS for `http://localhost:5173`  
  - `src/routes/products.js` — GET `/api/products`, GET `/api/products/:id`  
  - `src/data/products.json` — three heritage blend products ($48 each)

## API

- **GET** `/api/products` — list all products  
- **GET** `/api/products/:id` — single product (404 if not found)

Response shape: `{ success: true, data: [...] }`.

## Design Rationale

The design translates Chai Culture’s royal heritage through a restrained palette of deep browns (#3E2723), warm cream (#FFF8E7), and muted gold (#D4AF37), with generous spacing so each element can breathe. Serif typography (Playfair Display / Cormorant Garamond) for headlines evokes traditional Indian tea culture; Inter for body text keeps readability high. Every interaction—from the subtle card hover and gold underline on navigation to the scroll progress bar on Shop and About—reinforces the premium positioning without feeling ostentatious.

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, Framer Motion, React Router v6, Lucide React  
- **Backend:** Node 18+, Express, CORS  
- **Data:** JSON file (replaceable with MongoDB/PostgreSQL later)

## Scripts

| Command        | Location  | Description              |
|----------------|-----------|--------------------------|
| `npm run dev`  | frontend  | Vite dev server (5173)   |
| `npm run build`| frontend  | Production build         |
| `npm run dev`  | backend   | Node with --watch (5000) |
| `npm start`    | backend   | Start API server         |

---

*Chai Culture — Brew the Royal Tradition.*
