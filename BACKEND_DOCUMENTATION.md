# Backend Technical Documentation

This document describes the implementation currently present in this repository. It separates implemented behavior from future features mentioned in static portfolio content.

## 1. Scope and status

This Express 4 REST API runs on Node.js 24.x. It serves portfolio data from JavaScript modules under `src/data`. The only write operation is a public contact form that validates and sends email through Nodemailer SMTP.

Mongoose is a dependency and has an optional connection bootstrap, but the repository currently has no model schemas, database-backed routes, JWT authentication, password hashing, RBAC, user accounts, or session middleware. There is no API pagination, OpenAPI specification, or generated schema. Portfolio project descriptions mentioning JWT/RBAC describe other showcased projects, not this API.

## 2. System architecture

~~~mermaid
flowchart LR
  Client[Frontend or API client] --> Vercel[Vercel Express deployment]
  Vercel --> App[Express app]
  App --> Global[Helmet, CORS, compression, logging, parsers]
  Global --> Routes[Health and API v1 routers]
  Routes --> Controller[Controller]
  Controller --> Service[Service]
  Service --> Data[Static JavaScript content]
  Service --> SMTP[Nodemailer SMTP]
  Bootstrap[server.js startup] -. optional connection .-> Mongo[(MongoDB via Mongoose)]
  Health[GET /health] -. reads connection state .-> Mongo
~~~

### Content request flow

1. `src/config/env.js` loads local `.env` via dotenv and applies defaults.
2. `src/server.js` attempts the optional Mongo connection, then calls `app.listen` using `PORT` (default 5000).
3. Express applies global security, CORS, compression, request logging, and body parsing.
4. The API prefix (default `/api/v1`) applies the general rate limiter and mounts the v1 router.
5. A feature router calls its controller. Controllers call services, which read/assemble static data and return an `ApiResponse`.
6. Unmatched requests go to the 404 handler; forwarded/thrown errors go to centralized error handling.

### Contact flow

1. The route applies the contact-specific limiter.
2. The controller normalizes and validates `name`, `email`, `subject`, `message`, and `website`.
3. A non-empty `website` honeypot returns synthetic HTTP 201 success without sending email.
4. Otherwise, the service checks SMTP settings, creates a cached Nodemailer transporter, escapes HTML, and sends to `CONTACT_NOTIFICATION_EMAIL`.
5. Missing configuration returns 503. Transport failure is logged server-side and returns 502.

## 3. Repository modules

| Path | Responsibility |
| --- | --- |
| `src/app.js` | Express app, proxy trust, Helmet, CORS, compression, request logs, parsers, root/health/API mounts, error middleware. |
| `src/server.js` | Optional Mongoose startup, HTTP listener, graceful signals, unhandled-rejection logging. |
| `src/config/env.js` | dotenv loading and environment defaults. |
| `src/config/db.js` | Optional Mongoose connection/disconnection. |
| `src/config/logger.js` | Pino logger; pretty output in development. |
| `src/controllers` | HTTP handlers; contact validation is in `contact.controller.js`. |
| `src/services` | Content assembly/filtering and email delivery. |
| `src/data` | Static about, blogs, certifications, education, experience, portfolio, projects, services, and skills content. |
| `src/routes/health.routes.js` | `GET /health`. |
| `src/routes/v1` | API root and feature routers mounted under `API_PREFIX`. |
| `src/middleware` | Error mapping, not-found, rate limits, request logging. |
| `src/utils` | Standard response, operational error, async wrapper. |
| `public/images` | Image asset; Express static middleware is commented out, so the app does not serve this directory. |
| `tests/app.test.js` | Tests health/root/API root/portfolio/contact validation and project consistency. |

The repository ignores local environment files. Do not commit or share `.env` values.

## 4. Middleware execution order

Middleware is mounted in `src/app.js` in this order:

