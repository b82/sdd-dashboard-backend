# Technical Implementation Plan: Metrics Dashboard Backend

## Overview

This document outlines the technical implementation plan for the backend API of the Metrics Dashboard application. The backend will expose a RESTful JSON API endpoint that serves KPI statistics to the frontend React application.

## Tech Stack

- **Runtime**: Node.js 20+
- **Language**: TypeScript 5.3+
- **Framework**: Express 4.18+
- **Development Tool**: ts-node-dev (for hot-reload during development)
- **Module System**: ES Modules (ESM)

## Architecture

The application follows a layered architecture pattern with clear separation of concerns:

```
src/
├── server.ts                    # Application entry point, Express bootstrap
├── routes/
│   └── statsRoutes.ts          # Route definitions
├── controllers/
│   └── statsController.ts      # HTTP request/response handling
├── services/
│   └── statsService.ts         # Business logic, data layer
└── types/
    └── DashboardStat.ts        # TypeScript type definitions
```

### Layer Responsibilities

1. **server.ts**: 
   - Express application initialization
   - Middleware configuration (JSON parsing, CORS)
   - Route mounting
   - Error middleware setup
   - Server startup

2. **routes/statsRoutes.ts**:
   - Defines `/api/stats` route
   - Binds route to controller method
   - Route-level middleware (if needed)

3. **controllers/statsController.ts**:
   - Translates HTTP requests/responses
   - Validates request parameters (if any)
   - Calls service layer
   - Handles HTTP status codes
   - Error handling at controller level

4. **services/statsService.ts**:
   - Contains business logic
   - Returns hard-coded mock data (deterministic)
   - Returns array of 6 KPI objects
   - Future: can be extended to fetch from database/API

5. **types/DashboardStat.ts**:
   - Shared TypeScript type definition
   - Defines structure of KPI/stat objects
   - Ensures type safety across layers

## Implementation Details

### 1. TypeScript Configuration (ES Modules)

**File**: `tsconfig.json`

- Set `"module": "ES2020"` or `"ESNext"`
- Set `"moduleResolution": "node"` or `"bundler"`
- Set `"target": "ES2020"` (compatible with Node 20+)
- Enable `"esModuleInterop": true`
- Set `"strict": true` for type safety

**package.json**:
- Add `"type": "module"` to enable ES modules
- Update scripts to use ES module syntax
- Ensure Node.js 20+ compatibility

### 2. Express Application Setup

**File**: `src/server.ts`

**Components**:
- Create Express app instance
- Configure middleware:
  - `express.json()` for JSON body parsing
  - `cors()` middleware configured for `http://localhost:5173`
- Mount routes: `app.use("/api", statsRoutes)`
- Error handling middleware (catch-all)
- Start server on port 4000 (configurable via `PORT` env var)

**Port Configuration**:
- Default: `4000`
- Override via `process.env.PORT`

### 3. Route Definition

**File**: `src/routes/statsRoutes.ts`

**Implementation**:
- Create Express Router instance
- Define `GET /stats` route
- Bind to `statsController.getStats` method
- Export router as default

**Route Path**: `/api/stats` (mounted at `/api` prefix in server.ts)

### 4. Controller Layer

**File**: `src/controllers/statsController.ts`

**Implementation**:
- Import `Request` and `Response` types from Express
- Create `StatsController` class
- Implement `getStats` method:
  - Async function handling `Request` and `Response`
  - Calls `statsService.getStats()`
  - Returns JSON response with 200 status
  - Handles errors and returns appropriate error response

**Error Handling**:
- Try-catch block around service call
- Log errors to console
- Return 500 status with error message on failure

### 5. Service Layer

**File**: `src/services/statsService.ts`

**Implementation**:
- Create `StatsService` class
- Implement `getStats` method:
  - Returns `Promise<DashboardStat[]>`
  - Returns deterministic, hard-coded array of 6 KPI objects
  - Each object matches `DashboardStat` type definition

**Mock Data Structure** (6 KPIs):
- Revenue metrics (with unit: "€")
- User metrics (with unit: "users")
- Conversion rate (with unit: "%")
- Order metrics
- Satisfaction score (with unit: "/5")
- Churn rate (with unit: "%")

**Data Properties**:
- `id`: unique string identifier
- `label`: human-readable label
- `value`: numeric value
- `unit`: optional string (e.g., "€", "%", "users")
- `trend`: "up" | "down" | "neutral"
- `change`: number (percentage, can be negative)

### 6. Type Definition

**File**: `src/types/DashboardStat.ts`

