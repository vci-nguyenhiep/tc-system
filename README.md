# HRM System

Hệ thống quản lý nhân sự (Human Resource Management) - Quy mô 500-1.000 nhân viên.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18+ · TypeScript · Vite · Ant Design 5 · Zustand |
| Backend | .NET 10 · ASP.NET Core Web API · C# |
| Architecture | Clean Architecture · CQRS · MediatR |
| Database | SQL Server |
| Cache | Redis |
| Message Queue | AWS SQS |
| Container | Docker · Docker Compose |
| CI/CD | GitHub Actions · Appleboy SSH Deploy |

## Cấu trúc dự án

```
├── .cursor/rules/          # Agent rules (BE, FE, QA)
├── .github/workflows/      # CI/CD pipelines
├── docs/                   # Tài liệu dự án
├── src/
│   ├── backend/            # .NET Backend (Clean Architecture)
│   │   ├── src/
│   │   │   ├── HRM.Domain/
│   │   │   ├── HRM.Application/
│   │   │   ├── HRM.Infrastructure/
│   │   │   └── HRM.API/
│   │   └── tests/
│   └── frontend/           # React Frontend
│       └── src/
│           ├── app/
│           ├── features/
│           └── shared/
├── docker-compose.yml
└── README.md
```

## Khởi chạy với Docker Compose

```bash
docker compose up -d
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| API | http://localhost:5000 |
| SQL Server | localhost:1433 |
| Redis | localhost:6379 |

## Phát triển local

### Backend

```bash
cd src/backend
dotnet restore
dotnet run --project src/HRM.API
```

### Frontend

```bash
cd src/frontend
pnpm install
pnpm dev
```

## Tài liệu

- [Kiến trúc hệ thống](docs/00-ARCHITECTURE.md)
- [Coding Conventions](docs/00-CODING-CONVENTIONS.md)
- [PRD - Yêu cầu sản phẩm](docs/01-PRD.md)
- [Kế hoạch Sprint](docs/02-SPRINT-PLAN.md)
