# Finafusion backend

This TypeScript/Express API sends booking and training form submissions to the configured email address through Resend. It does not store submissions in a database.

## Setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env`.
3. Set `RESEND_API_KEY`, `EMAIL_TO`, and `EMAIL_FROM`. `EMAIL_TO` can be your Gmail address. Resend requires the sender in `EMAIL_FROM` to be verified before sending.
4. Start the API with `npm run dev`.

The API listens on port `5000` by default. It exposes `POST /api/booking`, `POST /api/training`, and `GET /health`. The frontend already posts to the two form endpoints; set `VITE_API_URL` in the frontend deployment to this API's public URL when deploying.

Keep `.env` and the Resend API key private. Configure production environment variables with the backend host's secret manager instead of committing credentials.

## Checks

- `npm run typecheck`
- `npm run build`
