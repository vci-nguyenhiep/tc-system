# HRM System - Coding Conventions

## 1. Quy tắc chung

### Ngôn ngữ
- Code, comments, commit messages, PR descriptions: **tiếng Anh**
- Tài liệu nghiệp vụ, UI labels: **tiếng Việt**

### Git
- **Branch naming:** `feature/HRM-{ticket}-short-description`, `bugfix/HRM-{ticket}-short-description`, `hotfix/HRM-{ticket}-short-description`
- **Commit message:** Conventional Commits

```
feat(employees): add create employee endpoint
fix(payroll): correct BHXH calculation for part-time
chore(deps): update EF Core to 8.0.4
refactor(attendance): extract shift validation logic
docs(api): add swagger annotations for leave endpoints
test(kpi): add unit tests for monthly evaluation
```

### PR Rules
- Mỗi PR tập trung 1 feature/fix, không mix nhiều concerns
- PR description phải mô tả: what, why, how to test
- Phải có ít nhất 1 reviewer approve trước khi merge

---

## 2. Backend (.NET / C#)

### Naming Conventions

| Element | Convention | Ví dụ |
|---------|-----------|-------|
| Namespace | PascalCase | `HRM.Application.Features.Employees` |
| Class | PascalCase | `EmployeeService`, `CreateEmployeeCommand` |
| Interface | I + PascalCase | `IEmployeeRepository`, `ICacheService` |
| Method | PascalCase | `GetEmployeeById()`, `CalculateSalary()` |
| Property | PascalCase | `FirstName`, `DepartmentId` |
| Private field | _camelCase | `_repository`, `_logger` |
| Parameter | camelCase | `employeeId`, `departmentName` |
| Constant | PascalCase | `MaxRetryCount`, `DefaultPageSize` |
| Enum | PascalCase | `EmployeeStatus.Active` |
| Local variable | camelCase | `totalSalary`, `leaveBalance` |

### File Naming
- 1 file = 1 class/interface/enum (trừ record nhỏ có thể nhóm)
- File name = Class name: `CreateEmployeeCommand.cs`

### CQRS Naming

```
Commands:  {Action}{Entity}Command.cs          → CreateEmployeeCommand.cs
           {Action}{Entity}CommandHandler.cs    → CreateEmployeeCommandHandler.cs
           {Action}{Entity}CommandValidator.cs  → CreateEmployeeCommandValidator.cs

Queries:   Get{Entity}ByIdQuery.cs             → GetEmployeeByIdQuery.cs
           Get{Entities}Query.cs               → GetEmployeesQuery.cs
           Get{Entity}ByIdQueryHandler.cs       → GetEmployeeByIdQueryHandler.cs
```

### Controller Conventions

```csharp
[ApiController]
[Route("api/[controller]")]
public class EmployeesController : ControllerBase
{
    // GET    api/employees          → GetEmployees (list, paginated)
    // GET    api/employees/{id}     → GetEmployeeById
    // POST   api/employees          → CreateEmployee
    // PUT    api/employees/{id}     → UpdateEmployee
    // DELETE api/employees/{id}     → DeleteEmployee
    // PATCH  api/employees/{id}/status → UpdateEmployeeStatus
}
```

### API Response Format

```json
{
  "succeeded": true,
  "data": { },
  "message": "Employee created successfully",
  "errors": []
}
```

```json
{
  "succeeded": true,
  "data": [],
  "pagination": {
    "pageNumber": 1,
    "pageSize": 20,
    "totalCount": 150,
    "totalPages": 8
  }
}
```

### Entity Conventions

```csharp
public class Employee : BaseAuditableEntity
{
    // PK luôn là Guid
    // Navigation properties ở cuối class
    // Required fields dùng required keyword hoặc FluentValidation
    // Không dùng Data Annotations trên Entity, dùng Fluent API Configuration
}
```

### Error Handling
- Domain exceptions: `NotFoundException`, `ConflictException`, `ForbiddenException`, `ValidationException`
- Xử lý tập trung qua `ExceptionHandlingMiddleware`
- Không try-catch trong Controller

### Code Quality
- Không magic numbers/strings → dùng constants hoặc enum
- Không business logic trong Controller → đẩy vào Command/Query Handler
- Không business logic trong Infrastructure → đẩy vào Domain/Application
- Async/await cho tất cả I/O operations
- `CancellationToken` cho tất cả async methods

