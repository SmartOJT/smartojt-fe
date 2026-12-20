# SOJT Frontend Architecture — Gọn & Chuẩn Production (TypeScript)

> **Dự án:** Smart OJT Management & Attendance Verification (**SOJT**)  
> **Phạm vi tập trung:**
> 1. **Kỳ OJT & Tuyển dụng:** Mở kỳ, duyệt doanh nghiệp, đăng vị trí, **sinh viên tìm công ty & apply**, doanh nghiệp tiếp nhận.
> 2. **Quản lý sinh viên (chỉ tập trung Điểm danh):** Chấm công qua Kiosk IoT (ESP32/RC522/ESP32-CAM/BLE), đồng bộ offline, chống trùng sự kiện, bảng công & cảnh báo vắng mặt.
> 3. **Phân quyền 6 Role (RBAC + Company Scope):** `student`, `company`, `mentor`, `student-affairs` (Phòng Công tác Sinh viên), `ojt-coordinator`, `admin`.

---

## 1. Tech Stack (TypeScript-First, tối giản nhưng chuẩn Production)

| Hạng mục | Công nghệ | Mục đích |
| :--- | :--- | :--- |
| **Core** | React 19 + TypeScript 5 (`strict`) + Vite 6 | Nhẹ, type-safe, code-splitting theo từng role |
| **Routing** | React Router v7 | Nested routes theo 6 role + `RoleGuard` |
| **Server State** | TanStack Query v5 | Cache API, dedupe request, auto refetch |
| **Client State** | Zustand | Lưu Auth session (`role`, `companyId`) & UI state |
| **Form & Validate** | React Hook Form + Zod | Form apply, đăng tin, duyệt ngoại lệ điểm danh |
| **HTTP & Realtime** | Axios + `@microsoft/signalr` | JWT Refresh, `X-Idempotency-Key`, nhận trạng thái Kiosk realtime |
| **UI** | Tailwind CSS + shadcn/ui + Lucide | Dashboard gọn đẹp, tái sử dụng component dễ |

---

## 2. Nguyên tắc kiến trúc (3 lớp gọn nhẹ)

```mermaid
flowchart TD
    APP["src/app<br/>(Router tổng, Providers, Auth & Role Guard)"]
    ROLES["src/roles/*<br/>(6 thư mục độc lập theo Role)"]
    FEATURES["src/features/*<br/>(6 Domain Module dùng chung: Auth, Terms, Companies, Applications, Attendance, Kiosks)"]
    SHARED["src/shared/*<br/>(Axios, SignalR, UI Kit, PortalLayout, Utils)"]

    APP --> ROLES
    APP --> SHARED
    ROLES --> FEATURES
    ROLES --> SHARED
    FEATURES --> SHARED
```

- **Tách riêng 6 role trong `src/roles/`** để code độc lập, lazy-load riêng bundle từng role và **không import chéo giữa các role**.
- **Dùng chung 1 `PortalLayout`** trong `src/shared/layouts/`, mỗi role chỉ truyền file cấu hình menu `nav.ts` riêng (không tạo thừa 6 layout lặp lại).
- **Mọi logic nghiệp vụ dùng chung** (API, Types, Zod Schema, Query Hooks) gom vào **6 module trong `src/features/`**.

---

## 3. Cấu trúc thư mục chuẩn Production

