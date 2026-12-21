# SOJT Frontend — Smart OJT Management & Attendance Verification

> **Capstone Project:** Smart OJT Management & Attendance Verification (**SOJT**)  
> **Core Scope:**
> 1. **OJT Terms & Recruitment:** Open OJT terms, approve partner companies, publish positions, **student company search & applications**, company acceptance & mentor assignment.
> 2. **Student Management (Attendance-Focused):** IoT Kiosk check-in (ESP32 / RC522 / ESP32-CAM / BLE), offline sync verification, duplicate-event deduplication, attendance timesheets, and absence alerts.
> 3. **6-Role RBAC + Company Scope:** `student`, `company`, `mentor`, `student-affairs`, `ojt-coordinator`, `admin`.

---

## 1. Tech Stack (TypeScript-First)

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Core** | React 19 + TypeScript 5 (`strict`) + Vite 6 | Type-safe SPA with role-based code-splitting |
| **Routing** | React Router v7 | Public routes (`/login`, `/register`) + 6 lazy-loaded role trees with `AuthGuard` & `RoleGuard` |
| **Client & Auth State** | Zustand (`persist`) | Persistent auth session (`role`, `companyId`, granular `permissions`) |
| **Server State (Planned)** | TanStack Query v5 | API caching, deduplication, and auto-refetch |
| **HTTP & Realtime (Planned)** | Axios + `@microsoft/signalr` | JWT refresh, `X-Idempotency-Key`, live Kiosk heartbeat & check-in alerts |
| **UI & Styling** | Tailwind CSS + Lucide Icons | Sharp rectangular aesthetic (`0px` radius), `#35509A` primary brand blue, `IBM Plex Sans` & `IBM Plex Mono` |

---

## 2. Architecture Principles (3 Clean Layers)

```mermaid
flowchart TD
    APP["src/app<br/>(Root Router, Route Paths, AuthGuard & RoleGuard)"]
    ROLES["src/roles/*<br/>(6 Independent Role Modules — Lazy-Loaded)"]
    FEATURES["src/features/*<br/>(6 Shared Domain Modules: auth, ojt-terms, companies, applications, attendance, kiosks)"]
    SHARED["src/shared/*<br/>(PortalLayout, Role Constants, API Clients, Utilities)"]

    APP --> ROLES
    APP --> SHARED
    ROLES --> FEATURES
    ROLES --> SHARED
    FEATURES --> SHARED
```

- **Strict Role Isolation (`src/roles/`):** 6 independent folders, lazy-loaded per role (`React.lazy`), with **no cross-role imports**.
- **Single Shared Shell (`PortalLayout`):** All 6 roles share `src/shared/layouts/PortalLayout.tsx` and inject their own `nav.ts` configuration.
- **Shared Domain Modules (`src/features/`):** Reusable APIs, types, RBAC permissions, regex validators, hooks, and domain widgets live inside 6 focused modules.

---

## 3. Production Folder Structure