1. **Proxy trust:** `app.set('trust proxy', 1)` only when Vercel sets `process.env.VERCEL`.
2. **Helmet:** security headers are enabled. CSP is disabled unless `NODE_ENV` is `production`; production uses Helmet defaults.
3. **CORS:** origins come from `CLIENT_ORIGINS` or fallback `CLIENT_ORIGIN`, optional `CLIENT_NETWORK_ORIGIN`, and localhost Vite origins in development. Requests without an Origin are allowed. Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS. Allowed headers: Content-Type and Authorization. Preflight success is 204. Credentials are not enabled.
4. **Compression:** response compression.
5. **pino-http:** status-based request logging; redacts complete `req.headers`; skips automatic logging for exact `/health` requests.
6. **Body parsing:** JSON and URL-encoded forms, each limited to 10 KB; URL-encoded parsing uses `extended: true`.
7. **Root and health routes:** `GET /` and `/health` are outside the API prefix and general limiter.
8. **General limiter:** applies to all requests mounted at `API_PREFIX`, including API root and contact.
9. **Feature routers.**
10. **Not-found handler:** creates an operational 404.
11. **Error handler:** serializes the final error response.

The contact limiter runs inside `POST /contact` after the general API limiter. Both use express-rate-limit's default in-memory store; Vercel instances do not share counts. A blocked CORS origin is passed as a normal Error and currently becomes a generic unexpected 500, not a dedicated 403.

## 5. API contract

### 5.1 Base paths and access

The default prefix is `/api/v1` and can be changed with `API_PREFIX`. Every route is public. No pagination is implemented.

### 5.2 Endpoint index

| Method | Path | Inputs | Auth | Result |
| --- | --- | --- | --- | --- |
| GET | `/` | None | Public | API name, version, health path, API prefix |
| GET | `/health` | None | Public | Uptime, Mongoose connection label, ISO timestamp |
| GET | `/api/v1` | None | Public | API name and version |
| GET | `/api/v1/portfolio` | None | Public | Homepage payload |
| GET | `/api/v1/about` | None | Public | About content |
| GET | `/api/v1/services` | None | Public | Service list and shared metadata |
| GET | `/api/v1/services/:slug` | Path `slug` | Public | Service with related services |
| GET | `/api/v1/projects` | Optional `category`, `search` | Public | Filtered projects and metadata |
| GET | `/api/v1/projects/:slug` | Path `slug` | Public | Project record |
| GET | `/api/v1/experience` | None | Public | Experience, education, certifications, hero fields |
| GET | `/api/v1/skills` | None | Public | Skills-page payload |
| GET | `/api/v1/education` | None | Public | Education overview |
| GET | `/api/v1/certifications` | None | Public | Certification overview |
| GET | `/api/v1/blogs` | Optional `category`, `search` | Public | Filtered articles and metadata |
| GET | `/api/v1/blogs/:slug` | Path `slug` | Public | Article, related and adjacent articles |
| POST | `/api/v1/contact` | JSON body below | Public; rate limited | Email acknowledgement |

Paths use the default prefix. Changing `API_PREFIX` moves all versioned routes; root and health paths are unchanged.

### 5.3 Query parameters

**Projects listing**

- Example request: `GET /api/v1/projects?category=Full%20Stack&search=booth`.
- `category` exactly matches the record's `category`. `All Projects` skips category filtering.
- `search` is trimmed/lowercased and searches title, short description, and technology names.
- Records are sorted by `order` before filtering.
- Response includes `projects`, `filters`, `stats`, `developmentProcess`, `technologies`, and `total`.

**Blogs listing**

- Example request: `GET /api/v1/blogs?category=Backend&search=REST`.
- Records are sorted newest-first by `publishedAt`.
- `category` exactly matches the record; `All Posts` skips category filtering.
- `search` is trimmed/lowercased and searches title, excerpt, category, and tags.
- Response includes `posts`, `featured`, `categories`, `topics`, `stats` (article count, average read time, topic count), and `total`.
- Slug detail lookup is exact. Related articles use tag overlap, limited to four; `previous` is older and `next` is newer in newest-first ordering.

