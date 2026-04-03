# HRM System - Kiến trúc hệ thống

## 1. Tổng quan kiến trúc

```
┌─────────────────────────────────────────────────────────┐
│                      CLIENT                             │
│              React JS + Ant Design + Vite               │
│                    (SPA - Web)                          │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTPS (REST API)
┌──────────────────────▼──────────────────────────────────┐
│                    API GATEWAY                          │
│               .NET 8 Web API (HRM.API)                  │
│         JWT Auth · Rate Limiting · CORS                 │
└──┬───────────┬───────────┬──────────┬───────────────────┘
   │           │           │          │
   ▼           ▼           ▼          ▼
┌──────┐  ┌────────┐  ┌────────┐  ┌────────┐
│SQL   │  │ Redis  │  │AWS SQS │  │ZKTeco  │
│Server│  │ Cache  │  │ Queue  │  │ Device │
└──────┘  └────────┘  └────────┘  └────────┘
```

## 2. Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18+ · TypeScript · Vite · Ant Design 5 · Zustand |
| **Backend** | .NET 8 · ASP.NET Core Web API · C# 12 |
| **Architecture** | Clean Architecture · CQRS · MediatR |
| **ORM** | Entity Framework Core 8 |
| **Database** | SQL Server |
| **Caching** | Redis (StackExchange.Redis) |
| **Message Queue** | AWS SQS |
| **Real-time** | SignalR |
| **Auth** | JWT Bearer Token + Refresh Token |
| **Email** | SMTP (MailKit) |
| **Chấm công** | ZKTeco SDK (khuôn mặt, bàn tay, vân tay) |
| **Container** | Docker + Docker Compose |
| **CI/CD** | GitHub Actions + Appleboy SSH Deploy |
| **Source Control** | Git (Monorepo) |

## 3. Clean Architecture - Backend

```
┌─────────────────────────────────────────────────┐
│                  HRM.API                        │
│         (Presentation / Entry Point)            │
│  Controllers · Middleware · Filters · DI Setup  │
└──────────────────────┬──────────────────────────┘
                       │ depends on
┌──────────────────────▼──────────────────────────┐
│              HRM.Application                    │
│          (Use Cases / Business Logic)           │
│  Commands · Queries · Handlers · Validators     │
│  DTOs · Interfaces · Mappings · Behaviors       │
└──────────────────────┬──────────────────────────┘
                       │ depends on
┌──────────────────────▼──────────────────────────┐
│                HRM.Domain                       │
│           (Enterprise Business Rules)           │
│  Entities · Value Objects · Enums               │
│  Domain Events · Specifications · Exceptions    │
└─────────────────────────────────────────────────┘
        ▲
        │ implements interfaces from Application
┌───────┴─────────────────────────────────────────┐
│             HRM.Infrastructure                  │
│         (External Concerns / I/O)               │
│  EF Core DbContext · Repositories · Migrations  │
│  Redis · AWS SQS · Email · ZKTeco · SignalR     │
└─────────────────────────────────────────────────┘
```

### Dependency Rule
- **Domain** → không phụ thuộc vào bất kỳ layer nào
- **Application** → chỉ phụ thuộc vào Domain
- **Infrastructure** → phụ thuộc vào Application (implement interfaces)
- **API** → phụ thuộc vào Application và Infrastructure (DI registration)

## 4. Cấu trúc thư mục Monorepo

