# HRM System - Kế hoạch Sprint

> Mỗi sprint kéo dài **2 tuần**. Tổng dự kiến: **11 sprints (~22 tuần)** (bao gồm Sprint 0).

---

## Sprint 0: Kiến trúc hệ thống & Thiết lập nền tảng

**Mục tiêu:** Thiết kế kiến trúc, quy tắc code, agent rules, khởi tạo monorepo.

### Tài liệu & Quy tắc
- [x] Thiết kế kiến trúc hệ thống (Clean Architecture, CQRS, MediatR)
- [x] Định nghĩa coding conventions (BE + FE + DB + Git)
- [x] Tạo Agent Rule - Backend (.NET)
- [x] Tạo Agent Rule - Frontend (React)
- [x] Tạo Agent Rule - QA
- [x] Tài liệu PRD nghiệp vụ
- [x] Kế hoạch Sprint

### Khởi tạo Monorepo
- [ ] Khởi tạo Git repository
- [ ] Tạo cấu trúc thư mục monorepo (src/backend, src/frontend, docs)
- [ ] Tạo .gitignore, .editorconfig
- [ ] Khởi tạo .NET Solution + 4 projects (Domain, Application, Infrastructure, API)
- [ ] Cài đặt NuGet packages cốt lõi (MediatR, FluentValidation, EF Core, Redis, SQS)
- [ ] Khởi tạo React project (Vite + TypeScript + Ant Design + Zustand)
- [ ] Cài đặt npm packages
- [ ] Tạo cấu trúc thư mục frontend (features, shared, app)
- [ ] Tạo docker-compose.yml (API, Frontend, SQL Server, Redis, LocalStack)
- [ ] Tạo Dockerfile cho backend và frontend
- [ ] Tạo GitHub Actions workflow (CI cho BE + FE)
- [ ] Verify: docker-compose up chạy thành công

### Kết quả sprint:
- ✅ Tài liệu kiến trúc, conventions, agent rules hoàn chỉnh
- ✅ Monorepo khởi tạo xong, chạy được qua Docker Compose
- ✅ CI pipeline hoạt động
- ✅ Team đã align về architecture & coding standards

---

## Sprint 1: Authentication, Authorization & Cấu trúc tổ chức

**Mục tiêu:** Thiết lập kiến trúc dự án, authentication, cấu trúc tổ chức.

### Backend (.NET)
- [ ] Khởi tạo project .NET (Clean Architecture / Vertical Slice)
- [ ] Cấu hình database (SQL Server / PostgreSQL), ORM (Entity Framework Core)
- [ ] Setup Migration, Seeding dữ liệu mẫu
- [ ] Authentication: đăng nhập, đăng xuất, JWT token, refresh token
- [ ] Authorization: RBAC cơ bản (Admin, HR, Manager, Employee)
- [ ] API quản lý chi nhánh (CRUD)
- [ ] API quản lý phòng ban (CRUD)
- [ ] API quản lý chức vụ/vị trí (CRUD)
- [ ] Logging, Exception handling middleware
- [ ] API documentation (Swagger)

### Frontend (React JS)
- [ ] Khởi tạo project React (Vite + TypeScript)
- [ ] Setup UI library (Ant Design / MUI)
- [ ] Setup state management (Redux Toolkit / Zustand)
- [ ] Setup routing (React Router)
- [ ] Trang đăng nhập
- [ ] Layout chính: sidebar, header, breadcrumb
- [ ] Quản lý chi nhánh (CRUD UI)
- [ ] Quản lý phòng ban (CRUD UI)
- [ ] Quản lý chức vụ (CRUD UI)

### Kết quả sprint:
- ✅ Dự án chạy được, đăng nhập thành công
- ✅ CRUD chi nhánh, phòng ban, chức vụ
- ✅ Phân quyền cơ bản hoạt động

---

## Sprint 2: Phân quyền nâng cao & Quản lý nhân sự (Phần 1)

**Mục tiêu:** Hoàn thiện hệ thống phân quyền, bắt đầu module nhân sự.

### Backend
- [ ] Phân quyền theo phòng ban (data-level authorization)
- [ ] Phân quyền theo dự án
- [ ] Phân quyền bổ sung: cấp/thu hồi quyền cụ thể cho cá nhân
- [ ] API quản lý quyền, vai trò
- [ ] API hồ sơ nhân viên: tạo mới, cập nhật, xem chi tiết
- [ ] API tìm kiếm, lọc, phân trang nhân viên
- [ ] Upload ảnh, tài liệu nhân viên