Both lists filter in memory and have no page/limit/offset/cursor inputs.

### 5.4 Success envelopes and returned data

All successful routes use:

~~~json
{
  "success": true,
  "data": {},
  "message": "Success",
  "meta": {}
}
~~~

For example, `GET /api/v1` returns:

~~~json
{
  "success": true,
  "data": {
    "name": "Safwan Ahmad Portfolio API",
    "version": "v1"
  },
  "message": "Success",
  "meta": {}
}
~~~

| Endpoint | Data fields |
| --- | --- |
| `GET /` | `name`, `version`, `health`, `api` |
| `GET /health` | `uptimeSeconds`, `database`, `timestamp` |
| `GET /api/v1` | `name`, `version` |
| `GET /portfolio` | `about`, `heroStats`, `skills`, `services`, `projects`, `experience`, `education`, `certifications`, `blog` |
| `GET /about` | `profile`, `story`, `values`, `interests`, `journey`, `certifications`, `education` |
| `GET /services` | `services`, `developmentProcess`, `technologies` |
| `GET /services/:slug` | Service record plus `relatedServicesResolved` and `technologiesUsed` |
| `GET /projects` | `projects`, `filters`, `stats`, `developmentProcess`, `technologies`, `total` |
| `GET /projects/:slug` | Project detail record |
| `GET /experience` | `heroStats`, `heroQuote`, `experience`, `education`, `certifications` |
| `GET /skills` | `heroStats`, `heroQuote`, `categories`, `skills`, `tools`, `softSkills`, `learningApproach`, `footerStats` |
| `GET /education` | `heroStats`, `education` |
| `GET /certifications` | `heroStats`, `certifications` |
| `GET /blogs` | `posts`, `featured`, `categories`, `topics`, `stats`, `total` |
| `GET /blogs/:slug` | Article plus `related`, `previous`, `next` |
| `POST /contact` | `submitted` boolean |

Project records commonly contain slug, title, category, descriptions, technologies, URLs, featured/order values, and detail sections; `screenshots` is present on some. Service records contain descriptions, technologies, benefits, deliverables, process, FAQs, CTA, and related-service references. Blog records contain slug/title/category/excerpt/dates/reading time/tags/takeaways/sections, with some optional fields. These are source data shapes, not database schemas.

### 5.5 Contact request

- **Route:** `POST /api/v1/contact`
- **Content-Type:** `application/json`
- **Authentication:** none
- **Rate limit:** general API plus contact-specific limiter.

| Field | Required | Validation |
| --- | --- | --- |
| `name` | Yes | String; trimmed/control characters removed; 2–100 characters |
| `email` | Yes | String, max 254 characters, email regex |
| `subject` | Yes | String; trimmed/control characters removed; 3–120 characters |
| `message` | Yes | String; trimmed; 10–5000 characters |
| `website` | No | Honeypot; non-empty returns fake success without email delivery |

Request:

~~~json
{
  "name": "Example Sender",
  "email": "sender@example.com",
  "subject": "Project inquiry",
  "message": "I would like to discuss a portfolio project."
}
~~~

Successful delivery returns HTTP 201:

~~~json
{
  "success": true,
  "data": { "submitted": true },
  "message": "Thanks for reaching out. I’ll get back to you soon.",
  "meta": {}
}
~~~

Messages are emailed but not persisted.

### 5.6 Error contract

~~~json
{
  "success": false,
  "message": "Please review your message and try again.",
  "errors": [
    {
      "field": "name",
      "message": "Name must be between 2 and 100 characters."
    }
  ]
}
~~~

| Status | Current cause |
| --- | --- |
| 404 | Unknown route or project/service/blog slug |
| 422 | Contact validation failure |
| 429 | General or contact rate limit exceeded |
| 503 | Nodemailer provider selection or required SMTP setting unavailable |
| 502 | SMTP transport failure |
| 500 | Unexpected error; generic production message |

