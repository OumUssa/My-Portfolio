# Oum Ussa’s portfolio

Vue 3, Vue Router, Pinia and Vite power the English and Khmer portfolio. The gallery and contact form use the existing Render API. The admin pages and API playground remain available at `/admin` and `/Engineering`.

## Local development

Use Node 24 and run the following commands.

```sh
npm ci
npm run dev
```

Run `npm test` for project formatting tests and `npm run build` to create the production bundle in `dist/`. Set `VITE_DEVTOOLS=true` in `.env.local` to show Vue DevTools. The optional public variable `VITE_TELEGRAM_USERNAME` enables the Telegram link. Supply a verified username without the @ sign.

## Content and checks

- Type `help` in the profile terminal for a list of commands. The terminal uses predefined responses and has no shell access.
- The skills and learning labels live in `SkillsSection.vue`. The timeline lives in `src/data/experience.js`.
- The gallery always includes this portfolio. The API controls which additional projects appear. Local screenshots, Khmer summaries and architecture notes for existing projects live in `src/data/showcase.js`. Update the matching screenshot when a project changes.
- The status panel fetches the website logo, validates the projects API response, and displays the browser’s connection protocol. Refresh repeats the requests. The proposed VPS diagram illustrates a future architecture. The app has no direct database or CI monitoring.

## Container

```sh
docker build -t oum-portfolio:local .
docker run --rm -p 127.0.0.1:8080:8080 oum-portfolio:local
```

Open [the local site](http://127.0.0.1:8080/). Unprivileged NGINX serves the Vite bundle and falls back to the SPA for page routes. The container health check requests `/mark.svg`. Vercel deployment can still use the existing `vercel.json`.

## GitHub Actions

The Portfolio workflow tests pull requests and pushes to main. It builds the image and checks both a static file and a project detail URL. A release requires a manual run on main with the deploy input enabled.

For the optional VPS release, configure a GitHub environment named `production`.

| Setting | Purpose |
| --- | --- |
| Variable `DOCKERHUB_USERNAME` | Docker Hub account that owns the oum-portfolio repository |
| Variable `VPS_TARGET` | SSH destination in user@host format |
| Secret `DOCKERHUB_TOKEN` | Token with push access to that repository |
| Secret `VPS_SSH_KEY` | Deployment key for the server account |
| Secret `VPS_KNOWN_HOSTS` | Verified SSH host key entry for the VPS |

The optional Telegram username belongs in repository variables because the image build runs before the production job.

The server needs Docker with Compose v2, curl, access to pull the image, and port 8080 free on loopback. The workflow publishes the tested image with the commit SHA and updates the Compose project `oum-portfolio`. A host reverse proxy must forward the public HTTPS domain to `http://127.0.0.1:8080`. Configure DNS, TLS certificates and external monitoring separately. The frontend origin must also be allowed by the Render API’s CORS configuration.
