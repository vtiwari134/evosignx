# Deploying the API to Render with Supabase Postgres

## Before deployment

1. Put this project in a GitHub repository. Render deploys from that repository.
2. Create a Supabase project in the region nearest your Render service.
3. In Supabase, open **Connect** and copy the **Session pooler** connection string (port `5432`). It works from IPv4-only hosting and is appropriate for this long-running API.
4. Create a Render **Key Value** instance (or use another managed Redis service). The API needs Redis for rate limiting; Celery needs it for queued emails and scheduled jobs.

## Import the supplied database backup

`evolaxis_esign_db_backup (1).sql` is a PostgreSQL *custom-format* dump despite its extension. Do not paste it into the Supabase SQL Editor.

Use PostgreSQL client tools and the Supabase **direct** connection string for the import:

```bash
pg_restore --no-owner --no-privileges --clean --if-exists \
  --dbname="postgresql://postgres:YOUR_PASSWORD@db.PROJECT_REF.supabase.co:5432/postgres?sslmode=require" \
  "evolaxis_esign_db_backup (1).sql"
```

The direct connection endpoint is normally IPv6-only, so run this from a network with IPv6 or from a Supabase-compatible environment. If the project is empty, omit `--clean --if-exists`. Confirm the import in the Supabase Table Editor under the `esign` schema.

## Create the Render service

1. In Render, choose **New > Blueprint**, connect the GitHub repository, and select `render.yaml`.
2. At the repository root in Render, set these secret environment variables:
   - `DATABASE_URL`: the Supabase **Session pooler** URL.
   - `REDIS_URL`, `CELERY_BROKER_URL`, and `CELERY_RESULT_BACKEND`: your Redis URLs. Use databases `/0`, `/1`, and `/2` respectively.
   - `ENCRYPTION_KEY`: a unique 32-byte secret.
   - `APP_BASE_URL`: the final Render API URL.
   - `APP_FRONTEND_URL` and `CORS_ORIGINS`: the final frontend URL. `CORS_ORIGINS` must be a JSON array, e.g. `["https://app.example.com"]`.
   - SMTP variables if email delivery is enabled.

## Local signing demo

Set `EMAIL_MOCK_MODE=true` to mark queued mail as delivered without SMTP credentials. For real delivery, run Redis, the API, a Celery worker, and Beat:

```bash
redis-server
uvicorn main:app --reload
celery -A app.workers.celery_app.celery_app worker --loglevel=INFO
celery -A app.workers.celery_app.celery_app beat --loglevel=INFO
```

Configure `APP_FRONTEND_URL`, `CELERY_BROKER_URL`, `CELERY_RESULT_BACKEND`, and the `SMTP_*` variables in `.env`.
3. Deploy and open `https://YOUR-SERVICE.onrender.com/api/v1/health/live`. A successful response is `{ "status": "alive" }`.

## Important operational notes

- The Blueprint attaches a persistent disk at `/app/storage`; documents would be lost on redeploy without it. Persistent disks require a paid Render instance. For a production e-sign product, move documents to object storage (for example Supabase Storage or S3) before relying on this long-term.
- The Blueprint deploys the HTTP API. To enable email queues, reminders, and cleanup jobs, add separate Render background-worker services using `celery -A app.workers.celery_app worker --loglevel=info` and `celery -A app.workers.celery_app beat --loglevel=info`, with the same environment variables.
- The supplied backup includes data. Treat it as sensitive and do not commit it to a public repository.
