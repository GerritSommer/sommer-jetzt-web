# ember-ui

This README outlines the details of collaborating on this Ember application.
A short introduction of this app could easily go here.

## Prerequisites

You will need the following things properly installed on your computer.

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) (with npm)
- [Google Chrome](https://google.com/chrome/)

## Installation

- `git clone <repository-url>` this repository
- `cd ember-ui`
- `npm install`

## Running / Development

- `npm run start`
- Visit your app at [http://localhost:4200](http://localhost:4200).
- Visit your tests at [http://localhost:4200/tests](http://localhost:4200/tests).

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

See the [production rollout checklist](../../services/rails_api/deploy/README.md)
for migrations, proxy limits, secret rotation, and scheduled cleanup.

## Further Reading / Useful Links

- [ember.js](https://emberjs.com/)
- [Vite](https://vite.dev)
- Development Browser Extensions
  - [ember inspector for chrome](https://chrome.google.com/webstore/detail/ember-inspector/bmdblncegkenkacieihfhpjfppoconhi)
  - [ember inspector for firefox](https://addons.mozilla.org/en-US/firefox/addon/ember-inspector/)