```
hrm-system/
├── .cursor/
│   └── rules/
│       ├── backend-agent.mdc
│       ├── frontend-agent.mdc
│       └── qa-agent.mdc
├── .github/
│   └── workflows/
│       ├── ci-backend.yml
│       └── ci-frontend.yml
├── docs/
│   ├── 00-ARCHITECTURE.md
│   ├── 00-CODING-CONVENTIONS.md
│   ├── 01-PRD.md
│   └── 02-SPRINT-PLAN.md
├── src/
│   ├── backend/
│   │   ├── HRM.sln
│   │   ├── src/
│   │   │   ├── HRM.Domain/
│   │   │   │   ├── Common/
│   │   │   │   │   ├── BaseEntity.cs
│   │   │   │   │   ├── BaseAuditableEntity.cs
│   │   │   │   │   ├── IDomainEvent.cs
│   │   │   │   │   └── IHasDomainEvents.cs
│   │   │   │   ├── Entities/
│   │   │   │   │   ├── Employee.cs
│   │   │   │   │   ├── Department.cs
│   │   │   │   │   ├── Branch.cs
│   │   │   │   │   ├── Contract.cs
│   │   │   │   │   ├── Attendance.cs
│   │   │   │   │   ├── LeaveRequest.cs
│   │   │   │   │   ├── Payroll.cs
│   │   │   │   │   ├── KpiEvaluation.cs
│   │   │   │   │   └── ...
│   │   │   │   ├── Enums/
│   │   │   │   ├── ValueObjects/
│   │   │   │   ├── Events/
│   │   │   │   ├── Exceptions/
│   │   │   │   └── HRM.Domain.csproj
│   │   │   │
│   │   │   ├── HRM.Application/
│   │   │   │   ├── Common/
│   │   │   │   │   ├── Interfaces/
│   │   │   │   │   │   ├── IApplicationDbContext.cs
│   │   │   │   │   │   ├── ICacheService.cs
│   │   │   │   │   │   ├── IMessageQueue.cs
│   │   │   │   │   │   ├── IEmailService.cs
│   │   │   │   │   │   ├── ICurrentUserService.cs
│   │   │   │   │   │   └── IZkTecoService.cs
│   │   │   │   │   ├── Behaviors/
│   │   │   │   │   │   ├── ValidationBehavior.cs
│   │   │   │   │   │   ├── LoggingBehavior.cs
│   │   │   │   │   │   └── CachingBehavior.cs
│   │   │   │   │   ├── Models/
│   │   │   │   │   │   ├── PaginatedList.cs
│   │   │   │   │   │   └── Result.cs
│   │   │   │   │   └── Mappings/
│   │   │   │   ├── Features/
│   │   │   │   │   ├── Employees/
│   │   │   │   │   │   ├── Commands/
│   │   │   │   │   │   │   ├── CreateEmployee/
│   │   │   │   │   │   │   │   ├── CreateEmployeeCommand.cs
│   │   │   │   │   │   │   │   ├── CreateEmployeeCommandHandler.cs
│   │   │   │   │   │   │   │   └── CreateEmployeeCommandValidator.cs
│   │   │   │   │   │   │   └── UpdateEmployee/
│   │   │   │   │   │   └── Queries/
│   │   │   │   │   │       ├── GetEmployeeById/
│   │   │   │   │   │       └── GetEmployees/
│   │   │   │   │   ├── Departments/
│   │   │   │   │   ├── Attendance/
│   │   │   │   │   ├── Leave/
│   │   │   │   │   ├── Payroll/
│   │   │   │   │   ├── Kpi/
│   │   │   │   │   └── ...
│   │   │   │   └── HRM.Application.csproj
│   │   │   │
│   │   │   ├── HRM.Infrastructure/
│   │   │   │   ├── Persistence/
│   │   │   │   │   ├── ApplicationDbContext.cs
│   │   │   │   │   ├── Configurations/        (EF Fluent API)
│   │   │   │   │   ├── Migrations/
│   │   │   │   │   ├── Interceptors/
│   │   │   │   │   │   └── AuditableEntityInterceptor.cs
│   │   │   │   │   └── Seeds/
│   │   │   │   ├── Caching/
│   │   │   │   │   └── RedisCacheService.cs
│   │   │   │   ├── Messaging/
│   │   │   │   │   └── SqsMessageQueue.cs
│   │   │   │   ├── Email/
│   │   │   │   │   └── SmtpEmailService.cs
│   │   │   │   ├── ZkTeco/
│   │   │   │   │   └── ZkTecoService.cs
│   │   │   │   ├── Identity/
│   │   │   │   │   ├── JwtTokenService.cs
│   │   │   │   │   └── CurrentUserService.cs
│   │   │   │   ├── DependencyInjection.cs
│   │   │   │   └── HRM.Infrastructure.csproj
│   │   │   │
│   │   │   └── HRM.API/
│   │   │       ├── Controllers/
│   │   │       │   ├── AuthController.cs
│   │   │       │   ├── EmployeesController.cs
│   │   │       │   ├── DepartmentsController.cs
│   │   │       │   └── ...
│   │   │       ├── Middleware/
│   │   │       │   ├── ExceptionHandlingMiddleware.cs
│   │   │       │   └── RequestLoggingMiddleware.cs
│   │   │       ├── Filters/
│   │   │       │   └── PermissionAuthorizationFilter.cs
│   │   │       ├── appsettings.json
│   │   │       ├── Program.cs
│   │   │       ├── Dockerfile
│   │   │       └── HRM.API.csproj
│   │   │
│   │   └── tests/
│   │       ├── HRM.Domain.Tests/
│   │       ├── HRM.Application.Tests/
│   │       └── HRM.API.Tests/
│   │
│   └── frontend/
│       ├── public/
│       ├── src/
│       │   ├── app/
│       │   │   ├── App.tsx
│       │   │   ├── routes.tsx
│       │   │   └── providers.tsx
│       │   ├── features/
│       │   │   ├── auth/
│       │   │   │   ├── components/
│       │   │   │   ├── hooks/
│       │   │   │   ├── services/
│       │   │   │   ├── stores/
│       │   │   │   ├── types/
│       │   │   │   └── index.ts
│       │   │   ├── employees/
│       │   │   ├── departments/
│       │   │   ├── attendance/
│       │   │   ├── leave/
│       │   │   ├── payroll/
│       │   │   ├── kpi/
│       │   │   ├── training/
│       │   │   ├── assets-management/
│       │   │   └── dashboard/
│       │   ├── shared/
│       │   │   ├── components/
│       │   │   │   ├── layout/
│       │   │   │   │   ├── MainLayout.tsx
│       │   │   │   │   ├── Sidebar.tsx
│       │   │   │   │   └── Header.tsx
│       │   │   │   ├── ui/
│       │   │   │   └── data-display/
│       │   │   ├── hooks/
│       │   │   │   ├── useAuth.ts
│       │   │   │   ├── usePermission.ts
│       │   │   │   └── usePagination.ts
│       │   │   ├── services/
│       │   │   │   ├── api.ts            (Axios instance)
│       │   │   │   └── notification.ts
│       │   │   ├── stores/
│       │   │   │   └── authStore.ts
│       │   │   ├── types/
│       │   │   │   ├── api.ts
│       │   │   │   └── common.ts
│       │   │   ├── utils/
│       │   │   │   ├── format.ts
│       │   │   │   ├── date.ts
│       │   │   │   └── permission.ts
│       │   │   └── constants/
│       │   │       ├── routes.ts
│       │   │       └── permissions.ts
│       │   ├── main.tsx
│       │   └── vite-env.d.ts
│       ├── index.html
│       ├── vite.config.ts
│       ├── tsconfig.json
│       ├── .eslintrc.cjs
│       ├── .prettierrc
│       ├── Dockerfile
│       └── package.json
│
├── docker-compose.yml
├── docker-compose.dev.yml
├── .gitignore
├── .editorconfig
└── README.md
```