The handler includes `stack` only for unexpected errors in development. Operational `ApiError` messages are returned safely. Unexpected errors are logged server-side with path and method.

## 6. Controller and service responsibilities

| Feature | Controller | Service |
| --- | --- | --- |
| About | Send page response | Select page sections from static module |
| Portfolio | Send homepage response | Assemble sections and first three featured projects using projects service |
| Projects | Read query or slug | Sort/filter, exact-slug lookup |
| Services | Send list/detail response | Resolve static services and related-service references |
| Blogs | Read query or slug | Sort/filter, compute stats, related tags, previous/next |
| Experience, skills, education, certifications | Send page response | Assemble data modules |
| Contact | Normalize/validate and handle honeypot | Check SMTP config, create transporter, send email, map provider errors |

Controllers generally use `asyncHandler` so rejected promises reach error middleware. Content services are synchronous; SMTP delivery is asynchronous.

## 7. Database schemas, relationships, indexes

Mongoose is used only for connection lifecycle and health-state reporting:

- `MONGODB_URI` is optional; if empty, startup logs a warning and continues.
- If set, startup calls `mongoose.connect` with an 8-second server-selection timeout.
- An initial connection failure is logged and exits the process.
- SIGINT/SIGTERM closes the HTTP server and calls `mongoose.disconnect`.
- `GET /health` maps Mongoose connection readyState to a string label.

No schemas, models, indexes, relationships, migrations, seeds, or database access layer currently exist. All content remains in `src/data`. Adding `MONGODB_URI` alone does not migrate data or make endpoints database-backed.

## 8. Authentication, authorization, and sessions

No auth/session workflow exists: no JWT signing/verification, password hashing, user model, roles, access-control middleware, cookies, or session store. All routes, including contact, are public. CORS allows the Authorization header, but the backend does not consume it as a credential.

Treat auth/RBAC as future work. Define identity, token/session lifetime, password storage, access rules, secret rotation, and tests before adding private routes.

## 9. Environment configuration

Defaults below are from `src/config/env.js`.

| Variable | Default | Purpose |
| --- | --- | --- |
| `NODE_ENV` | `development` | Logger transport; Helmet CSP is enabled only in production |
| `PORT` | `5000` | HTTP listen port |
| `API_PREFIX` | `/api/v1` | Versioned router mount |
| `CLIENT_ORIGINS` | `http://localhost:5173` | Comma-separated CORS allowlist |
| `CLIENT_ORIGIN` | Empty | Single-origin fallback when CLIENT_ORIGINS is unset |
| `CLIENT_NETWORK_ORIGIN` | Empty | Additional allowed origin |
| `MONGODB_URI` | Empty | Optional Mongo connection |
| `RATE_LIMIT_WINDOW_MS` | `900000` | General limiter window in ms |
| `RATE_LIMIT_MAX` | `100` | General requests per window |
| `CONTACT_RATE_LIMIT_WINDOW_MS` | `3600000` | Contact limiter window |
| `CONTACT_RATE_LIMIT_MAX` | `5` | Contact requests per window |
| `EMAIL_PROVIDER` | `nodemailer` | Current service supports this provider only |
| `SMTP_HOST` | Empty | SMTP hostname |
| `SMTP_PORT` | `587` | SMTP port; 465 sets secure mode |
| `SMTP_USER` | Empty | SMTP username and From address |
| `SMTP_PASSWORD` | Empty | SMTP password/app password |
| `CONTACT_NOTIFICATION_EMAIL` | Empty | Recipient inbox |
| `LOG_LEVEL` | `info` | Pino log level |

`CLIENT_ORIGINS` takes precedence over `CLIENT_ORIGIN`; values are comma-split, trimmed, and empty items removed. Development also allows localhost and 127.0.0.1 on port 5173.

SMTP is configured only if provider is `nodemailer` and host, user, password, and recipient are all truthy. There is no `SMTP_SECURE` variable, OAuth, alternate mail API, or retry queue. Configure Vercel variables on the backend project and redeploy after edits. Store the SMTP password as a Secret. Frontend `VITE_API_BASE_URL` is not read here.

