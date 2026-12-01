# TaskFlow Frontend

React + Vite starter UI for **TaskFlow** (Phase 1).

## Run Locally
```bash
npm install
npm run dev
```

Default port: `5174` (connects to backend on `http://localhost:5001/api` or `VITE_API_BASE_URL`).

## Changelog & Recent Updates

### Standardize API Response Format and Add End-to-End Task Validation

User Story:
As a TaskFlow user and API consumer,
I want the backend to return a consistent JSON envelope with strict input validation and the frontend to unwrap it with clear inline form validation,
So that invalid task inputs are prevented cleanly and server errors are displayed clearly across both layers.

Background / Context:

• Currently, the backend (taskflow_be) GET /api/tasks returns a raw JSON array and POST /api/tasks returns a raw task object without strict validation for blank/whitespace titles or maximum field lengths.
• Currently, the frontend (taskflow_fe) src/services/api.js ex

**Acceptance Criteria:**
AC1 — Standardized Backend Envelope (taskflow_be): Given a valid request to GET /api/health, GET /api/tasks, or POST /api/tasks, then the JSON body strictly contains status_code, is_success: true, message, and data.
AC2 — Backend Input & 404 Validation (taskflow_be): Given missing/blank/whitespace title, title > 150 chars, or description > 1000 chars on POST /api/tasks, then the API returns HTTP 4

## Changelog & Recent Updates

### Standardize API Response Format and Add End-to-End Task Validation

User Story:
As a TaskFlow user and API consumer,
I want the backend to return a consistent JSON envelope with strict input validation and the frontend to unwrap it with clear inline form validation,
So that invalid task inputs are prevented cleanly and server errors are displayed clearly across both layers.

Background / Context:

• Currently, the backend (taskflow_be) GET /api/tasks returns a raw JSON array and POST /api/tasks returns a raw task object without strict validation for blank/whitespace titles or maximum field lengths.
• Currently, the frontend (taskflow_fe) src/services/api.js ex

**Acceptance Criteria:**
AC1 — Standardized Backend Envelope (taskflow_be): Given a valid request to GET /api/health, GET /api/tasks, or POST /api/tasks, then the JSON body strictly contains status_code, is_success: true, message, and data.
AC2 — Backend Input & 404 Validation (taskflow_be): Given missing/blank/whitespace title, title > 150 chars, or description > 1000 chars on POST /api/tasks, then the API returns HTTP 4

## Changelog & Recent Updates

### Standardize API Response Format and Add End-to-End Task Validation

User Story:
As a TaskFlow user and API consumer,
I want the backend to return a consistent JSON envelope with strict input validation and the frontend to unwrap it with clear inline form validation,
So that invalid task inputs are prevented cleanly and server errors are displayed clearly across both layers.

Background / Context:

• Currently, the backend (taskflow_be) GET /api/tasks returns a raw JSON array and POST /api/tasks returns a raw task object without strict validation for blank/whitespace titles or maximum field lengths.
• Currently, the frontend (taskflow_fe) src/services/api.js ex

**Acceptance Criteria:**
AC1 — Standardized Backend Envelope (taskflow_be): Given a valid request to GET /api/health, GET /api/tasks, or POST /api/tasks, then the JSON body strictly contains status_code, is_success: true, message, and data.
AC2 — Backend Input & 404 Validation (taskflow_be): Given missing/blank/whitespace title, title > 150 chars, or description > 1000 chars on POST /api/tasks, then the API returns HTTP 4

## Changelog & Recent Updates

### Implement Task Priority, Status Toggle, Edit Modal, and Delete Across Backend and Frontend

User Story:
As a TaskFlow user,
I want to assign priorities (LOW, MEDIUM, HIGH), toggle completion status, edit task details in a modal, and delete tasks with confirmation,
So that I can manage my daily tasks end-to-end across both the API and UI.

Background / Context:

• Currently, TaskFlow only supports creating and listing basic tasks without priority, update, toggle, or delete capabilities.
• Both taskflow_be and taskflow_fe need coordinated updates to support full CRUD and task priorities.

Technical Requirements:
[Backend — taskflow_be]

• Update app/models/task.py:

• Add priority colu

**Acceptance Criteria:**
AC1 — Backend Priority & CRUD Endpoints (taskflow_be): POST /api/tasks supports priority (default MEDIUM, 400 on invalid); PUT /api/tasks/<id>, PATCH /api/tasks/<id>/toggle, and DELETE /api/tasks/<id> persist changes and return 404 for unknown IDs.
AC2 — Backend Automated Tests (taskflow_be): All pytest tests in tests/test_tasks.py pass covering priority, update, toggle, delete, and 404 handling.

## Changelog & Recent Updates

### Implement Task Priority, Status Toggle, Edit Modal, and Delete Across Backend and Frontend

User Story:
As a TaskFlow user,
I want to assign priorities (LOW, MEDIUM, HIGH), toggle completion status, edit task details in a modal, and delete tasks with confirmation,
So that I can manage my daily tasks end-to-end across both the API and UI.

Background / Context:

• Currently, TaskFlow only supports creating and listing basic tasks without priority, update, toggle, or delete capabilities.
• Both taskflow_be and taskflow_fe need coordinated updates to support full CRUD and task priorities.

Technical Requirements:
[Backend — taskflow_be]

• Update app/models/task.py:

• Add priority colu

**Acceptance Criteria:**
AC1 — Backend Priority & CRUD Endpoints (taskflow_be): POST /api/tasks supports priority (default MEDIUM, 400 on invalid); PUT /api/tasks/<id>, PATCH /api/tasks/<id>/toggle, and DELETE /api/tasks/<id> persist changes and return 404 for unknown IDs.
AC2 — Backend Automated Tests (taskflow_be): All pytest tests in tests/test_tasks.py pass covering priority, update, toggle, delete, and 404 handling.

## Changelog & Recent Updates

### Implement Task Priority, Status Toggle, Edit Modal, and Delete Across Backend and Frontend

User Story:
As a TaskFlow user,
I want to assign priorities (LOW, MEDIUM, HIGH), toggle completion status, edit task details in a modal, and delete tasks with confirmation,
So that I can manage my daily tasks end-to-end across both the API and UI.

Background / Context:

• Currently, TaskFlow only supports creating and listing basic tasks without priority, update, toggle, or delete capabilities.
• Both taskflow_be and taskflow_fe need coordinated updates to support full CRUD and task priorities.

Technical Requirements:
[Backend — taskflow_be]

• Update app/models/task.py:

• Add priority colu

**Acceptance Criteria:**
AC1 — Backend Priority & CRUD Endpoints (taskflow_be): POST /api/tasks supports priority (default MEDIUM, 400 on invalid); PUT /api/tasks/<id>, PATCH /api/tasks/<id>/toggle, and DELETE /api/tasks/<id> persist changes and return 404 for unknown IDs.
AC2 — Backend Automated Tests (taskflow_be): All pytest tests in tests/test_tasks.py pass covering priority, update, toggle, delete, and 404 handling.

