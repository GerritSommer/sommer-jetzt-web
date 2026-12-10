# Sommer Jetzt Web

Sommer Jetzt is a personal site with a signed-in workspace for writing blog
posts and managing user accounts. The blog editor uses Tiptap for rich text
and highlighted code blocks. The read view displays HTML sanitized by the API.

This is the Ember frontend. The separate `sommer-jetzt-api` Rails service handles
sign-in, permissions, and persistence.

## Local setup

Use Node.js 22 or 24, npm, and [mkcert](https://github.com/FiloSottile/mkcert).
Start the Rails API using its README and confirm that
[https://localhost:3000/up](https://localhost:3000/up) responds.

From the root of this checkout:

```sh
npm ci
mkcert -install
mkdir -p ssl
mkcert -cert-file ssl/server.crt -key-file ssl/server.key localhost 127.0.0.1 ::1
npm run start
```

Run `mkcert -install` once per machine. Open
[https://localhost:4200](https://localhost:4200) and sign in with the development
account set up in Rails. The public home page and the design gallery at
`/design/components` are accessible without signing in.

The app defaults to `https://localhost:3000/api` in development. To use a
different API, set `EMBER_API_HOST` to its origin before starting Vite. Leave
`/api` off the value because the frontend adds it. Set Rails' `FRONTEND_ORIGINS`
to include the frontend's exact HTTPS origin.

## Checks

```sh
npm run lint
npm test
npm run build
```

`npm test` uses headless Chrome via Testem. `npm run build` writes the production
bundle to `dist/`.

## Deployment

Serve `dist/` over HTTPS with an SPA fallback to `index.html`. With a
same-origin deployment, leave `EMBER_API_HOST` unset and proxy `/api` to Rails
before applying the SPA fallback. For a separate API origin, build with
`EMBER_API_HOST=https://api.example.com npm run build` and configure the
frontend origin in Rails.

Frontend build settings are public. Keep credentials and local TLS keys out
of Git. See `deploy/README.md` in `sommer-jetzt-api` for the backend rollout
checklist. The frontend is released under the [MIT License](LICENSE).
