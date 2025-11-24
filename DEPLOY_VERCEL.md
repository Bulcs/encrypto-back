Serverless deployment (Vercel)

This backend provides serverless endpoints under the `api/` folder suitable for deployment on Vercel.

Available endpoints:

- `GET /api/ping` — health check
- `POST /api/encrypt` — body JSON `{ "text": "...", "pass": "..." }` returns `{ "hash": "..." }`
- `POST /api/decrypt` — body JSON `{ "text": "...", "pass": "..." }` returns `{ "decryptedData": "..." }`

Local testing with Vercel CLI:

```bash
cd encrypto-back
npm install
npx vercel dev
```

Notes:

- If you prefer to use the Vercel CLI globally: `npm i -g vercel` then `vercel dev`.
- If you prefer to use the Vercel CLI globally: `npm i -g vercel` then `vercel dev`.

Note about `vercel.json` and runtimes:

- You do not need a `vercel.json` to deploy these functions; Vercel will auto-detect the Node runtime for `api/` functions.
- If you add a `vercel.json` with a `functions` runtime, make sure the runtime string is one Vercel accepts (but most cases don't require setting it explicitly). If you previously saw an npm ENOENT error referencing `.vercel/builders/...`, remove the `vercel.json` or use the default auto-detection to avoid builder resolution issues.
