# HRM System - Quy trình làm việc Monorepo (BE + FE)

## 1. Tổng quan quy trình

```
                    ┌─────────────────┐
                    │   Sprint Task   │
                    │  (ví dụ: CRUD   │
                    │   Employee)     │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │  API Contract   │
                    │  (BE + FE cùng  │
                    │   thống nhất)   │
                    └───┬─────────┬───┘
                        │         │
              ┌─────────▼──┐  ┌──▼─────────┐
              │  BE branch  │  │  FE branch │
              │  feature/   │  │  feature/  │
              │  HRM-1-be-  │  │  HRM-1-fe- │
              │  employee   │  │  employee  │
              └─────┬──────┘  └──────┬─────┘
                    │                │
              ┌─────▼──────┐  ┌──────▼─────┐
              │  PR → dev  │  │  PR → dev  │
              │ (QA review)│  │ (QA review)│
              └─────┬──────┘  └──────┬─────┘
                    │                │
                    └───────┬────────┘
                    ┌───────▼────────┐
                    │   develop      │
                    │  (integration) │
                    └───────┬────────┘
                    ┌───────▼────────┐
                    │     main       │
                    │  (production)  │
                    └────────────────┘
```

---

## 2. Branching Strategy

### Nhánh chính

| Nhánh | Mục đích | Bảo vệ |
|-------|----------|--------|
| `main` | Production - code đã release | Chỉ merge từ `develop`, cần approval |
| `develop` | Integration - test tổng hợp | Merge từ feature/bugfix branches, cần PR review |

### Nhánh làm việc

| Loại | Format | Ví dụ |
|------|--------|-------|
| Feature BE | `feature/HRM-{id}-be-{mô-tả}` | `feature/HRM-1-be-employee-crud` |
| Feature FE | `feature/HRM-{id}-fe-{mô-tả}` | `feature/HRM-1-fe-employee-crud` |
| Feature Full-stack | `feature/HRM-{id}-{mô-tả}` | `feature/HRM-1-employee-crud` |
| Bug fix | `bugfix/HRM-{id}-{mô-tả}` | `bugfix/HRM-5-fix-login-error` |
| Hot fix | `hotfix/HRM-{id}-{mô-tả}` | `hotfix/HRM-9-security-patch` |

### Quy tắc

- Tất cả nhánh đều tạo từ `develop`
- Hotfix tạo từ `main`, sau khi merge `main` phải cherry-pick về `develop`
- BE branch chỉ chạm `src/backend/`
- FE branch chỉ chạm `src/frontend/`
- Nếu 1 task nhỏ, 1 người làm cả BE + FE: dùng 1 branch không có prefix `-be-` / `-fe-`

```
main
├── develop
│   ├── feature/HRM-1-be-employee-crud    ← BE dev
│   ├── feature/HRM-1-fe-employee-crud    ← FE dev
│   ├── feature/HRM-2-be-department-crud
│   ├── feature/HRM-2-fe-department-crud
│   ├── bugfix/HRM-5-fix-login
│   └── hotfix/HRM-9-security-patch
```

---

## 3. API Contract First

> **Nguyên tắc cốt lõi:** BE và FE phải thống nhất API contract TRƯỚC khi bắt đầu code.

### Quy trình định nghĩa contract

```
1. Nhận task từ Sprint Planning
2. BE + FE cùng review yêu cầu nghiệp vụ
3. Thống nhất API contract:
   - Endpoint URL + HTTP Method
   - Request body / query params / path params
   - Response format (DTO fields, types)
   - Error cases + HTTP status codes
   - Pagination format (nếu có)
4. Ghi contract vào docs/api-contracts/
5. Cả hai bắt đầu code song song
```

### Template API Contract

```markdown
## [Module] - [Tên API]

### Endpoint
`POST /api/employees`

### Headers
- `Authorization: Bearer {token}`
- `Content-Type: application/json`

### Request Body
| Field | Type | Required | Mô tả |
|-------|------|----------|--------|
| firstName | string | ✅ | Tên |
| lastName | string | ✅ | Họ |
| email | string | ✅ | Email công ty |
| departmentId | guid | ✅ | ID phòng ban |

### Response - Success (201)
{
  "succeeded": true,
  "data": {
    "id": "guid",
    "firstName": "string",
    "lastName": "string",
    "email": "string",
    "departmentId": "guid",
    "departmentName": "string",
    "createdAt": "2026-01-01T00:00:00Z"
  },
  "message": "Employee created successfully",
  "errors": []
}

### Response - Errors
| Status | Khi nào | Response |
|--------|---------|----------|
| 400 | Validation fail | `{ "succeeded": false, "errors": ["Email is required"] }` |
| 409 | Email đã tồn tại | `{ "succeeded": false, "message": "Email already exists" }` |
| 403 | Không có quyền | `{ "succeeded": false, "message": "Forbidden" }` |
```

