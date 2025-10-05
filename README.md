# Hackathon Express + MongoDB Atlas Starter

A minimal, production-lean starter to ship APIs fast with Express, Mongoose, validation, and a sample 3rd‑party API call.

## Quickstart
```bash
# 1) Extract this folder, then in the project root:
cp .env.example .env
# Edit .env -> set MONGO_URI to your Atlas connection string

# 2) Install deps
npm install

# 3) Run in dev (with auto-reload)
npm run dev
# or
npm start
```

API will default to http://localhost:4000

## Structure
```
src/
  app.js               # Express app with middleware
  server.js            # Starts server and DB
  config/
    db.js              # Mongo connection
    index.js           # env config loader
  controllers/         # Route handlers (thin)
  models/              # Mongoose schemas
  routes/              # Route definitions
  services/            # Business logic & 3rd-party calls
  middlewares/         # Validation, errors, etc
  utils/               # helpers (async handler, logger)
requests/              # Sample REST client requests
```

## Sample endpoints
- `POST /api/users` create a user (Joi validation)
- `GET  /api/users` list users (includes demo 3rd‑party call)

## Tips for hackathons
- Add new resource: model -> service -> controller -> routes.
- Keep controllers thin; put logic in services.
- Use `middlewares/validate.js` with Joi schemas.
- Central errors via `middlewares/error.js` and `utils/asyncHandler.js`.
- Configure CORS and Helmet already included.
- For quick auth, consider JWTs or an API key header check.
- Fork a new `services/external.service.js` method per provider (Stripe, Slack, etc.).
