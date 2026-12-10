# RPG Project

## Project structure

- `frontend/` contains the React UI and Vite entry point.
- `backend/` contains the Node API server, character data, player data, and server managers.
- `frontend/src/api.js` contains the browser API requests.

The character collection and player state are fetched from the backend instead of importing server data into the frontend.

## Development

```sh
npm install
npm run dev
```

This starts the Vite frontend and the backend API together. The frontend is served by Vite and proxies `/api` requests to the backend.

## Validation

```sh
npm run lint
npm run build
```