**Type Definition**:
```typescript
export interface DashboardStat {
  id: string;
  label: string;
  value: number;
  unit?: string;
  trend: "up" | "down" | "neutral";
  change: number;
}
```

### 7. Error Middleware

**Location**: `src/server.ts`

**Implementation**:
- Express error handling middleware (4-parameter function)
- Catches unhandled errors
- Logs error details to console
- Returns 500 status with error message
- Placed after all routes

**Error Response Format**:
```json
{
  "error": "Internal server error",
  "message": "Error details"
}
```

## Development Workflow

### Setup Steps

1. **Initialize Project**:
   ```bash
   npm init -y
   ```

2. **Install Dependencies**:
   ```bash
   npm install express cors
   npm install -D typescript @types/express @types/cors @types/node ts-node-dev
   ```

3. **Configure TypeScript**:
   - Create `tsconfig.json` with ES module settings
   - Add `"type": "module"` to `package.json`

4. **Create Project Structure**:
   - Create `src/` directory
   - Create subdirectories: `routes/`, `controllers/`, `services/`, `types/`

5. **Implement Files** (in order):
   - `src/types/DashboardStat.ts` (types first)
   - `src/services/statsService.ts` (data layer)
   - `src/controllers/statsController.ts` (request handling)
   - `src/routes/statsRoutes.ts` (routing)
   - `src/server.ts` (entry point)

### Development Scripts

**package.json scripts**:
```json
{
  "dev": "ts-node-dev --respawn --transpile-only src/server.ts",
  "build": "tsc",
  "start": "node dist/server.js"
}
```

### Running the Application

**Development**:
```bash
npm run dev
```
- Starts server on `http://localhost:4000`
- Hot-reload enabled via ts-node-dev
- TypeScript compiled on-the-fly

**Production**:
```bash
npm run build
npm start
```

## API Specification

### GET /api/stats

**Description**: Returns an array of dashboard statistics (KPIs)

**Request**:
- Method: `GET`
- Path: `/api/stats`
- Headers: None required

**Response**:
- Status: `200 OK`
- Content-Type: `application/json`
- Body: Array of `DashboardStat` objects (6 items)

**Example Response**:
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
  {
    "id": "users",
    "label": "Active Users",
    "value": 8420,
    "unit": "users",
    "trend": "up",
    "change": 8.3
  },
  ...
]
```

**Error Responses**:
- `500 Internal Server Error`: Server-side error occurred

## Testing Considerations

### Manual Testing

1. **Health Check**: Verify server starts successfully
2. **API Endpoint**: Test `GET /api/stats` returns correct data
3. **CORS**: Verify frontend can access API from `http://localhost:5173`
4. **Error Handling**: Test error scenarios

### Future Enhancements

- Unit tests for service layer
- Integration tests for API endpoints
- Request validation middleware
- Rate limiting
- Database integration
- Environment-based configuration

## Security Considerations

- CORS restricted to frontend origin (`http://localhost:5173`)
- Input validation (future enhancement)
- Error messages don't expose internal details in production
- No authentication required for MVP (future enhancement)

## Environment Variables

- `PORT`: Server port (default: 4000)
- Future: Database connection strings, API keys, etc.

## Dependencies

### Production
- `express`: Web framework
- `cors`: CORS middleware

### Development
- `typescript`: TypeScript compiler
- `@types/express`: Express type definitions
- `@types/cors`: CORS type definitions
- `@types/node`: Node.js type definitions
- `ts-node-dev`: Development server with hot-reload

## File Structure Summary

```
sdd-dashboard-backend/
├── src/
│   ├── server.ts
│   ├── routes/
│   │   └── statsRoutes.ts
│   ├── controllers/
│   │   └── statsController.ts
│   ├── services/
│   │   └── statsService.ts
│   └── types/
│       └── DashboardStat.ts
├── dist/                    # Compiled JavaScript (generated)
├── node_modules/            # Dependencies (generated)
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

## Implementation Checklist

- [ ] Configure TypeScript for ES modules
- [ ] Set up package.json with dependencies and scripts
- [ ] Create type definition (`DashboardStat.ts`)
- [ ] Implement service layer with mock data
- [ ] Implement controller layer with error handling
- [ ] Implement route definitions
- [ ] Set up Express server with middleware
- [ ] Configure CORS for frontend origin
- [ ] Add error handling middleware
- [ ] Test API endpoint
- [ ] Verify CORS configuration
- [ ] Document API usage

## Notes

- Mock data is deterministic for consistent testing
- Service layer is designed to be easily replaceable with database calls
- Error handling is basic but extensible
- Port 4000 chosen to avoid conflicts with common ports (3000, 5000)
- ES modules enable modern JavaScript features and better tree-shaking