---

## 3. Frontend (React / TypeScript)

### Naming Conventions

| Element | Convention | Ví dụ |
|---------|-----------|-------|
| Component | PascalCase | `EmployeeList.tsx`, `LeaveRequestForm.tsx` |
| Hook | camelCase, prefix `use` | `useEmployees.ts`, `useAuth.ts` |
| Store (Zustand) | camelCase, suffix `Store` | `authStore.ts`, `employeeStore.ts` |
| Service | camelCase, suffix `Service` | `employeeService.ts` |
| Type/Interface | PascalCase | `Employee`, `CreateEmployeeRequest` |
| Constant | UPPER_SNAKE_CASE | `API_BASE_URL`, `MAX_PAGE_SIZE` |
| CSS/Style | kebab-case | `employee-list.module.css` |
| Util function | camelCase | `formatCurrency()`, `formatDate()` |
| Directory | kebab-case | `employees/`, `leave-management/` |

### Component Structure

```tsx
// 1. Imports
import { useState } from 'react';
import { Button } from 'antd';
// 2. Types (nếu nhỏ, không thì tách file)
interface Props { ... }
// 3. Component
export const EmployeeList: React.FC<Props> = ({ ... }) => {
  // hooks
  // derived state
  // handlers
  // render
};
```

### Feature Structure

```
features/employees/
├── components/
│   ├── EmployeeList.tsx
│   ├── EmployeeForm.tsx
│   └── EmployeeDetail.tsx
├── hooks/
│   ├── useEmployees.ts
│   └── useCreateEmployee.ts
├── services/
│   └── employeeService.ts
├── stores/
│   └── employeeStore.ts
├── types/
│   └── index.ts
└── index.ts              ← public API (re-export)
```

### API Service Pattern

```tsx
// services/employeeService.ts
const employeeService = {
  getAll: (params: GetEmployeesParams) =>
    api.get<PaginatedResponse<Employee>>('/employees', { params }),

  getById: (id: string) =>
    api.get<ApiResponse<Employee>>(`/employees/${id}`),

  create: (data: CreateEmployeeRequest) =>
    api.post<ApiResponse<Employee>>('/employees', data),
};
```

### Zustand Store Pattern

```tsx
// stores/authStore.ts
interface AuthState {
  user: User | null;
  token: string | null;
  login: (credentials: LoginRequest) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()((set) => ({
  user: null,
  token: null,
  login: async (credentials) => { ... },
  logout: () => set({ user: null, token: null }),
}));
```

### Code Quality
- Không `any` → dùng proper types
- Không inline styles → dùng Ant Design tokens hoặc CSS modules
- Không business logic trong component → tách vào hooks/services
- Memoize expensive computations: `useMemo`, `useCallback` khi cần
- Tất cả API calls phải handle loading, error, empty states

---

## 4. Database Conventions

### Table Naming
- PascalCase, số nhiều: `Employees`, `Departments`, `LeaveRequests`
- Junction table: `UserRoles`, `UserDepartmentScopes`

### Column Naming
- PascalCase: `FirstName`, `DepartmentId`, `CreatedAt`
- FK: `{Entity}Id` → `DepartmentId`, `ManagerId`
- Boolean: prefix `Is`/`Has` → `IsActive`, `HasApproved`

### Audit Columns (tất cả bảng)
- `CreatedBy` (string)
- `CreatedAt` (DateTimeOffset)
- `LastModifiedBy` (string, nullable)
- `LastModifiedAt` (DateTimeOffset, nullable)
- `IsDeleted` (bool) → soft delete

---

## 5. Testing Conventions

### Backend
- Unit test: `{ClassName}Tests.cs` → `CreateEmployeeCommandHandlerTests.cs`
- Test method naming: `{Method}_Should{Expected}_When{Condition}`

```csharp
public class CreateEmployeeCommandHandlerTests
{
    [Fact]
    public async Task Handle_ShouldCreateEmployee_WhenValidDataProvided()
    [Fact]
    public async Task Handle_ShouldThrowValidation_WhenEmailDuplicated()
}
```

### Frontend
- Test file cùng thư mục: `EmployeeList.test.tsx`
- Dùng React Testing Library + Vitest
