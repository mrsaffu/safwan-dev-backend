# Safwan Portfolio Backend

Express API for the Safwan Ahmad portfolio website. It serves content from checked-in JavaScript data modules and forwards contact-form submissions by SMTP email.

> **Implementation scope:** Portfolio routes read static files under `src/data`. This repository does not implement Mongoose models, database-backed content routes, JWT authentication, RBAC, user accounts, or session middleware. Project descriptions that mention those features describe showcased projects, not this API.

## Features

- Versioned JSON API under `/api/v1` by default.
- Portfolio, about, services, projects, experience, skills, education, certifications, and blog endpoints.
- Contact-form validation, honeypot handling, Nodemailer SMTP delivery, and contact-specific rate limiting.
- Health endpoint reporting process uptime and Mongoose connection state.
- CORS allowlist, Helmet security headers, response compression, request-header redaction, and centralized error responses.
- Vercel Express deployment configuration.

## Technology stack

| Area | Technology |
| --- | --- |
| Runtime | Node.js 24.x |
| HTTP server | Express 4 |
| Database library | Mongoose 9; optional connection only, no models |
| Email | Nodemailer over SMTP |
| Security / middleware | Helmet, CORS, express-rate-limit, compression |
| Logging | Pino, pino-http; pino-pretty in development |
| Module format | Native ES modules |
| Tests | Node.js built-in test runner |

Dependency versions are listed in `package.json` and locked in `package-lock.json`.

## Architecture and folder structure

Requests follow route → controller → service → static data. Contact submissions follow controller → service → SMTP.

~~~text
.
├── public/images/          # Image asset; Express static serving is disabled
├── src/
│   ├── app.js              # Express app, middleware, and route mounts
│   ├── server.js           # Startup and graceful shutdown
│   ├── config/             # Environment, MongoDB lifecycle, logger
│   ├── controllers/        # HTTP handlers and contact validation
│   ├── data/               # Static portfolio content
│   ├── middleware/         # Error handling, 404, rate limits, request logs
│   ├── routes/             # Health and API v1 routers
│   ├── services/           # Content assembly/filtering and SMTP delivery
│   └── utils/              # ApiResponse, ApiError, asyncHandler
├── tests/app.test.js
├── package.json
├── package-lock.json
├── nodemon.json
└── vercel.json
~~~

See [BACKEND_DOCUMENTATION.md](./BACKEND_DOCUMENTATION.md) for full module details and endpoint contracts.

## Prerequisites and local setup

- Node.js 24.x and npm.
- SMTP credentials if contact email delivery is required.
- A MongoDB URI only if a MongoDB connection is desired. Current content routes do not query MongoDB.

~~~bash
git clone https://github.com/mrsaffu/safwan-dev-backend.git
cd safwan-dev-backend
npm ci
~~~

Create a `.env` file in the backend project root. It is ignored by Git; do not commit secrets.

~~~dotenv
NODE_ENV=development
PORT=5000
API_PREFIX=/api/v1
CLIENT_ORIGINS=http://localhost:5173

# Optional; portfolio content is currently static.
MONGODB_URI=

# Optional; required for contact email delivery.
EMAIL_PROVIDER=nodemailer
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=sender@example.com
SMTP_PASSWORD=replace-with-provider-credential
CONTACT_NOTIFICATION_EMAIL=inbox@example.com

LOG_LEVEL=info
~~~

Run `npm run dev`. Default local API URL: `http://localhost:5000`.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Nodemon; watches `src` |
| `npm start` | Start with Node |
| `npm test` | Run the Node.js test suite |
| `npm run lint` | Run ESLint with no warnings allowed |
| `npm run format` | Format JavaScript source files under `src` |

JSON and URL-encoded request bodies are limited to 10 KB.

## Environment variables

Defaults are defined in `src/config/env.js`.

| Variable | Default | Description |
| --- | --- | --- |
| `NODE_ENV` | `development` | Logger output; Helmet CSP is enabled only in production |
| `PORT` | `5000` | HTTP listen port |
| `API_PREFIX` | `/api/v1` | Prefix for versioned API routes |
| `CLIENT_ORIGINS` | `http://localhost:5173` | Comma-separated CORS allowlist; takes precedence over `CLIENT_ORIGIN` |
| `CLIENT_ORIGIN` | Empty | Legacy single-origin fallback |
| `CLIENT_NETWORK_ORIGIN` | Empty | Optional additional CORS origin |
| `MONGODB_URI` | Empty | Optional Mongoose URI; missing value skips the connection |
| `RATE_LIMIT_WINDOW_MS` | `900000` | General API window in milliseconds (15 minutes) |
| `RATE_LIMIT_MAX` | `100` | General requests per window |
| `CONTACT_RATE_LIMIT_WINDOW_MS` | `3600000` | Contact window (1 hour) |
| `CONTACT_RATE_LIMIT_MAX` | `5` | Contact submissions per window |
| `EMAIL_PROVIDER` | `nodemailer` | Current SMTP service requires this value |
| `SMTP_HOST` | Empty | SMTP server hostname |
| `SMTP_PORT` | `587` | SMTP port; 465 enables Nodemailer TLS mode |
| `SMTP_USER` | Empty | SMTP username and sender address |
| `SMTP_PASSWORD` | Empty | SMTP credential; store as a deployment Secret |
| `CONTACT_NOTIFICATION_EMAIL` | Empty | Recipient inbox for contact messages |
| `LOG_LEVEL` | `info` | Pino log level |