```text
smartojt-fe/
├── index.html                              # Vite entry (lang="en", IBM Plex Sans & Mono)
├── public/
├── src/
│   ├── main.tsx
│   ├── vite-env.d.ts
│   │
│   ├── app/                                # App bootstrap, Root Router & RBAC Guards
│   │   ├── App.tsx
│   │   ├── providers/
│   │   │   ├── AppProviders.tsx            # QueryClient + Auth + SignalR + Toaster
│   │   │   └── RealtimeProvider.tsx        # SignalR listener for Check-in & Kiosk Offline alerts
│   │   └── router/
│   │       ├── index.tsx                   # Public routes + 6 lazy-loaded Role trees
│   │       ├── route-paths.ts              # Centralized typed route constants
│   │       └── guards/
│   │           ├── AuthGuard.tsx           # Unauthenticated -> /login
│   │           └── RoleGuard.tsx           # Enforces role, permissions & companyId scope -> /403
│   │
│   ├── pages/                              # Public & system pages outside the 6 role portals
│   │   ├── LoginPage.tsx                   # Sign in (credentials + Student Google OAuth + FE regex)
│   │   ├── RegisterPage.tsx                # 2-tab Student / Company registration + strict FE regex
│   │   ├── ForbiddenPage.tsx               # 403 Access Denied
│   │   └── NotFoundPage.tsx                # 404 Page Not Found
│   │
│   ├── roles/                              # === 6 INDEPENDENT ROLE MODULES ===
│   │   │
│   │   ├── student/                        # 1. STUDENT (/student/*)
│   │   │   ├── index.ts
│   │   │   ├── routes.tsx
│   │   │   ├── nav.ts
│   │   │   └── pages/
│   │   │       ├── StudentDashboardPage.tsx        # Overview of placement & attendance status
│   │   │       ├── CompanyJobsPage.tsx             # Browse partner companies & apply for OJT jobs
│   │   │       ├── MyApplicationsPage.tsx          # Track application status & offers
│   │   │       └── MyAttendancePage.tsx            # Personal IoT check-in logs & timesheet
│   │   │
│   │   ├── company/                        # 2. COMPANY (/company/*) — Company-Scoped RBAC
│   │   │   ├── index.ts
│   │   │   ├── routes.tsx
│   │   │   ├── nav.ts
│   │   │   └── pages/
│   │   │       ├── CompanyDashboardPage.tsx        # Applications, interns & Kiosk health overview
│   │   │       ├── JobPostsPage.tsx                # Create & manage OJT job postings
│   │   │       ├── ApplicationsPage.tsx            # Review student applications, accept & assign mentors
│   │   │       └── CompanyAttendancePage.tsx       # Company intern roster & IoT attendance sheet
│   │   │
│   │   ├── mentor/                         # 3. MENTOR (/mentor/*) — Company + Assigned Interns Scope
│   │   │   ├── index.ts
│   │   │   ├── routes.tsx
│   │   │   ├── nav.ts
│   │   │   └── pages/
│   │   │       ├── MentorInternsPage.tsx           # Assigned interns & attendance compliance
│   │   │       └── AttendanceVerifyPage.tsx        # Verify IoT check-ins, offline sync & absence requests
│   │   │
│   │   ├── student-affairs/                # 4. STUDENT AFFAIRS (/student-affairs/*)
│   │   │   ├── index.ts
│   │   │   ├── routes.tsx
│   │   │   ├── nav.ts
│   │   │   └── pages/
│   │   │       ├── StudentDirectoryPage.tsx        # University OJT student directory & placement status
│   │   │       └── StudentAttendancePage.tsx       # Attendance monitoring, absence alerts & exports
│   │   │
│   │   ├── ojt-coordinator/                # 5. OJT COORDINATOR (/coordinator/*)
│   │   │   ├── index.ts
│   │   │   ├── routes.tsx
│   │   │   ├── nav.ts
│   │   │   └── pages/
│   │   │       ├── CoordinatorDashboardPage.tsx    # Term-wide KPIs: placements, attendance, alerts
│   │   │       ├── OjtTermsPage.tsx                # Open, configure & close OJT terms
│   │   │       ├── CompanyApprovalPage.tsx         # Approve companies & OJT job posts
│   │   │       └── AttendanceOverviewPage.tsx      # Full-term attendance overview & report exports
│   │   │
│   │   └── admin/                          # 6. ADMINISTRATOR (/admin/*)
│   │       ├── index.ts
│   │       ├── routes.tsx
│   │       ├── nav.ts
│   │       └── pages/
│   │           ├── UsersPage.tsx                   # User accounts, 6-role assignment & companyId scope
│   │           ├── KiosksPage.tsx                  # ESP32 Kiosk fleet, offline sync & duplicate resolution
│   │           └── AuditLogsPage.tsx               # System-wide audit trail
│   │
│   ├── features/                           # === 6 SHARED DOMAIN MODULES ===
│   │   ├── auth/                           # Authentication, RBAC & FE Regex Validation
│   │   │   ├── api/auth.api.ts
│   │   │   ├── components/PermissionGate.tsx
│   │   │   ├── constants/permissions.ts
│   │   │   ├── hooks/useAuth.ts
│   │   │   ├── store/auth.store.ts
│   │   │   ├── types/auth.types.ts
│   │   │   ├── utils/validation.ts         # Centralized FE regex patterns & field validators
│   │   │   └── index.ts
│   │   ├── ojt-terms/                      # OJT term APIs, types & hooks
│   │   ├── companies/                      # Companies & job posts APIs, types & hooks
│   │   ├── applications/                   # Applications, offers & mentor assignments
│   │   ├── attendance/                     # IoT Attendance APIs, hooks & shared widgets
│   │   │   ├── api/attendance.api.ts
│   │   │   ├── hooks/useAttendance.ts
│   │   │   ├── types/attendance.types.ts   # CheckInMethod, SyncStatus (ONLINE/OFFLINE/DUPLICATE)
│   │   │   └── components/
│   │   │       ├── AttendanceTable.tsx
│   │   │       ├── SyncStatusBadge.tsx
│   │   │       └── CheckInProofModal.tsx
│   │   └── kiosks/                         # Kiosk APIs, SignalR hooks & offline alert badges
│   │
│   ├── shared/                             # Core Infrastructure & Reusable UI Kit
│   │   ├── api/
│   │   │   ├── axios.ts                    # Bearer JWT, refresh queue, X-Idempotency-Key, ASP.NET ProblemDetails
│   │   │   ├── query-keys.ts               # Scoped query key factory (includes companyId)
│   │   │   └── signalr.ts                  # ASP.NET Core SignalR client wrapper
│   │   ├── components/
│   │   │   ├── ui/                         # UI primitives
│   │   │   └── DataTable.tsx
│   │   ├── layouts/
│   │   │   └── PortalLayout.tsx            # Shared sidebar + header shell across all 6 roles
│   │   ├── constants/
│   │   │   └── roles.ts                    # 6-role enum & metadata (label, basePath, scope)
│   │   ├── types/
│   │   │   └── api.types.ts
│   │   └── utils/
│   │       ├── cn.ts
│   │       └── date.ts
│   │
│   └── styles/
│       └── globals.css
│
├── .env.example
├── eslint.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json                           # strict: true + aliases (@app, @roles, @features, @shared, @pages)
├── vite.config.ts
└── README.md
```