### Frontend
- [ ] Trang quản lý vai trò & phân quyền
- [ ] UI cấp quyền bổ sung cho cá nhân
- [ ] Trang danh sách nhân viên (table + filter + search + pagination)
- [ ] Trang thêm mới nhân viên (form nhiều bước)
- [ ] Trang chi tiết nhân viên (thông tin cá nhân, ảnh, tài liệu)

### Kết quả sprint:
- ✅ Phân quyền phức tạp hoạt động (role + phòng ban + dự án + bổ sung)
- ✅ CRUD nhân viên cơ bản

---

## Sprint 3: Quản lý nhân sự (Phần 2) - Hợp đồng & Quá trình công tác

**Mục tiêu:** Hoàn thiện module nhân sự.

### Backend
- [ ] API quản lý hợp đồng lao động (tạo, gia hạn, chấm dứt)
- [ ] API quản lý quá trình công tác (thuyên chuyển, bổ nhiệm, thăng chức)
- [ ] API quản lý trạng thái nhân viên
- [ ] API onboarding / offboarding checklist
- [ ] API quản lý dự án (CRUD, gán thành viên)
- [ ] Cảnh báo hợp đồng sắp hết hạn

### Frontend
- [ ] Tab hợp đồng trong trang chi tiết nhân viên
- [ ] Trang quản lý hợp đồng (danh sách, lọc theo trạng thái, sắp hết hạn)
- [ ] Tab quá trình công tác
- [ ] Onboarding / Offboarding checklist UI
- [ ] Trang quản lý dự án, gán thành viên
- [ ] Widget cảnh báo hợp đồng sắp hết hạn

### Kết quả sprint:
- ✅ Module nhân sự hoàn chỉnh
- ✅ Quản lý hợp đồng, quá trình công tác
- ✅ Onboarding / Offboarding

---

## Sprint 4: Chấm công & Ca làm việc (Phần 1)

**Mục tiêu:** Tích hợp ZKTeco, quản lý ca làm việc.

### Backend
- [ ] Tích hợp ZKTeco SDK/API: kết nối máy chấm công
- [ ] Đồng bộ dữ liệu chấm công từ ZKTeco (schedule job)
- [ ] API quản lý ca làm việc (ca ngày, ca đêm, ca xoay)
- [ ] API gán ca cho nhân viên/phòng ban
- [ ] API cấu hình lịch làm việc (tuần/tháng)
- [ ] API cấu hình ngày nghỉ linh hoạt (thay đổi ngày nghỉ tùy ý)
- [ ] API cấu hình ngày lễ

### Frontend
- [ ] Trang quản lý ca làm việc (CRUD)
- [ ] Trang gán ca cho nhân viên (drag & drop / calendar view)
- [ ] Trang cấu hình ngày nghỉ, ngày lễ
- [ ] Trang xem log chấm công thô từ máy

### Kết quả sprint:
- ✅ ZKTeco kết nối và đồng bộ dữ liệu thành công
- ✅ Quản lý ca làm việc phức tạp
- ✅ Cấu hình ngày nghỉ linh hoạt

---

## Sprint 5: Chấm công (Phần 2) & Nghỉ phép

**Mục tiêu:** Hoàn thiện bảng công, quản lý OT, nghỉ phép.

### Backend
- [ ] Xử lý logic chấm công: đi trễ, về sớm, quên chấm công
- [ ] API bảng công tổng hợp tháng
- [ ] API đơn giải trình chấm công (gửi, duyệt, từ chối)
- [ ] API đăng ký OT, phê duyệt OT
- [ ] API cấu hình loại nghỉ phép
- [ ] API cấu hình số ngày phép theo thâm niên
- [ ] API gửi đơn xin nghỉ phép
- [ ] Approval workflow: nhân viên → manager → HR
- [ ] API số dư phép (leave balance)

### Frontend
- [ ] Trang bảng công tổng hợp (monthly timesheet)
- [ ] Form giải trình chấm công
- [ ] Trang đăng ký & phê duyệt OT
- [ ] Trang cấu hình loại nghỉ phép
- [ ] Form gửi đơn nghỉ phép
- [ ] Trang phê duyệt đơn nghỉ phép (cho Manager/HR)
- [ ] Calendar view: lịch nghỉ phép team
- [ ] Widget số dư phép