```text
smartojt-fe/
├── public/
├── src/
│   ├── main.tsx
│   ├── vite-env.d.ts
│   │
│   ├── app/                                # Khởi tạo app, Routing tổng & Phân quyền
│   │   ├── App.tsx
│   │   ├── providers/
│   │   │   ├── AppProviders.tsx            # QueryClient + Auth + SignalR + Toaster
│   │   │   └── RealtimeProvider.tsx        # Lắng nghe sự kiện Check-in & Kiosk Offline
│   │   └── router/
│   │       ├── index.tsx                   # Gom Public routes + 6 Role routes (React.lazy)
│   │       ├── route-paths.ts              # Hằng số đường dẫn tập trung
│   │       └── guards/
│   │           ├── AuthGuard.tsx           # Chưa login -> /login
│   │           └── RoleGuard.tsx           # Check role + companyId scope -> 403 nếu sai
│   │
│   ├── pages/                              # Trang dùng chung ngoài 6 role
│   │   ├── LoginPage.tsx
│   │   ├── ForbiddenPage.tsx               # 403
│   │   └── NotFoundPage.tsx                # 404
│   │
│   ├── roles/                              # === PHÂN CHIA RÕ 6 THƯ MỤC THEO ROLE ===
│   │   │
│   │   ├── student/                        # 1. STUDENT (Sinh viên)
│   │   │   ├── index.ts
│   │   │   ├── routes.tsx                  # /student/*
│   │   │   ├── nav.ts                      # Menu sidebar của Student
│   │   │   └── pages/
│   │   │       ├── StudentDashboardPage.tsx        # Tổng quan trạng thái apply & chuyên cần
│   │   │       ├── CompanyJobsPage.tsx             # Tìm công ty, xem vị trí OJT & nộp đơn Apply
│   │   │       ├── MyApplicationsPage.tsx          # Theo dõi kết quả ứng tuyển / nhận offer
│   │   │       └── MyAttendancePage.tsx            # Lịch sử điểm danh IoT & bảng công cá nhân
│   │   │
│   │   ├── company/                        # 2. COMPANY (Doanh nghiệp / HR) — Scope theo companyId
│   │   │   ├── index.ts
│   │   │   ├── routes.tsx                  # /company/*
│   │   │   ├── nav.ts
│   │   │   └── pages/
│   │   │       ├── CompanyDashboardPage.tsx        # Thống kê đơn apply, SV thực tập & trạng thái Kiosk
│   │   │       ├── JobPostsPage.tsx                # Đăng & quản lý vị trí tuyển dụng OJT
│   │   │       ├── ApplicationsPage.tsx            # Duyệt hồ sơ SV apply, tiếp nhận & gán Mentor
│   │   │       └── CompanyAttendancePage.tsx       # Danh sách SV tại DN & bảng điểm danh IoT
│   │   │
│   │   ├── mentor/                         # 3. MENTOR (Người hướng dẫn tại DN) — Scope DN + SV được gán
│   │   │   ├── index.ts
│   │   │   ├── routes.tsx                  # /mentor/*
│   │   │   ├── nav.ts
│   │   │   └── pages/
│   │   │       ├── MentorInternsPage.tsx           # Danh sách SV được gán & tỷ lệ chuyên cần
│   │   │       └── AttendanceVerifyPage.tsx        # Xác minh điểm danh IoT, bản ghi offline & giải trình vắng
│   │   │
│   │   ├── student-affairs/                # 4. STUDENT AFFAIRS (Phòng Công tác Sinh viên - CTSV)
│   │   │   ├── index.ts
│   │   │   ├── routes.tsx                  # /student-affairs/*
│   │   │   ├── nav.ts
│   │   │   └── pages/
│   │   │       ├── StudentDirectoryPage.tsx        # Danh sách SV OJT & tình trạng doanh nghiệp thực tập
│   │   │       └── StudentAttendancePage.tsx       # Theo dõi điểm danh, bảng công & cảnh báo vắng mặt
│   │   │
│   │   ├── ojt-coordinator/                # 5. OJT COORDINATOR (Điều phối viên OJT)
│   │   │   ├── index.ts
│   │   │   ├── routes.tsx                  # /coordinator/*
│   │   │   ├── nav.ts
│   │   │   └── pages/
│   │   │       ├── CoordinatorDashboardPage.tsx    # KPI toàn kỳ: SV đã có DN, tỷ lệ chuyên cần, cảnh báo
│   │   │       ├── OjtTermsPage.tsx                # Mở / đóng & cấu hình kỳ OJT
│   │   │       ├── CompanyApprovalPage.tsx         # Duyệt doanh nghiệp & vị trí tuyển dụng
│   │   │       └── AttendanceOverviewPage.tsx      # Quản lý SV toàn kỳ, tổng hợp điểm danh & xuất báo cáo
│   │   │
│   │   └── admin/                          # 6. ADMINISTRATOR (Quản trị hệ thống)
│   │       ├── index.ts
│   │       ├── routes.tsx                  # /admin/*
│   │       ├── nav.ts
│   │       └── pages/
│   │           ├── UsersPage.tsx                   # Quản lý tài khoản, gán 6 role & companyId (RBAC)
│   │           ├── KiosksPage.tsx                  # Quản lý Kiosk ESP32, heartbeat & xử lý đồng bộ offline/trùng
│   │           └── AuditLogsPage.tsx               # Tra cứu lịch sử thao tác hệ thống
│   │
│   ├── features/                           # === 6 DOMAIN MODULE DÙNG CHUNG ===
│   │   ├── auth/                           # Login, JWT refresh, auth.store.ts, auth.types.ts
│   │   ├── ojt-terms/                      # API, types, hooks cho Kỳ OJT
│   │   ├── companies/                      # API, types, hooks cho Doanh nghiệp & Job Posts
│   │   ├── applications/                   # API, types, hooks cho Ứng tuyển, Tiếp nhận & Gán Mentor
│   │   ├── attendance/                     # API, types, hooks & widgets Điểm danh IoT:
│   │   │   ├── api/attendance.api.ts
│   │   │   ├── hooks/useAttendance.ts
│   │   │   ├── types/attendance.types.ts   # CheckInMethod, SyncStatus (ONLINE/OFFLINE/DUPLICATE)
│   │   │   └── components/
│   │   │       ├── AttendanceTable.tsx     # Bảng điểm danh dùng lại ở 5 role
│   │   │       ├── SyncStatusBadge.tsx     # Badge: Online / Offline Synced / Duplicate
│   │   │       └── CheckInProofModal.tsx   # Xem ảnh ESP32-CAM + UID RFID / BLE
│   │   └── kiosks/                         # API, SignalR hook & KioskStatusBadge (Online/Offline alert)
│   │
│   ├── shared/                             # Hạ tầng & UI Kit dùng chung
│   │   ├── api/
│   │   │   ├── axios.ts                    # Bearer JWT, refresh queue, X-Idempotency-Key, parse lỗi ASP.NET
│   │   │   ├── query-keys.ts               # Factory key TanStack Query (gắn companyId chống lẫn cache)
│   │   │   └── signalr.ts                  # Client kết nối SignalR Hub (IoT heartbeat & check-in)
│   │   ├── components/
│   │   │   ├── ui/                         # shadcn/ui primitives (Button, Table, Dialog, Badge, Input...)
│   │   │   └── DataTable.tsx               # Wrapper TanStack Table (search, filter, pagination)
│   │   ├── layouts/
│   │   │   └── PortalLayout.tsx            # Shell chung (Sidebar theo role + Header + Cảnh báo Kiosk offline)
│   │   ├── constants/
│   │   │   └── roles.ts                    # Enum 6 roles + default route sau khi login
│   │   ├── types/
│   │   │   └── api.types.ts                # ApiResponse<T>, PaginatedResult<T>
│   │   └── utils/
│   │       ├── cn.ts
│   │       └── date.ts                     # Format giờ VN (UTC+7)
│   │
│   └── styles/
│       └── globals.css
│
├── .env.example                            # VITE_API_BASE_URL, VITE_SIGNALR_URL
├── eslint.config.js                        # TS strict + chặn import chéo giữa src/roles/*
├── package.json
├── tailwind.config.ts
├── tsconfig.json                           # strict: true + path aliases (@app, @roles, @features, @shared)
├── vite.config.ts
└── README.md
```