## 5. CQRS Pattern - Chi tiết

```
Request → Controller → MediatR → Handler → Response
                                    │
                    ┌───────────────┼───────────────┐
                    │               │               │
              Validation      Business Logic    Side Effects
              (FluentValidation)  (Domain)     (Events/Queue)
```

### Command Flow (ghi dữ liệu)
```
CreateEmployeeCommand
  → ValidationBehavior (FluentValidation)
  → LoggingBehavior
  → CreateEmployeeCommandHandler
    → Domain Entity creation/update
    → DbContext.SaveChanges()
    → Publish Domain Events
  → Result<int> (Employee ID)
```

### Query Flow (đọc dữ liệu)
```
GetEmployeesQuery
  → CachingBehavior (Redis check)
  → GetEmployeesQueryHandler
    → DbContext (EF Core, AsNoTracking)
    → Mapping (Entity → DTO)
  → PaginatedList<EmployeeDto>
```

## 6. Phân quyền - Thiết kế kỹ thuật

### Database Schema

```
Users (1) ──── (N) UserRoles ──── (N) Roles
                                       │
                                  (N) RolePermissions (N)
                                       │
                                  Permissions
                                       │
Users (1) ──── (N) UserAdditionalPermissions ──── (1) Permissions

Users (1) ──── (N) UserDepartmentScopes ──── (1) Departments
Users (1) ──── (N) UserProjectScopes ──── (1) Projects
```

