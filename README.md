## <a name="introduction">:star2: Introduction</a>

A simple Weather Application made into a Progressive Web App(PWA) using React with service workers.

## <a name="video">:movie_camera: Video</a>

https://github.com/user-attachments/assets/3a736e67-f060-45bf-861e-a51e59a06b10



![Screenshot 2024-08-23 221624](https://github.com/user-attachments/assets/69984fbe-ba95-41c3-b8ff-b8b4c965f200)



## <a name="tech-stack">:gear: Tech Stack</a>

- React.js + Vite
- Service Workers
- Lighthouse
- PWA
- openweathermap.org
  

## <a name="features">📋 Feature</a>

👉 Download: Downloadable to test PWA features

👉 Global Search: Travel the World in Data.

👉 Climate Focus: Feel the Weather Before You Step Outside.





## <a name="quick-start">🤸 Quick Start</a>

**Prerequisites:** [Git](https://git-scm.com/) and [Node.js](https://nodejs.org/en) 20.19 or newer.

```bash
git clone https://github.com/gmells/Weather_App.git
cd Weather_App
npm install
cp .env.example .env.local   # add your OpenWeather API key
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Get a free API key at [openweathermap.org](https://home.openweathermap.org/api_keys) and set `VITE_OPENWEATHER_API_KEY` in `.env.local`. Without a key the app loads and tells you the key is missing.

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server (no service worker) |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the build, with the service worker, to try the PWA install and offline page |
| `npm test` | Unit tests (Vitest + Testing Library) |
| `npm run lint` | ESLint |

**Offline:** the service worker caches the app shell. Offline, the app still opens, and pages that are not cached fall back to `offline.html`. Weather data always needs a connection.
