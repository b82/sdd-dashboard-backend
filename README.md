# Metrics Dashboard Backend

Backend API for the Metrics Dashboard application.

## Tech Stack

- Node.js 20+
- TypeScript
- Express
- CORS
- ES Modules (ESM)

## Project Structure

```
src/
├── server.ts                    # Entry point
├── routes/
│   └── statsRoutes.ts          # API route definitions
├── controllers/
│   └── statsController.ts      # Request handlers
├── services/
│   └── statsService.ts         # Business logic / data layer
└── types/
    └── DashboardStat.ts        # TypeScript type definitions
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

The server will start on `http://localhost:4000` (or the port specified in the `PORT` environment variable).

## Build

```bash
npm run build
```

## Production

```bash
npm start
```

## API Endpoints

### GET /api/stats

Returns an array of 5-6 KPI objects.

**Response:**
```json
[
  {
    "id": "revenue",
    "label": "Total Revenue",
    "value": 125430,
    "unit": "€",
    "trend": "up",
    "change": 12.5
  },
  ...
]
```

### GET /health

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## CORS

The API allows CORS requests from `http://localhost:5173` (default Vite dev server URL).

