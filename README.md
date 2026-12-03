# MagicStream — Mobile App

The iOS and Android app for MagicStream, a movie streaming catalogue. Viewers browse movies, watch trailers and get personalised recommendations. Admins can add movies and edit reviews on the go.

Built with **Expo SDK 58**, **React Native 0.88**, **Expo Router**, **NativeWind** (Tailwind CSS for React Native) and **TanStack Query**. It talks to the MagicStream Go API (Gin + MongoDB), which lives in a separate repository, the same one the [web client](https://github.com/Cham-X/magic-stream-client) uses.

## Features

- **Browse** every movie in a poster grid, filtered by genre chips.
- **Movie pages** with poster, genres, ranking, admin review and the trailer, played inline with `react-native-youtube-iframe`. Nothing loads from YouTube until the viewer taps play. If a video can't be embedded, the app offers a "Watch it on YouTube" link instead.
- **For you**: recommendations based on the genres the user picked at sign-up.
- **Accounts**: register, sign in (both open as modals) and sign out from the Profile tab. Sessions use httpOnly cookies and refresh automatically.
- **Admin tools**: add a movie, and edit a movie's admin review from its page.

## Getting started

### Prerequisites

- Node.js 20.19+ (LTS recommended)
- The MagicStream Go API running on port `8080`
- One of: the **Expo Go** app on your phone, an Android emulator, or an iOS simulator (macOS only)

### Install and run

```bash
npm install
cp .env.example .env   # optional, see below
npx expo start
```

Then scan the QR code with Expo Go (Android) or the Camera app (iOS), or press `a` / `i` to open an emulator or simulator. Your phone must be on the same Wi-Fi as your computer.

### Pointing the app at the API

The API address is worked out in [`src/lib/api.ts`](src/lib/api.ts), in this order:

1. **`EXPO_PUBLIC_API_URL`** from `.env`, if set. Use this for a deployed server, e.g. `https://magic-stream-server.onrender.com`.
2. Otherwise, **the computer running `expo start`, on port 8080**. Expo knows its LAN address, so a real phone on the same Wi-Fi reaches your local API with no setup.
3. As a fallback, `http://10.0.2.2:8080` on the Android emulator, or `http://localhost:8080` elsewhere.

Give only the server address: the app adds `/api` itself, because every backend route lives under it (e.g. `GET /api/movies`).

When testing on a real phone, make sure the API listens on all network interfaces (not just `localhost`), your firewall allows port 8080, and the API's `ALLOWED_ORIGINS` permits the request.

`.env` is git-ignored. `EXPO_PUBLIC_*` values are built into the app and visible to anyone who has it, so never put secrets there.

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Start the Expo dev server |
| `npm run android` | Start and open on Android |
| `npm run ios` | Start and open on iOS |
| `npm run web` | Start the web version |
| `npm run lint` | Lint with ESLint (`expo lint`) |
| `npx tsc --noEmit` | Type-check |

## Screens

Routes are files in [`src/app`](src/app) ([Expo Router](https://docs.expo.dev/router/introduction/)).

| Route | Screen | Access |
| --- | --- | --- |
| `(tabs)/index` | **Browse**: all movies, genre filter | Everyone |
| `(tabs)/recommended` | **For you**: personal recommendations | Signed-in users (others see a sign-in prompt) |
| `(tabs)/profile` | **Profile**: account details, admin shortcuts, sign out | Everyone |
| `movie/[imdbId]` | Movie details and trailer | Signed-in users |
| `login`, `register` | Sign in / create account (modal) | Signed-out users |
| `admin/add-movie` | Add a movie | Admins |

## Project structure

```
src/
├── app/                 # Screens and navigation (Expo Router)
│   ├── (tabs)/          # Browse, For you, Profile
│   ├── admin/           # Admin-only screens
│   ├── movie/           # Movie detail screen
│   ├── login.tsx
│   └── register.tsx
├── components/
│   ├── auth/            # Sign-in prompt
│   ├── common/          # Logo, loading/empty/error views
│   ├── movies/          # Cards, grid, genre chips, form, trailer player, review editor
│   └── ui/              # Button, Screen, TextField
├── context/             # Auth context and provider
├── hooks/               # TanStack Query hooks, useAuth
├── lib/                 # Axios client, query client, helpers
├── services/            # API calls (auth, movies)
└── types/               # Shared TypeScript types
```

## Security notes

- **Auth tokens never reach JavaScript.** The API sets them as httpOnly cookies, which React Native's networking layer stores and sends automatically. On a `401`, the app calls `/api/auth/refresh` once, retries the request, and signs the user out if the refresh fails.
- **CSRF:** every request sends `X-Requested-With: XMLHttpRequest`, which the API requires for state-changing requests.

## Building for release

Use [EAS Build](https://docs.expo.dev/build/introduction/):

```bash
npx eas-cli@latest build --platform android   # or ios
```

Set `EXPO_PUBLIC_API_URL` to your deployed **https** API before building, because release builds can't use the dev-server address. The `ios/` and `android/` folders are generated from `app.json` (Continuous Native Generation) and are git-ignored; configure native settings there, not by hand.
