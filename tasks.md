---
description: "Task list for Metrics Dashboard Backend implementation"
---

# Tasks: Metrics Dashboard Backend

**Input**: Design documents from `IMPLEMENTATION_PLAN.md`  
**Prerequisites**: plan.md (required), spec.md (inferred from plan)

**Tests**: Tests are OPTIONAL - not included as they were not explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- Paths shown below follow the single project structure

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create project structure with src/ directory and subdirectories (routes/, controllers/, services/, types/)
- [ ] T002 Initialize Node.js project with package.json in root directory
- [ ] T003 Install production dependencies: express and cors in root directory
- [ ] T004 Install development dependencies: typescript, @types/express, @types/cors, @types/node, tsx in root directory
- [ ] T005 [P] Configure TypeScript for ES modules in tsconfig.json
- [ ] T006 [P] Add "type": "module" to package.json for ES module support
- [ ] T007 [P] Configure npm scripts (dev, build, start) in package.json
- [ ] T008 [P] Create .gitignore file in root directory

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T009 Create Express application instance in src/server.ts
- [ ] T010 Configure JSON body parsing middleware in src/server.ts
- [ ] T011 Configure CORS middleware for http://localhost:5173 in src/server.ts
- [ ] T012 Configure request logging middleware in src/server.ts
- [ ] T013 Configure error handling middleware in src/server.ts
- [ ] T014 Setup server startup on port 4000 (configurable via PORT env var) in src/server.ts

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Expose Stats API Endpoint (Priority: P1) 🎯 MVP

**Goal**: Expose a GET /api/stats endpoint that returns an array of 6 KPI objects with id, label, value, unit (optional), trend, and change fields

**Independent Test**: Start the server and make a GET request to http://localhost:4000/api/stats. Verify it returns a JSON array with 6 DashboardStat objects, each containing all required fields. Verify CORS headers allow requests from http://localhost:5173.

### Implementation for User Story 1

- [ ] T015 [P] [US1] Create DashboardStat interface type definition in src/types/DashboardStat.ts with id, label, value, unit (optional), trend, and change fields
- [ ] T016 [US1] Implement StatsService class with getStats method returning Promise<DashboardStat[]> in src/services/statsService.ts
- [ ] T017 [US1] Add deterministic mock data array with 6 KPI objects (revenue, users, conversion, orders, satisfaction, churn) in src/services/statsService.ts
- [ ] T018 [US1] Implement StatsController class with getStats method handling Request/Response in src/controllers/statsController.ts
- [ ] T019 [US1] Add try-catch error handling in getStats controller method in src/controllers/statsController.ts
- [ ] T020 [US1] Add console logging for request received and response sent in src/controllers/statsController.ts
- [ ] T021 [US1] Create Express Router instance in src/routes/statsRoutes.ts
- [ ] T022 [US1] Define GET /stats route bound to statsController.getStats method in src/routes/statsRoutes.ts
- [ ] T023 [US1] Mount statsRoutes at /api prefix in src/server.ts
- [ ] T024 [US1] Add health check endpoint GET /health in src/server.ts
- [ ] T025 [US1] Add 404 handler middleware for unknown routes in src/server.ts

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently. The GET /api/stats endpoint should return 6 KPI objects with all required fields.

---

## Phase 4: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect the overall application

- [ ] T026 [P] Create README.md with project description, setup instructions, and API documentation in root directory
- [ ] T027 [P] Verify all imports use .js extensions for ES module compatibility
- [ ] T028 Verify error responses return proper JSON format with error and message fields
- [ ] T029 Verify CORS configuration allows requests from http://localhost:5173
- [ ] T030 Test server startup and endpoint accessibility
- [ ] T031 Verify all TypeScript types are properly exported and imported

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3)**: Depends on Foundational phase completion
- **Polish (Phase 4)**: Depends on User Story 1 being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories

### Within User Story 1

- Type definition (T015) before service (T016-T017)
- Service (T016-T017) before controller (T018-T020)
- Controller (T018-T020) before routes (T021-T022)
- Routes (T021-T022) before server mounting (T023)
- Core implementation complete before health check and 404 handler (T024-T025)

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel (T005, T006, T007, T008)
- Type definition (T015) can be done in parallel with service implementation (T016-T017) since they're in different files
- Health check (T024) and 404 handler (T025) can be done in parallel
- Documentation (T026) and verification tasks (T027-T031) can run in parallel

---

## Parallel Example: User Story 1

```bash
# Launch type definition and service implementation together:
Task: "Create DashboardStat interface type definition in src/types/DashboardStat.ts"
Task: "Implement StatsService class with getStats method returning Promise<DashboardStat[]> in src/services/statsService.ts"

# Launch health check and 404 handler together:
Task: "Add health check endpoint GET /health in src/server.ts"
Task: "Add 404 handler middleware for unknown routes in src/server.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
   - Start server: `npm run dev`
   - Test endpoint: `curl http://localhost:4000/api/stats`
   - Verify response contains 6 KPI objects with all required fields
   - Verify CORS headers allow http://localhost:5173
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: Type definition (T015) + Service (T016-T017)
   - Developer B: Controller (T018-T020) + Routes (T021-T022)
   - Developer C: Server mounting + Health check + 404 handler (T023-T025)
3. Story completes and integrates independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- User Story 1 should be independently completable and testable
- Commit after each task or logical group
- Stop at checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- Mock data is deterministic for consistent testing
- Service layer is designed to be easily replaceable with database calls
- Error handling is basic but extensible
- Port 4000 chosen to avoid conflicts with common ports (3000, 5000)
- ES modules enable modern JavaScript features and better tree-shaking

---

## Summary

- **Total Tasks**: 31
- **Tasks per Phase**:
  - Phase 1 (Setup): 8 tasks
  - Phase 2 (Foundational): 6 tasks
  - Phase 3 (User Story 1): 11 tasks
  - Phase 4 (Polish): 6 tasks
- **Parallel Opportunities**: 12 tasks marked [P]
- **Independent Test Criteria**: 
  - User Story 1: Start server, GET /api/stats returns 6 DashboardStat objects with all required fields, CORS allows http://localhost:5173
- **Suggested MVP Scope**: User Story 1 only (Phases 1-3)
- **Format Validation**: All tasks follow checklist format with checkbox, ID, optional [P] marker, optional [Story] label, and file paths

