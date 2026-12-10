# Sommer Jetzt Web

Ember frontend for the standalone `sommer-jetzt-api` Rails service.

## Prerequisites

You will need the following things properly installed on your computer.

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) (with npm)
- [Google Chrome](https://google.com/chrome/)

## Installation

- `git clone <repository-url>` this repository
- `cd sommer-jetzt-web`
- `npm ci`

## Running / Development

Generate a local HTTPS certificate with [mkcert](https://github.com/FiloSottile/mkcert).
Run `mkcert -install` once if your machine does not already trust its local CA.

```sh
mkdir -p ssl
mkcert -cert-file ssl/server.crt -key-file ssl/server.key localhost 127.0.0.1 ::1
npm run start
```

Open [https://localhost:4200](https://localhost:4200).
Start Rails separately at `https://localhost:3000`. Keep the generated TLS
files and local environment overrides outside Git.

### Code Generators

Make use of the many generators for code, try `npm exec ember help generate` for more details

### Running Tests

- `npm run test`

### Linting

- `npm run lint`
- `npm run lint:fix`

### Building

- `npm exec vite build --mode development` (development)
- `npm run build` (production)

### Deploying

Build with `EMBER_API_HOST=https://api.example.com npm run build` when the API
uses another origin. Omit `EMBER_API_HOST` for a same-origin API at `/api`.
The development default remains `https://localhost:3000`.
Serve `dist/` over HTTPS with an SPA fallback to `index.html`.
Configure the Rails API's `FRONTEND_ORIGINS` to include the frontend origin.
The client captures CSRF tokens from API response headers when the API cookie
is not readable from the frontend hostname.

See `deploy/README.md` in the `sommer-jetzt-api` repository for the backend
rollout checklist.

## Further Reading / Useful Links

- [ember.js](https://emberjs.com/)
- [Vite](https://vite.dev)
- Development Browser Extensions
  - [ember inspector for chrome](https://chrome.google.com/webstore/detail/ember-inspector/bmdblncegkenkacieihfhpjfppoconhi)
  - [ember inspector for firefox](https://addons.mozilla.org/en-US/firefox/addon/ember-inspector/)