### Authorization Flow
```
Request
  → JWT Authentication (who are you?)
  → Permission Check (what can you do?)
    → Role Permissions (from assigned role)
    → Additional Permissions (granted to individual)
    → Data Scope Check (which data can you access?)
      → Department scope
      → Project scope
  → Allow / Deny
```

## 7. Tích hợp ZKTeco

```
ZKTeco Device ←──── Pull Data ────→ Background Service (.NET)
  (Khuôn mặt,                            │
   Bàn tay,                         Parse & Validate
   Vân tay)                               │
                                    Save to DB
                                          │
                                   Process Attendance
                                   (đi trễ, về sớm,
                                    quên chấm công)
```

- **Sync Strategy:** Scheduled job chạy mỗi 5-15 phút pull dữ liệu từ ZKTeco
- **Protocol:** ZKTeco SDK (ZKEMKEEPER) hoặc qua REST API nếu máy hỗ trợ
- **Fallback:** Hỗ trợ import file chấm công thủ công (Excel/CSV)

## 8. Message Queue (AWS SQS)

Các tác vụ nặng/không cần real-time sẽ đẩy vào SQS:

| Queue | Mục đích |
|-------|----------|
| `hrm-payroll-calculation` | Tính lương hàng loạt |
| `hrm-attendance-sync` | Đồng bộ chấm công từ ZKTeco |
| `hrm-email-notification` | Gửi email thông báo |
| `hrm-report-generation` | Xuất báo cáo lớn (Excel/PDF) |

## 9. Caching Strategy (Redis)

| Key Pattern | TTL | Mục đích |
|-------------|-----|----------|
| `dept:{id}` | 1h | Cache thông tin phòng ban |
| `branch:{id}` | 1h | Cache thông tin chi nhánh |
| `user:permissions:{userId}` | 15m | Cache quyền user |
| `employee:list:{hash}` | 5m | Cache danh sách nhân viên (theo filter) |
| `attendance:monthly:{empId}:{month}` | 10m | Cache bảng công tháng |
| `config:*` | 1h | Cache cấu hình hệ thống |

**Invalidation:** Cache bị xoá khi có write operation liên quan (event-driven).

## 10. Docker Compose

```yaml
services:
  hrm-api:       # .NET 8 API
  hrm-frontend:  # React (nginx)
  sqlserver:      # SQL Server 2022
  redis:          # Redis 7
  localstack:     # AWS SQS local (dev)
```

## 11. CI/CD Pipeline

```
Push to main/develop
       │
  GitHub Actions
       │
  ┌────┴────┐
  │         │
Build BE  Build FE
  │         │
Test BE   Test FE
  │         │
  └────┬────┘
       │
  Docker Build
       │
  Appleboy SSH Deploy
       │
  docker-compose up -d
```