---

## 4. 6-Role RBAC Matrix

| Role | Base Route | Data Scope | Recruitment Flow (Browse / Apply) | Student Management (Attendance Only) |
| :--- | :--- | :--- | :--- | :--- |
| **`student`** | `/student/*` | Personal | Browse partner companies, apply for positions, track results | View personal IoT check-in logs & timesheet |
| **`company`** | `/company/*` | `companyId` | Publish OJT jobs, review applications, accept interns & assign mentors | View company interns, attendance sheet & Kiosk status |
| **`mentor`** | `/mentor/*` | `companyId` + assigned | View assigned interns | Verify IoT check-ins, offline sync records & absence requests |
| **`student-affairs`** | `/student-affairs/*` | University students | Track student placement status | Monitor attendance rate, absence alerts & export reports |
| **`ojt-coordinator`** | `/coordinator/*` | Full OJT term | Open/close OJT terms, approve companies & job posts | Monitor term compliance, resolve alerts & export timesheets |
| **`admin`** | `/admin/*` | System wide | Manage users, roles & `companyId` scopes | Manage ESP32 Kiosks, offline sync/duplicates & audit logs |

---

## 5. Authentication & Frontend Regex Validation

All authentication forms (`/login` and `/register`) are in **English** and validated client-side via `src/features/auth/utils/validation.ts`:

| Field | Regex / Validation Rule | Example |
| :--- | :--- | :--- |
| **Full name / Representative** | `/^\p{L}+(?:[ '-]\p{L}+)*$/u` (2–60 chars, letters only) | `Nguyen Minh Khang` |
| **Date of birth (Student)** | `/^\d{4}-(0[1-9]\|1[0-2])-(0[1-9]\|[12]\d\|3[01])$/` + calendar & age 16–60 check | `2004-05-14` |
| **Student code (Student)** | `/^[A-Z]{2,4}\d{5,8}$/` (auto-uppercased) | `SE182041` |
| **Company name (Company)** | `/^[\p{L}0-9&.,'()\- ]{2,100}$/u` (2–100 chars) | `FPT Software` |
| **Business tax code (Company)** | `/^\d{10}(?:-\d{3})?$/` | `0101248141` |
| **Email** | `/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/` | `student@sojt.edu.vn` |
| **Phone number** | `/^(?:\+84\|0)(?:3\|5\|7\|8\|9)\d{8}$\|^\+[1-9]\d{7,14}$/` | `0912345678` |
| **Password (Login & Register)** | `/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\\|,.<>/?`~])\S{8,64}$/` | `Sojt@123` |
| **Login identifier** | Matches valid `email` or `studentCode` | `SE182041` / `student@sojt.edu.vn` |

---

## 6. Local Development & Sample Accounts

```bash
npm install
npm run dev          # http://localhost:5173/login & /register
npm run typecheck    # TypeScript strict check
npm run build        # Production build with per-role code-splitting
```

### Sample Accounts for RBAC Testing (Password: `Sojt@123`)

| Role | Email / Identifier | Redirect Route |
| :--- | :--- | :--- |
| **Student** | `student@sojt.edu.vn` (or `SE182041`) | `/student` |
| **Company** | `company@fpt.com` | `/company` |
| **Mentor** | `mentor@fpt.com` | `/mentor` |
| **Student Affairs** | `ctsv@sojt.edu.vn` | `/student-affairs` |
| **OJT Coordinator** | `coordinator@sojt.edu.vn` | `/coordinator` |
| **Administrator** | `admin@sojt.edu.vn` | `/admin` |