### Kết quả sprint:
- ✅ Bảng công tổng hợp từ dữ liệu ZKTeco
- ✅ Quy trình OT hoàn chỉnh
- ✅ Module nghỉ phép hoạt động với approval workflow

---

## Sprint 6: Tính lương (Phần 1)

**Mục tiêu:** Xây dựng engine tính lương gross-to-net.

### Backend
- [ ] API cấu hình bảng lương (lương gross, hệ số)
- [ ] Engine tính lương gross-to-net:
  - BHXH (8%), BHYT (1.5%), BHTN (1%)
  - Thuế TNCN lũy tiến 7 bậc
  - Giảm trừ gia cảnh (bản thân 11tr, người phụ thuộc 4.4tr)
- [ ] Tính lương theo ngày công thực tế (liên kết bảng công)
- [ ] Tính lương OT (150%, 200%, 300%)
- [ ] API quản lý người phụ thuộc (cho giảm trừ gia cảnh)
- [ ] API khấu trừ: đi trễ, nghỉ không phép

### Frontend
- [ ] Trang cấu hình lương nhân viên
- [ ] Trang quản lý người phụ thuộc
- [ ] Trang tính lương tháng (chạy tính lương)
- [ ] Preview bảng lương trước khi chốt

### Kết quả sprint:
- ✅ Engine tính lương gross-to-net chính xác
- ✅ Tích hợp dữ liệu chấm công vào tính lương

---

## Sprint 7: Tính lương (Phần 2) - Payslip & Báo cáo lương

**Mục tiêu:** Hoàn thiện module lương, payslip, báo cáo.

### Backend
- [ ] API phiếu lương (payslip) cho nhân viên
- [ ] Khoá bảng lương theo tháng (lock payroll)
- [ ] API lịch sử lương, điều chỉnh lương
- [ ] API tạm ứng lương
- [ ] Xuất báo cáo lương (Excel)
- [ ] Xuất báo cáo thuế TNCN
- [ ] Xuất báo cáo BHXH
- [ ] Gửi payslip qua email

### Frontend
- [ ] Trang xem payslip (cho Employee)
- [ ] Trang bảng lương tổng hợp (cho HR)
- [ ] Chức năng khoá/mở khoá bảng lương
- [ ] Trang lịch sử lương nhân viên
- [ ] Xuất báo cáo lương, thuế, BHXH
- [ ] Trang quản lý tạm ứng

### Kết quả sprint:
- ✅ Module lương hoàn chỉnh
- ✅ Payslip gửi email tự động
- ✅ Báo cáo lương, thuế, BHXH

---

## Sprint 8: Đánh giá KPI

**Mục tiêu:** Xây dựng module đánh giá hiệu suất theo KPI.

### Backend
- [ ] API quản lý KPI template (bộ chỉ tiêu mẫu)
- [ ] API gán KPI cho nhân viên/phòng ban
- [ ] API cấu hình trọng số (weight) cho từng KPI
- [ ] API đánh giá KPI hàng tháng:
  - Nhân viên tự đánh giá
  - Manager đánh giá
  - HR xác nhận
- [ ] API tổng hợp KPI theo quý (từ 3 tháng)
- [ ] API tổng hợp KPI theo năm (từ 4 quý)
- [ ] API xếp loại hiệu suất
- [ ] Báo cáo KPI cá nhân, phòng ban

### Frontend
- [ ] Trang quản lý KPI template
- [ ] Trang gán KPI cho nhân viên
- [ ] Form tự đánh giá KPI (Employee)
- [ ] Form đánh giá KPI (Manager)
- [ ] Trang xác nhận KPI (HR)
- [ ] Dashboard KPI: biểu đồ tháng/quý/năm
- [ ] Báo cáo KPI xuất Excel

### Kết quả sprint:
- ✅ Quy trình đánh giá KPI 3 bước hoạt động
- ✅ Tổng hợp KPI quý/năm tự động
- ✅ Báo cáo KPI

---

## Sprint 9: Đào tạo, Tài sản & Thông báo

**Mục tiêu:** Hoàn thiện các module phụ trợ.

