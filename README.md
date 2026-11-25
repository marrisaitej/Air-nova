# AirNova

AirNova is a Next.js air-quality dashboard with Google OAuth and email/password authentication.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local`. The default `DATABASE_URL` creates a local SQLite database at `prisma/dev.db`.
3. Configure `AUTH_SECRET` and `AUTH_URL`.
4. Run `npm run db:generate`, then `npm run db:migrate -- --name init`.
5. Run `npm run dev` and open [http://localhost:3000](http://localhost:3000).

The local SQLite database needs no separate server or credentials. To use PostgreSQL
instead, change the datasource provider in `prisma/schema.prisma` to `postgresql`
and set `DATABASE_URL` to your PostgreSQL connection string.

Generate an Auth.js secret with:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

## Google sign-in

Create an OAuth 2.0 Web application in Google Cloud Console and set:

- Authorized JavaScript origin: `http://localhost:3000`
- Authorized redirect URI: `http://localhost:3000/api/auth/callback/google`

Place the resulting client ID and client secret in `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET`. For production, add your production origin and callback URL in Google Cloud Console and set `AUTH_URL` to the deployed origin.

## Email/password and reset

Users can create an account with email and password. Passwords are hashed with bcrypt before storage. Password reset links use random single-use tokens stored as SHA-256 hashes and expire after 30 minutes.

Configure an SMTP service in `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, and `EMAIL_FROM` to deliver reset emails. Port 465 uses implicit TLS; other ports use the SMTP transport's normal STARTTLS behavior.

Email/password sign-in and registration work with the local SQLite database. Google sign-in requires OAuth credentials. Password reset also requires working SMTP credentials. The UI reports missing optional service configuration instead of simulating a successful sign-in.

## Validation

```powershell
npm run lint
npm run build
```

## Animated Earth

The dashboard globe uses locally hosted surface, relief, and cloud maps from the
[Three.js planet texture collection](https://github.com/mrdoob/three.js/tree/dev/examples/textures/planets).
They are stored in `public/textures` so the globe does not need to fetch imagery
from a third-party server at runtime. The surface and cloud layer rotate at
different speeds, and the globe can be turned by dragging.
