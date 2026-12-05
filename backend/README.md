# Finafusion backend

This TypeScript/Express API sends booking and training form submissions to the configured email address through Resend. It does not store submissions in a database.

## Setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env`.
3. Set `RESEND_API_KEY`, `EMAIL_TO`, and `EMAIL_FROM`. `EMAIL_TO` can be your Gmail address. Resend requires the sender in `EMAIL_FROM` to be verified before sending.
4. Start the API with `npm run dev`.

The API listens on port `5000` by default. It exposes `POST /api/booking`, `POST /api/training`, and `GET /health`. The frontend already posts to the two form endpoints; set `VITE_API_URL` in the frontend deployment to this API's public URL when deploying.

Keep `.env` and the Resend API key private. Configure production environment variables with the backend host's secret manager instead of committing credentials.

## Deploying to Render

The repository root contains a `render.yaml` Blueprint for deploying the API and frontend together. In Render, create a new Blueprint from the GitHub repository and provide these values when prompted:

- API `FRONTEND_ORIGIN`: comma-separated allowed origins, including the frontend's `onrender.com` URL and custom domains: `https://artistrybyfina-site.onrender.com,https://artistrybyfina.com,https://www.artistrybyfina.com`. If Render assigns a different service URL, use that URL instead.
- API `RESEND_API_KEY`, `EMAIL_FROM`, and `EMAIL_TO`: configure the Resend key and verified sender/recipient.
- Frontend `VITE_API_URL`: the API's public URL, such as `https://artistrybyfina-api.onrender.com`.

The Blueprint registers `artistrybyfina.com` and `www.artistrybyfina.com` on the static site. In Namecheap, add the DNS records Render displays for both domains; leave the domain's nameservers unchanged. After DNS verification, save the API's `FRONTEND_ORIGIN` setting to redeploy it.

## Checks

- `npm run typecheck`
- `npm run build`