## 10. Third-party integrations and dependencies

| Package/integration | Actual use |
| --- | --- |
| Express | HTTP application and routers |
| cors | Origin and preflight handling |
| helmet | Security headers |
| compression | Response compression |
| express-rate-limit | General/contact throttles |
| dotenv | Local environment file loading |
| mongoose | Optional MongoDB connection state |
| nodemailer | SMTP contact email |
| pino and pino-http | Structured app/request logs |
| pino-pretty | Development-readable logs |
| Node built-ins | Test runner and assertions |
| Vercel | Host; Express framework selected in `vercel.json` |

No OAuth, payment, analytics, external content API, queue, or cloud-storage client is included.

## 11. Security implementation and limits

Implemented controls:

- Helmet security headers; CSP follows Helmet defaults only in production.
- Exact-origin CORS allowlist; credentialed CORS is not enabled.
- Vercel proxy trust only when the platform sets `VERCEL`.
- 10 KB body-parser limit.
- General and stricter contact rate limits.
- Contact input trimming, length/email validation, and control-character removal from name/subject.
- HTML escaping before composing contact email.
- Full request-header redaction in HTTP logs.
- Generic production response for unexpected errors; stack traces are not returned in production.
- Credentials are environment-based, not source constants.

Limitations:

- No authentication, authorization, private routes, sessions, or CSRF/session controls.
- In-memory limiter counts are not shared across Vercel instances.
- Contact messages are not persisted or queued; provider outage returns an error.
- CORS callback errors currently become generic 500 responses.
- No database schema/index/migration layer exists.
- Public content is source-controlled.

## 12. Vercel deployment and production considerations

`vercel.json` declares `"framework": "express"` and no custom builds, functions, rewrites, or region settings. `package.json` declares Node 24.x and the repository contains `package-lock.json`. There is no project-specific build script. Deploy from the directory containing package/config files.

Production checklist:

1. Set the Vercel project root to the backend package/config directory.
2. Use Node compatible with 24.x.
3. Set `CLIENT_ORIGINS` to the exact frontend origin.
4. Add SMTP variables if contact email is required; mark `SMTP_PASSWORD` Secret.
5. Add `MONGODB_URI` only when Mongo connection is required.
6. Redeploy after environment changes.
7. Check `/`, `/health`, `/api/v1`, and a content route.
8. Test contact delivery with a controlled submission; inspect runtime logs on 502 without exposing secrets or message bodies.

Health reports uptime and Mongoose state. It does not query MongoDB, test SMTP connectivity, or perform an end-to-end mail delivery.

## 13. Logging, maintenance, debugging

- `LOG_LEVEL` defaults to `info`.
- Development uses pino-pretty; other environments emit JSON logs.
- HTTP logs redact `req.headers`; exact health requests are skipped.
- Unexpected errors are logged with path/method. SMTP failures are logged by contact service.
- Never log credentials, authorization headers, or full contact bodies.
- Correlate the response path/status with Vercel runtime logs.
- The six tests in `tests/app.test.js` cover health/root/API root/portfolio/contact validation and project consistency. SMTP success and live MongoDB are not tested.

## 14. Extension guidelines

For a content feature:

1. Add static data or design a model/migration/seed approach if persistence is required.
2. Add service logic for assembly/filtering.
3. Add a controller using `asyncHandler` and `ApiResponse`.
4. Add a route and mount it in `src/routes/v1/index.js`.
5. Use `ApiError` for expected failures and preserve the response envelope.
6. Add route, success, validation, and failure tests.
7. Update this file and `README.md` in the same change.

Before adding authentication, define identity, token/session lifetime, password storage, authorization rules, secret rotation, and tests. Do not infer authentication from the allowed Authorization header.

Before moving static content to MongoDB, add schemas, indexes, query logic, migration strategy, connection behavior, and tests. No automated migration exists.