### Thư mục lưu contract

```
docs/
└── api-contracts/
    ├── employees.md
    ├── departments.md
    ├── attendance.md
    ├── leave.md
    ├── payroll.md
    └── kpi.md
```

---

## 4. Quy trình code song song (BE + FE)

### BE Dev

```
1. Tạo branch: feature/HRM-{id}-be-{mô-tả} từ develop
2. Code theo API contract đã thống nhất:
   - Domain entities
   - Application (Commands/Queries/Handlers/Validators)
   - Infrastructure (nếu cần)
   - API Controller
3. Viết unit test cho business logic
4. Test API với Swagger UI / Postman
5. Commit theo conventional commits
6. Push branch → tạo PR vào develop
7. Chờ QA review → fix feedback → merge
```

### FE Dev

```
1. Tạo branch: feature/HRM-{id}-fe-{mô-tả} từ develop
2. Code theo API contract đã thống nhất:
   - Types/interfaces (từ contract)
   - API service (endpoint calls)
   - Zustand store (nếu cần)
   - Components (UI)
   - Hooks
3. Trong khi BE chưa xong: dùng mock data để phát triển
4. Khi BE đã merge: switch sang real API, test integration
5. Commit theo conventional commits
6. Push branch → tạo PR vào develop
7. Chờ QA review → fix feedback → merge
```

### Mock data cho FE (khi BE chưa xong)

```typescript
// services/employeeService.ts

// Mock data - xoá sau khi BE API sẵn sàng
const MOCK_EMPLOYEES: Employee[] = [
  { id: '1', firstName: 'Nguyễn', lastName: 'Văn A', email: 'a@company.com', ... },
  { id: '2', firstName: 'Trần', lastName: 'Thị B', email: 'b@company.com', ... },
];

const employeeService = {
  getAll: async (params: GetEmployeesParams): Promise<PaginatedResponse<Employee>> => {
    // TODO: Uncomment khi BE sẵn sàng
    // return api.get('/employees', { params });

    // Mock response
    return {
      succeeded: true,
      data: MOCK_EMPLOYEES,
      pagination: { pageNumber: 1, pageSize: 20, totalCount: 2, totalPages: 1 },
    };
  },
};
```

### Timeline song song

```
Ngày 1:  ┌─ BE + FE: Thống nhất API contract ─────────────┐
         └─────────────────────────────────────────────────┘

Ngày 2-4: ┌─ BE: Code API ────────────────────────────────┐
           │  Domain → Application → Infrastructure → API  │
           └───────────────────────────────────┬───────────┘
                                               │ PR + merge
           ┌─ FE: Code UI + Mock data ─────────┼──────────┐
           │  Types → Service → Store → UI     │          │
           └───────────────────────────────────┼──────────┘
                                               │
Ngày 5:    ┌─ FE: Switch mock → real API ──────▼──────────┐
           │  Test integration → Fix → PR + merge         │
           └───────────────────────────────────────────────┘
```

---

## 5. Pull Request (PR)

### Quy tắc tạo PR

- **1 PR = 1 task** (hoặc 1 phần nhỏ của task lớn)
- PR title: `feat(employees): add create employee API`
- PR phải có description: What, Why, How to test
- PR chỉ chạm đúng scope (BE hoặc FE)

### PR Template

```markdown
## Mô tả
- Thêm API tạo nhân viên mới

## Loại thay đổi
- [x] Feature mới
- [ ] Bug fix
- [ ] Refactoring
- [ ] Docs

## Checklist
- [ ] Code tuân thủ coding conventions
- [ ] Đã viết test
- [ ] Đã test local
- [ ] Không console.log / Debug.WriteLine còn sót

## Cách test
1. Chạy `dotnet run`
2. Mở Swagger: http://localhost:5000/swagger
3. POST /api/employees với body {...}
4. Verify response trả về 201

## Screenshots (nếu FE)
[Đính kèm ảnh giao diện]
```

### CI/CD tự động

```
PR chứa src/backend/**  → trigger ci-backend.yml  → build + test .NET
PR chứa src/frontend/** → trigger ci-frontend.yml → type check + build React
PR chứa cả hai          → trigger cả 2 workflows
```

### Review process

```
Tạo PR
  │
  ├─ CI chạy tự động (build, test, type check)
  │
  ├─ QA Agent review theo checklist:
  │   ├─ BE: architecture, CQRS pattern, security, performance
  │   └─ FE: component pattern, types, UX, accessibility
  │
  ├─ Reviewer approve hoặc request changes
  │
  └─ Merge vào develop (squash merge)
```