### Backend
- [ ] API quản lý khoá đào tạo (CRUD)
- [ ] API đăng ký, theo dõi tiến độ đào tạo
- [ ] API đánh giá sau đào tạo
- [ ] API quản lý chứng chỉ nhân viên
- [ ] API quản lý tài sản (CRUD)
- [ ] API cấp phát, thu hồi tài sản
- [ ] API lịch sử cấp phát tài sản
- [ ] Hệ thống notification in-app (real-time với SignalR)
- [ ] Email notification service (SMTP)
- [ ] API cấu hình email template
- [ ] Audit log: ghi lại mọi thao tác quan trọng

### Frontend
- [ ] Trang quản lý khoá đào tạo
- [ ] Trang đăng ký đào tạo (Employee)
- [ ] Trang quản lý chứng chỉ
- [ ] Trang quản lý tài sản (danh sách, trạng thái)
- [ ] Trang cấp phát / thu hồi tài sản
- [ ] Notification bell + dropdown
- [ ] Trang lịch sử thông báo
- [ ] Trang cấu hình email template

### Kết quả sprint:
- ✅ Module đào tạo hoạt động
- ✅ Module tài sản hoạt động
- ✅ Hệ thống thông báo real-time + email

---

## Sprint 10: Dashboard, Báo cáo tổng hợp & Hoàn thiện

**Mục tiêu:** Dashboard, báo cáo tổng hợp, tối ưu, kiểm thử.

### Backend
- [ ] API dashboard tổng quan: tổng NV, NV mới, nghỉ việc, tỷ lệ chấm công
- [ ] API báo cáo nhân sự: biến động, thâm niên
- [ ] API báo cáo chấm công tổng hợp
- [ ] API báo cáo nghỉ phép
- [ ] Xuất tất cả báo cáo ra Excel / PDF
- [ ] Tối ưu hiệu năng: caching, query optimization
- [ ] Security review: mã hoá dữ liệu nhạy cảm
- [ ] API rate limiting, input validation
- [ ] Unit test cho các business logic quan trọng

### Frontend
- [ ] Trang Dashboard chính:
  - Widget tổng nhân viên, NV mới, nghỉ việc
  - Biểu đồ nhân sự theo phòng ban/chi nhánh
  - Biểu đồ chấm công (đi trễ, OT)
  - Biểu đồ KPI trung bình
- [ ] Trang báo cáo tổng hợp (filter theo thời gian, phòng ban, chi nhánh)
- [ ] Xuất báo cáo Excel / PDF
- [ ] Responsive design cho tablet
- [ ] Tối ưu UX: loading states, error handling, empty states
- [ ] Kiểm thử end-to-end các luồng chính

### Kết quả sprint:
- ✅ Dashboard trực quan
- ✅ Tất cả báo cáo hoạt động
- ✅ Hệ thống sẵn sàng cho production

---

## Tổng kết Sprint

| Sprint | Module chính | Thời gian |
|--------|-------------|-----------|
| **Sprint 0** | **Kiến trúc, Conventions, Agent Rules, Khởi tạo Monorepo** | **Tuần 0-1** |
| Sprint 1 | Auth, Authorization, Cấu trúc tổ chức | Tuần 2-3 |
| Sprint 2 | Phân quyền nâng cao, Nhân sự (P1) | Tuần 4-5 |
| Sprint 3 | Nhân sự (P2) - Hợp đồng, Công tác | Tuần 6-7 |
| Sprint 4 | Chấm công & Ca làm việc (P1) - ZKTeco | Tuần 8-9 |
| Sprint 5 | Chấm công (P2) & Nghỉ phép | Tuần 10-11 |
| Sprint 6 | Tính lương (P1) - Engine | Tuần 12-13 |
| Sprint 7 | Tính lương (P2) - Payslip & Báo cáo | Tuần 14-15 |
| Sprint 8 | Đánh giá KPI | Tuần 16-17 |
| Sprint 9 | Đào tạo, Tài sản, Thông báo | Tuần 18-19 |
| Sprint 10 | Dashboard, Báo cáo, Hoàn thiện | Tuần 20-21 |

---

## Ghi chú

- Mỗi sprint nên có **sprint review** và **retrospective** cuối sprint
- Ưu tiên viết **unit test** cho business logic quan trọng (tính lương, chấm công, phân quyền)
- Có thể điều chỉnh thứ tự sprint tuỳ theo mức độ ưu tiên thực tế
- Module **Tuyển dụng** được bảo lưu, có thể bổ sung sau khi hoàn thành 10 sprint trên
