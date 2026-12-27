# Dear Pahad website

Next.js, Redux Toolkit and Socket.IO.

## Start

1. Start the API in `dearpahad-backend` with `npm run dev`.
2. Start the website:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Settings

Copy `.env.example` to `.env.local` if the API is not on http://localhost:4000.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start for development |
| `npm run build`, then `npm start` | Start for production. The API must run during the build. |
| `npm run lint` | Check the code |

## Folders

| Folder in `src` | Content |
|---|---|
| `app` | Pages |
| `components` | Shared parts; `account`, `checkout`, `login`, `notifications` and `orders` have their own folders |
| `store` | Redux: `api` for all requests, `slices` for the state, `login.ts` for login and logout |
| `hooks` | What components use: cart, wishlist, session, shop, live updates |
| `server` | Data that is loaded on the server, for search engines |
| `data` | Texts, formats and settings |
