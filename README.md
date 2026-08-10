# Repro: bundledDev + non-root `base` → `/@vite/lazy` 404

## Setup

```bash
npm install
npm run dev
```

Open: http://localhost:5173/web-packages/

1. DevTools → Network → filter `@vite/lazy`
2. Click **Load lazy module**
3. Observe `GET /@vite/lazy?...` → **404**
4. Open the same URL with `/web-packages` inserted after origin → **200**
5. Change `base` to `'/'` in `vite.config.ts` → dynamic import works
6. `npm run build && npm run preview` under `/web-packages` → works

## Config

- `base: '/web-packages'`
- `experimental.bundledDev: true`
- dynamic `import('./LazyPanel')`
