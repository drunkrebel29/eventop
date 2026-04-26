# EventOp — Event Lead Generation Platform

A multi-vendor lead generation system for event services (decorators, caterers, event planners). Built with **NestJS + Prisma + PostgreSQL** (backend) and **Next.js** (frontend).

## Features

- Submit event leads via a sleek quote form
- Auto-route leads to active vendors by city
- WhatsApp integration — opens chat with each matching vendor
- Lead-vendor tracking via `lead_vendors` table
- REST API for leads and vendors

---

## Tech Stack

| Layer    | Tech                          |
| -------- | ----------------------------- |
| Backend  | NestJS, Prisma ORM, TypeScript |
| Database | PostgreSQL                    |
| Frontend | Next.js 14 (App Router)       |
| Runtime  | Node.js 18+                   |

---

## Project Structure

```
EventOp/
├── src/                        # NestJS backend
│   ├── leads/                  # Leads module (controller, service)
│   ├── vendors/                # Vendors module (controller, service)
│   ├── prisma/                 # Prisma service + module
│   ├── app.module.ts
│   └── main.ts
├── prisma/
│   ├── schema.prisma           # Database schema
│   └── migrations/             # SQL migrations
├── frontend/                   # Next.js frontend
│   └── app/
│       ├── page.tsx            # Home page
│       └── quote/page.tsx      # Quote form page
├── .env                        # Environment variables
└── README.md
```

---

## Installation Guide (Arch Linux)

### 1. Prerequisites

Install Node.js, npm, and PostgreSQL:

```bash
sudo pacman -S nodejs npm postgresql
```

### 2. Setup PostgreSQL

Initialize and start the PostgreSQL service:

```bash
# Initialize the database cluster (first time only)
sudo -u postgres initdb -D /var/lib/postgres/data

# Start and enable the service
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

Create the database and user:

```bash
# Switch to postgres user and open psql
sudo -u postgres psql

# Inside psql, run:
CREATE USER eventop_user WITH PASSWORD 'your_password';
CREATE DATABASE eventop OWNER eventop_user;
\q
```

### 3. Clone & Install

```bash
git clone <your-repo-url> EventOp
cd EventOp

# Install backend dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### 4. Configure Environment

Edit the `.env` file in the project root:

```bash
cp .env.example .env   # or edit .env directly
```

Set your database connection string:

```env
DATABASE_URL="postgresql://eventop_user:your_password@localhost:5432/eventop?schema=public"
```

### 5. Run Database Migrations

```bash
npx prisma migrate dev
```

This creates all tables (`leads`, `vendors`, `lead_vendors`) and generates the Prisma client.

### 6. Seed Sample Vendors (Optional)

```bash
PGPASSWORD=your_password psql -h localhost -U eventop_user -d eventop -c "
INSERT INTO vendors (name, phone, city, is_active) VALUES
  ('Raj Decorators', '919876543210', 'Kolkata', true),
  ('Suman Caterers', '919876543211', 'Kolkata', true),
  ('Puja Events', '919876543212', 'Kolkata', true);
"
```

### 7. Configure WhatsApp Number

Edit `frontend/app/quote/page.tsx` and replace the placeholder phone number:

```ts
const WHATSAPP_PHONE = "91XXXXXXXXXX"; // ← Replace with your actual number
```

### 8. Start the Application

Open **two terminals**:

**Terminal 1 — Backend (port 3000):**

```bash
cd EventOp
npm run start:dev
```

**Terminal 2 — Frontend (port 3001):**

```bash
cd EventOp/frontend
PORT=3001 npm run dev
```

### 9. Access the App

| Service  | URL                          |
| -------- | ---------------------------- |
| Frontend | http://localhost:3001         |
| API      | http://localhost:3000         |

---

## API Endpoints

| Method | Endpoint              | Description                     |
| ------ | --------------------- | ------------------------------- |
| POST   | `/leads`              | Create a lead (auto-maps vendors) |
| GET    | `/leads`              | List all leads (latest first)   |
| GET    | `/vendors?city=kolkata` | Active vendors filtered by city |

### Example: Create a Lead

```bash
curl -X POST http://localhost:3000/leads \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Rahul Sharma",
    "phone": "9876543210",
    "event_type": "wedding",
    "guest_count": 200,
    "budget": 500000,
    "city": "Kolkata"
  }'
```

---

## Database Schema

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│    leads     │     │ lead_vendors │     │   vendors    │
├──────────────┤     ├──────────────┤     ├──────────────┤
│ id (PK)      │◄────│ lead_id (FK) │     │ id (PK)      │
│ name         │     │ vendor_id(FK)│────►│ name         │
│ phone        │     │ sent_at      │     │ phone        │
│ event_type   │     └──────────────┘     │ city         │
│ guest_count  │                          │ is_active    │
│ budget?      │                          └──────────────┘
│ city         │
│ created_at   │
└──────────────┘
```

---

## Troubleshooting

### PostgreSQL won't start
```bash
sudo systemctl status postgresql
journalctl -xeu postgresql
```

### Port already in use
```bash
# Check what's using port 3000/3001
lsof -i :3000
kill -9 <PID>
```

### Prisma client out of sync
```bash
npx prisma generate
```

### Reset database completely
```bash
npx prisma migrate reset
```

---

## License

MIT
