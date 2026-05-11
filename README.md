# 🎬 YouTube Clone

A fully deployable YouTube clone built with **React**, **YouTube Data API v3**, and CSS. Pixel-perfect dark UI that matches YouTube's design language.

## ✨ Features

- 🏠 **Home Page** — Trending videos with category filters & infinite scroll
- 🎬 **Video Player** — Full YouTube embed via `react-player`
- 🔍 **Search** — Real search with sort options (relevance, date, views, rating) and grid/list toggle
- 📺 **Channel Pages** — Full channel info, banner, videos tab, about tab
- 💬 **Comments** — Real comments with pagination
- 🕒 **Watch History** — Tracks videos you watch (localStorage)
- 👍 **Liked Videos** — Like/unlike videos (localStorage)
- 🔖 **Watch Later** — Save videos for later (localStorage)
- 📈 **Trending** — Trending page with category tabs (Music, Gaming, News, Sports)
- 📱 **Fully Responsive** — Works on mobile, tablet, and desktop
- ♾️ **Infinite Scroll** — Load more on all listing pages

## 🚀 Getting Started

### 1. Get a YouTube Data API v3 Key

1. Go to [Google Cloud Console](https://console.developers.google.com)
2. Create a new project (or select existing)
3. Navigate to **APIs & Services → Library**
4. Search for **YouTube Data API v3** and enable it
5. Go to **APIs & Services → Credentials**
6. Click **Create Credentials → API Key**
7. Copy your API key

### 2. Clone & Install

```bash
git clone <your-repo>
cd youtube-clone
npm install
```

### 3. Configure Environment

```bash
cp .env.example .env
```

Edit `.env`:

```env
REACT_APP_YOUTUBE_API_KEY=AIzaSy...yourKeyHere
```

### 4. Run

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## 🏗️ Build for Production

```bash
npm run build
```

Deploy the `build/` folder to any static host.

## ☁️ Deployment Options

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
# Set REACT_APP_YOUTUBE_API_KEY in Vercel dashboard → Settings → Environment Variables
```

### Netlify
```bash
npm run build
# Drag & drop build/ to netlify.com/drop
# Or use netlify CLI: netlify deploy --prod
# Set env var in Netlify dashboard → Site Settings → Environment
```

### GitHub Pages
```bash
npm install gh-pages --save-dev
# Add to package.json: "homepage": "https://yourusername.github.io/youtube-clone"
# Add scripts: "predeploy": "npm run build", "deploy": "gh-pages -d build"
npm run deploy
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Top nav with search
│   ├── Sidebar.jsx         # Left navigation
│   ├── VideoCard.jsx       # Video thumbnail card (grid & list)
│   ├── VideoGrid.jsx       # Responsive grid with infinite scroll
│   └── CategoryBar.jsx     # Horizontal scrollable category chips
├── pages/
│   ├── Home.jsx            # Homepage with trending + categories
│   ├── Watch.jsx           # Video player + comments + related
│   ├── Search.jsx          # Search results
│   ├── Channel.jsx         # Channel profile
│   ├── Trending.jsx        # Trending page
│   └── Library.jsx         # Liked, Saved, History pages
├── context/
│   └── AppContext.jsx      # Global state (likes, saves, history)
├── utils/
│   ├── youtubeApi.js       # All YouTube Data API v3 calls
│   └── format.js           # Number, date, duration formatters
└── styles/
    └── global.css          # CSS variables, resets, utilities
```

## 🔑 API Quota

The YouTube Data API v3 has a **10,000 quota units/day** free tier. Typical usage:
- Search: 100 units/request
- Videos list: 1 unit/request
- Comments: 1 unit/request

For production, consider adding API key restrictions in Google Cloud Console (HTTP referrer restriction).

## 🛠️ Tech Stack

| Library | Purpose |
|---|---|
| React 18 | UI framework |
| React Router v6 | Client-side routing |
| react-player | YouTube video embedding |
| axios | HTTP requests |
| timeago.js | Relative time formatting |
| numeral.js | Number formatting (1.2M, 4.5K) |

## 📝 Notes

- **No backend required** — purely client-side
- **localStorage** used for likes, saves, and watch history
- The app gracefully handles API errors with retry buttons
- Comments may be disabled on some videos (API handles this)
- Related videos API (`relatedToVideoId`) may be deprecated in some regions — the app falls back gracefully
