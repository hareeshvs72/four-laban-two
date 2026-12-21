# Four Laban

Full-stack minimalist scrollytelling dessert website for **Four Laban (Opp. Mandi Manzil, Karunagappally)**, cleanly split into separate **`client/`** (frontend) and **`server/`** (backend) folders — each organized with strict **MVC architecture**.

## Folder Structure

```text
four laban/
├── package.json              # Convenience workspace scripts
├── client/                   # React + Vite + Tailwind + GSAP frontend
│   ├── public/
│   │   ├── images/           # Brand logo & high-key studio dessert photos
│   │   └── videos/           # Place four-laban-scroll.mp4 here
│   └── src/
│       ├── assets/logo.jpeg
│       ├── models/           # dessertModel.js, natureModel.js, locationModel.js
│       ├── controllers/      # useScrollVideoController.js, useDessertController.js
│       └── views/
│           ├── components/   # Navbar.jsx, Footer.jsx
│           └── sections/     # HomeHeroSection, OurNatureSection, DessertsSection, StoreLocationSection
└── server/                   # Node.js + Express backend
    ├── .env.example
    └── src/
        ├── models/           # dessertModel.js, natureModel.js, locationModel.js
        ├── controllers/      # dessertController.js, natureController.js, locationController.js
        ├── routes/           # apiRoutes.js
        └── server.js
```

## API Endpoints (`server/`)

- `GET /api/health` — Server status check
- `GET /api/desserts` — All desserts and categories (supports `?category=Qashtouta|Kunafa Bowls|Twin Sauces`)
- `GET /api/desserts/:id` — Single dessert tasting note
- `GET /api/nature` — Brand philosophy pillars
- `GET /api/location` — Store metadata & hero scroll callout stages

## Running Locally

```bash
# Terminal 1 — Start backend API (http://localhost:5000)
npm run dev:server

# Terminal 2 — Start frontend Vite server (http://localhost:5173, proxies /api -> :5000)
npm run dev:client
```

## Production Build

```bash
# Builds client/dist and serves it through Express on port 5000
npm run build
npm start
```

> Tip: Drop your scroll video into `client/public/videos/four-laban-scroll.mp4` to automatically enable zero-delay HTML5 video scrubbing in the hero.

# four-laban-two