In Vercel, set backend values in the backend project's Environment Variables and redeploy after changes. The frontend's `VITE_API_BASE_URL` belongs to the frontend project and is not read by this backend.

## API overview

All routes are public; no bearer token, JWT, cookie session, or role is required.

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/` | API metadata |
| GET | `/health` | Uptime, timestamp, database state |
| GET | `/api/v1` | API name and version |
| GET | `/api/v1/portfolio` | Homepage payload |
| GET | `/api/v1/about` | About page |
| GET | `/api/v1/services` | Service list |
| GET | `/api/v1/services/:slug` | Service detail |
| GET | `/api/v1/projects` | Project list; `category` and `search` filters |
| GET | `/api/v1/projects/:slug` | Project detail |
| GET | `/api/v1/experience` | Experience overview |
| GET | `/api/v1/skills` | Skills and tools |
| GET | `/api/v1/education` | Education |
| GET | `/api/v1/certifications` | Certifications |
| GET | `/api/v1/blogs` | Blog list; `category` and `search` filters |
| GET | `/api/v1/blogs/:slug` | Article with related/adjacent articles |
| POST | `/api/v1/contact` | Validate and email a contact message |

Contact JSON requires `name`, `email`, `subject`, and `message` strings. Optional `website` is a honeypot; a non-empty value returns success without sending email. Full request/response examples are in the technical documentation.

## Response and error format

Success:

~~~json
{
  "success": true,
  "data": {},
  "message": "Success",
  "meta": {}
}
~~~

Errors use `success`, `message`, and `errors`. Current routes return 404 for unknown routes/slugs, 422 for contact validation, 429 for rate limits, 503 for missing SMTP settings, 502 for SMTP delivery failure, and 500 for unexpected errors. Production responses do not include stack traces.

## Authentication and database

No authentication or authorization is implemented. CORS allows an `Authorization` request header, but the API does not verify bearer tokens.

Mongoose connection is optional. If `MONGODB_URI` is unset, startup continues and `/health` reports a disconnected state. Current portfolio data is static; there are no model schemas, indexes, or database-backed routes.

## Vercel deployment

1. Connect the backend repository. For a monorepo, use the directory containing this `package.json` and `vercel.json` as the project root.
2. Use Node.js compatible with the declared 24.x engine.
3. Add `CLIENT_ORIGINS` and SMTP values in the backend project's Environment Variables.
4. Deploy. `vercel.json` selects the Express framework and defines no custom rewrites or build command.
5. Redeploy after changing environment variables.
6. Check `/health` and representative API routes. The health route does not test SMTP.

Point the separately deployed frontend's `VITE_API_BASE_URL` to this backend's `/api/v1` URL.

## Security practices

- Keep SMTP and MongoDB credentials in environment variables; use Secret type for credentials.
- Set `CLIENT_ORIGINS` to exact trusted origins.
- Request headers are redacted in HTTP logs; health requests are excluded from automatic request logging.
- Helmet security headers are enabled; CSP is disabled outside production.
- Body parsing is limited to 10 KB. Contact fields are normalized and validated; HTML email content is escaped.
- Contact messages are emailed but not persisted.
- Rate limits use express-rate-limit's in-memory store and are not shared across serverless instances.
- Do not put private/admin data on current public routes.

## Troubleshooting

**Health says `database: disconnected`.**

Expected when `MONGODB_URI` is empty. Static portfolio content still works.

**Contact returns 503.**

Check `EMAIL_PROVIDER=nodemailer` and that `SMTP_HOST`, `SMTP_USER`, `SMTP_PASSWORD`, and `CONTACT_NOTIFICATION_EMAIL` are present in the backend deployment environment. Redeploy afterward.

**Contact returns 502.**

SMTP is configured but delivery failed. Check provider credentials, host/port, account security, and runtime logs. Do not log or share the password.

**Browser reports CORS failure.**

Set `CLIENT_ORIGINS` to the exact frontend origin (scheme and host, no path), then redeploy. Separate origins are comma-separated.

**Route or slug returns 404.**

Check `API_PREFIX` and exact path/slug spelling.

**API returns 429.**

The general or contact rate limit was exceeded; wait for the configured window to reset.

## Maintenance

Keep route mounting in `src/routes/v1/index.js`, HTTP validation in controllers, and content logic in services. Update this overview and [BACKEND_DOCUMENTATION.md](./BACKEND_DOCUMENTATION.md) when routes, environment variables, or response contracts change.