---

## 6. Tránh conflict trong Monorepo

### Phân vùng code rõ ràng

```
src/backend/   ← CHỈ BE dev chạm
src/frontend/  ← CHỈ FE dev chạm
docs/          ← cả hai có thể chạm → coordinate
```

### Khu vực dùng chung (cần coordinate)

| File/Folder | Khi nào đổi | Ai đổi |
|-------------|-------------|--------|
| `docker-compose.yml` | Thêm service mới | Ai cần, nhưng báo team |
| `.github/workflows/` | Đổi CI pipeline | DevOps / Tech Lead |
| `docs/api-contracts/` | Thêm/sửa API contract | BE + FE cùng review |
| `README.md` | Cập nhật hướng dẫn | Ai cần |

### Giải quyết conflict

1. **Rebase thường xuyên:** Pull `develop` vào branch ít nhất 1 lần/ngày

```bash
git checkout feature/HRM-1-be-employee
git fetch origin
git rebase origin/develop
```

2. **Conflict ở file chung:** Người merge sau chịu trách nhiệm resolve
3. **Không force push** lên branch đã có người khác review

---

## 7. Quy trình 1 Sprint (2 tuần)

### Tuần 1

| Ngày | Hoạt động |
|------|-----------|
| **Thứ 2** | Sprint Planning: phân task, ước lượng, thống nhất API contract cho từng task |
| **Thứ 3-6** | BE + FE code song song theo contract. Push PR hàng ngày nếu có |
| **Thứ 6** | Deadline PR cho các task ưu tiên cao. Code review + merge vào develop |

### Tuần 2

| Ngày | Hoạt động |
|------|-----------|
| **Thứ 2-3** | Tiếp tục code các task còn lại. FE integration test với BE |
| **Thứ 4** | Code freeze: tất cả PR phải merge xong. Bug fix only |
| **Thứ 5** | Integration test trên develop. Fix bugs nếu có |
| **Thứ 6** | Sprint Review + Retrospective. Merge develop → main (release) |

### Daily standup (hàng ngày)

Mỗi người trả lời 3 câu:
1. Hôm qua làm gì?
2. Hôm nay làm gì?
3. Có blocker gì không? (ví dụ: chờ API contract, chờ BE merge, ...)

---

## 8. Commit Convention

### Format

```
<type>(<scope>): <mô tả ngắn>

[body - optional]

[footer - optional]
```

### Types

| Type | Mô tả |
|------|--------|
| `feat` | Feature mới |
| `fix` | Sửa bug |
| `refactor` | Refactor code (không đổi behavior) |
| `docs` | Cập nhật tài liệu |
| `test` | Thêm/sửa test |
| `chore` | Config, dependencies, CI |
| `style` | Format code (không đổi logic) |
| `perf` | Cải thiện performance |

### Scope (theo module)

```
feat(employees): add create employee endpoint
fix(payroll): correct tax calculation for overtime
refactor(attendance): extract shift validation logic
docs(api): update employee contract
test(kpi): add monthly evaluation tests
chore(deps): upgrade Ant Design to 5.x
```

---

## 9. Quy trình release

```
develop (đã test đầy đủ)
    │
    ▼
Tạo PR: develop → main
    │
    ├─ CI chạy full test suite
    ├─ Tech Lead review + approve
    │
    ▼
Merge → main
    │
    ▼
GitHub Actions trigger deploy:
    ├─ Build Docker images
    ├─ SSH vào server (Appleboy)
    ├─ docker compose pull + up -d
    │
    ▼
Production updated ✅
```

### Rollback

```bash
# Nếu production lỗi → rollback về commit trước
git revert <commit-hash>
git push origin main
# CI tự động deploy lại
```

---

## 10. Checklist cho team

### Trước khi bắt đầu task

- [ ] Đã đọc yêu cầu nghiệp vụ trong PRD
- [ ] Đã thống nhất API contract với đối tác (BE ↔ FE)
- [ ] Đã tạo branch từ `develop` mới nhất
- [ ] Đã hiểu scope: chỉ chạm code trong phạm vi mình

### Trước khi tạo PR

- [ ] Code tuân thủ coding conventions
- [ ] Không `console.log` / `Debug.WriteLine` còn sót
- [ ] Đã viết test (nếu có business logic)
- [ ] Đã test local thành công
- [ ] Commit message đúng format
- [ ] PR description đầy đủ (what, why, how to test)

### Trước khi merge

- [ ] CI pass (build + test)
- [ ] Có ít nhất 1 approval
- [ ] Không conflict với develop
- [ ] Đã rebase develop mới nhất