---

## 4. Ma trận 6 Role — Gọn đúng 2 luồng nghiệp vụ chính

| Role | Base Route | Scope dữ liệu | Luồng Tuyển dụng (Tìm Cty / Apply) | Luồng Quản lý SV (Chỉ Điểm danh) |
| :--- | :--- | :--- | :--- | :--- |
| **`student`** | `/student/*` | Bản thân | Tìm công ty, xem vị trí OJT, nộp đơn Apply, xem kết quả | Xem lịch sử check-in IoT & bảng công cá nhân |
| **`company`** | `/company/*` | `companyId` | Đăng tin OJT, duyệt đơn apply, tiếp nhận & gán Mentor | Xem danh sách SV thực tập, bảng điểm danh & trạng thái Kiosk của DN |
| **`mentor`** | `/mentor/*` | DN + SV được gán | Xem danh sách SV được gán vào mình | Xác minh check-in IoT, kiểm tra bản ghi đồng bộ offline & duyệt giải trình vắng |
| **`student-affairs`** | `/student-affairs/*` | Sinh viên toàn trường | Theo dõi tình trạng SV đã có DN hay chưa | Theo dõi điểm danh, tỷ lệ chuyên cần, cảnh báo vắng mặt & xuất báo cáo |
| **`ojt-coordinator`** | `/coordinator/*` | Toàn kỳ OJT | Mở kỳ OJT, duyệt doanh nghiệp & tin tuyển dụng | Giám sát chuyên cần toàn kỳ, xử lý cảnh báo vắng & xuất báo cáo công |
| **`admin`** | `/admin/*` | Toàn hệ thống | Quản lý user, gán role & `companyId` | Quản trị Kiosk ESP32, log đồng bộ offline/trùng sự kiện & Audit Logs |

---

## 5. Quy ước Production tối thiểu cần giữ

1. **Path Aliases (`tsconfig.json`):** `@app/*`, `@roles/*`, `@features/*`, `@shared/*`, `@pages/*`.
2. **Code-splitting theo Role:** Lazy-load từng `roles/*/routes.tsx` trong `src/app/router/index.tsx` để mỗi role chỉ tải đúng phần code của mình.
3. **Chống trùng sự kiện & An toàn dữ liệu:**
   - Gắn `X-Idempotency-Key` (UUID) trong `axios.ts` cho các thao tác `POST/PUT/PATCH` quan trọng (apply, duyệt đơn, xác nhận điểm danh).
   - Mọi query key của `company` và `mentor` đều chứa `companyId` để tránh lẫn cache khi đổi tài khoản.
4. **Cảnh báo IoT realtime:** `PortalLayout` hiển thị banner cảnh báo khi SignalR báo Kiosk mất kết nối (`KIOSK_OFFLINE`) cho `company`, `ojt-coordinator`, `admin`.

---

## 6. Lộ trình code gọn 3 bước (khớp Demo MVP)

1. **Bước 1 — Khung dự án & Phân quyền:** Dựng Vite + React + TS, `PortalLayout`, `LoginPage`, `axios.ts` (JWT), `RoleGuard` cho 6 role.
2. **Bước 2 — Luồng SV tìm công ty & Apply:** Làm `ojt-terms`, `companies`, `applications` + các trang tương ứng của `ojt-coordinator`, `company`, `student`.
3. **Bước 3 — Quản lý Điểm danh IoT & Admin:** Làm `attendance`, `kiosks`, kết nối SignalR + các trang điểm danh của 6 role và màn hình `admin` (Users, Kiosks, Audit Logs).
