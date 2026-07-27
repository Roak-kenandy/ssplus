# SS PLUS — QR Prize Redemption Platform

Full-stack QR prize redemption system with React frontend and Node.js + MySQL backend.

## Architecture

```
┌─────────────┐     scan/claim      ┌──────────────────┐     SQL      ┌────────────┐
│  React App  │ ──────────────────► │  Express API     │ ───────────► │   MySQL    │
│  (Vite)     │   /api/v1/...       │  (server/)       │              │  SS_PLUS   │
└─────────────┘                     └──────────────────┘              └────────────┘
      │                                      │
      │ FingerprintJS                          │ Repository → Service → Controller
      │ (device ID)                            │ (layered architecture)
      └──────────────────────────────────────┘
```

## Project Structure

```
ssplus/
├── client/                 # React frontend (Vite)
│   ├── src/
│   ├── public/
│   └── package.json
├── database/
│   └── schema.sql          # MySQL tables + seed data
└── server/                 # Express API (TypeScript)
    └── src/
        ├── config/         # env + database pool
        ├── controllers/    # HTTP handlers
        ├── middleware/     # validation, auth, errors
        ├── repositories/   # MySQL queries
        ├── services/       # business logic
        ├── routes/         # API routes
        └── types/          # shared types
```

## Database Setup

```bash
mysql -h 127.0.0.1 -u SS_PLUS -p < database/schema.sql
```

### Tables

| Table | Purpose |
|-------|---------|
| `prizes` | Master prize catalog (5 QR prizes) |
| `redemptions` | One row per device + prize (unique constraint) |

## Quick Start

### 1. Install dependencies

```bash
npm run install:all
```

Or separately:

```bash
npm install --prefix client
npm install --prefix server
```

### 2. Configure environment

**server/.env**
```
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=SS_PLUS
DB_USER=SS_PLUS
DB_PASSWORD=your_password
ADMIN_API_KEY=ssplus-admin-dev-key
```

**client/.env**
```
VITE_API_URL=/api/v1
VITE_ADMIN_API_KEY=ssplus-admin-dev-key
VITE_ADMIN_PATH=ss-mgmt-7k2p9x4
```

### 3. Run database schema

```bash
npm run db:setup
```

### 4. Start both servers

```bash
# Terminal 1 — API
npm run dev:server

# Terminal 2 — Frontend
npm run dev
```

- Frontend: http://localhost:5173
- API Health: http://localhost:3001/api/v1/health
- Admin QR: http://localhost:5173/ss-mgmt-7k2p9x4

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/health` | Health + DB check |
| POST | `/api/v1/redemptions/scan` | Scan QR — create or return status |
| POST | `/api/v1/redemptions/claim` | Claim prize — mark as claimed |
| DELETE | `/api/v1/redemptions/device` | Admin reset device (requires `X-Admin-Key`) |

### Scan Request
```json
{ "prizeId": "iphone-17-pro-max", "deviceId": "abc123fingerprint" }
```

### Scan Response
```json
{
  "success": true,
  "data": {
    "status": "active",
    "record": {
      "prizeId": "iphone-17-pro-max",
      "deviceId": "abc123",
      "couponCode": "SSP-IP17-A3KF-9X2M",
      "redeemedAt": "2026-07-15T10:00:00.000Z",
      "claimed": false
    }
  }
}
```

## Device Lock (Server-Side)

- Each scan sends `deviceId` from FingerprintJS
- MySQL `UNIQUE (prize_id, device_id)` prevents duplicate redemptions
- Survives browser cache clear, browser switch, time passage
- Admin reset deletes rows from database for testing

## Prize IDs

- `iphone-17-pro-max`
- `playstation-5`
- `bali-trip`
- `samsung-tv-65`
- `macbook-pro`
