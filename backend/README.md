# AI Mail CRM Backend

Full FastAPI backend with PostgreSQL support for auth, CRM entities, analytics, notifications, reports, automations, SMTP providers, and AI endpoints.

## Stack

- FastAPI
- SQLAlchemy ORM
- PostgreSQL (psycopg2)
- JWT auth (access + refresh)
- Passlib password hashing

## Setup

1. Start PostgreSQL (choose one):
   - Local PostgreSQL with database `ai_mail_crm`
   - Or Docker from project root:

```bash
docker compose -f docker-compose.postgres.yml up -d
```

2. Copy `.env.example` to `.env` and update values.
3. Install dependencies:

```bash
python -m pip install -r requirements.txt
```

4. Run server (from backend folder):

```bash
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The backend auto-creates database tables on startup.

## API Base URL

- `http://localhost:8000/api/v1`

## Implemented Route Groups

- `/auth`
- `/users`
- `/contacts`
- `/campaigns`
- `/templates`
- `/smtp/providers`
- `/settings`
- `/analytics`
- `/reports`
- `/automations`
- `/notifications`
- `/ai`

## Personal SMTP Setup

1. Login as admin and get `accessToken` from `/auth/login`.
2. Create provider using `/smtp/providers` with a body like:

```json
{
   "name": "My Gmail",
   "host": "smtp.gmail.com",
   "port": 465,
   "username": "your-email@gmail.com",
   "password": "your-app-password",
   "secure": true,
   "providerType": "PERSONAL",
   "fromName": "Your Name",
   "fromEmail": "your-email@gmail.com",
   "isDefault": true
}
```

3. Test connection (and optionally send a test email):
    - `POST /smtp/providers/{providerId}/test`
    - Example body:

```json
{
   "testEmail": "your-other-email@example.com",
   "subject": "SMTP test",
   "html": "<p>SMTP is connected.</p>",
   "text": "SMTP is connected."
}
```

## Campaign Send (Real SMTP)

1. Create contacts with `status=SUBSCRIBED`.
2. Create campaign with `subject` and HTML `content`.
3. Call `POST /campaigns/{campaignId}/send` with optional body:

```json
{
   "smtpProviderId": "smtp_xxx",
   "recipients": ["person1@example.com", "person2@example.com"],
   "textBody": "Fallback text"
}
```

If `recipients` is omitted, backend sends to all subscribed contacts.

## Test

```bash
python test_backend.py
```

Tests run with SQLite override and validate health, auth flow, and contacts CRUD.
