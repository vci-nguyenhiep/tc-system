# HRM System - Product Requirements Document (PRD)

## 1. Tổng quan dự án

| Thông tin | Chi tiết |
|-----------|----------|
| **Tên dự án** | HRM System (Human Resource Management) |
| **Quy mô** | 500 - 1.000 nhân viên |
| **Nền tảng** | Web Application |
| **Ngôn ngữ** | Tiếng Việt |
| **Tech Stack** | Backend: .NET · Frontend: React JS |

## 2. Đối tượng sử dụng (Actors)

| Vai trò | Mô tả |
|---------|--------|
| **Admin** | Quản trị toàn bộ hệ thống, cấu hình, phân quyền |
| **HR** | Quản lý nhân sự, hồ sơ, hợp đồng, lương, chấm công |
| **Manager** | Quản lý nhân viên thuộc phòng ban/dự án, duyệt đơn, đánh giá KPI |
| **Employee** | Xem thông tin cá nhân, chấm công, gửi đơn, xem lương |

## 3. Cấu trúc tổ chức

- Hệ thống hỗ trợ **nhiều chi nhánh** (branch/location)
- Mỗi chi nhánh có **nhiều phòng ban** (department)
- Mỗi phòng ban có **nhiều chức vụ/vị trí** (position/job title)
- Hỗ trợ quản lý theo **dự án** (project) xuyên phòng ban

---

## 4. Modules nghiệp vụ

### 4.1. Quản lý nhân sự (Employee Management)

**Mục tiêu:** Quản lý toàn bộ thông tin nhân viên từ khi vào đến khi rời công ty.

**Chức năng:**
- Hồ sơ nhân viên: thông tin cá nhân, ảnh, CMND/CCCD, địa chỉ, liên hệ khẩn cấp, trình độ học vấn, kinh nghiệm
- Quản lý hợp đồng lao động: thử việc, chính thức, gia hạn, chấm dứt
- Quản lý phòng ban, chức vụ, cấp bậc
- Quản lý chi nhánh
- Quản lý quá trình công tác: thuyên chuyển, bổ nhiệm, thăng chức, điều chuyển
- Quản lý trạng thái nhân viên: đang làm, nghỉ thai sản, nghỉ không lương, đã nghỉ việc
- Onboarding / Offboarding checklist

### 4.2. Chấm công & Quản lý ca làm việc (Attendance & Shift Management)

**Mục tiêu:** Ghi nhận thời gian làm việc thực tế, quản lý ca phức tạp.

**Chức năng:**
- Tích hợp máy chấm công **ZKTeco** (khuôn mặt, bàn tay, vân tay)
- Đồng bộ dữ liệu chấm công tự động từ máy ZKTeco về hệ thống
- Quản lý ca làm việc phức tạp:
  - Ca ngày, ca đêm
  - Ca xoay (rotating shift)
  - Gán ca cho nhân viên/phòng ban
  - Lịch ca linh hoạt theo tuần/tháng
- Cấu hình ngày nghỉ linh hoạt:
  - Thay đổi ngày nghỉ tùy ý (không cố định T7/CN)
  - Ngày nghỉ lễ theo lịch quốc gia
  - Ngày nghỉ riêng của công ty
- Ghi nhận: giờ vào, giờ ra, đi trễ, về sớm, quên chấm công
- Quản lý tăng ca (OT):
  - Đăng ký OT, phê duyệt OT
  - Tính OT theo luật VN (150% ngày thường, 200% ngày nghỉ, 300% ngày lễ)
- Bảng công tổng hợp theo tháng
- Đơn giải trình chấm công

### 4.3. Quản lý nghỉ phép (Leave Management)

**Mục tiêu:** Quản lý các loại nghỉ phép, quy trình phê duyệt.

**Chức năng:**
- Cấu hình loại nghỉ phép: phép năm, nghỉ ốm, nghỉ không lương, nghỉ cưới, nghỉ tang, nghỉ thai sản...
- Cấu hình số ngày phép theo thâm niên
- Gửi đơn xin nghỉ phép
- Quy trình phê duyệt đơn (approval workflow): nhân viên → manager → HR
- Số dư phép (leave balance): cộng dồn, chuyển phép năm sau
- Lịch nghỉ phép team/phòng ban (calendar view)
- Thông báo email khi gửi/duyệt/từ chối đơn

### 4.4. Tính lương (Payroll)

**Mục tiêu:** Tính lương gross-to-net chính xác theo luật Việt Nam.

**Chức năng:**
- Cấu hình bảng lương: lương cơ bản (gross), hệ số lương
- Tính lương gross-to-net tự động:
  - Trừ BHXH (8%), BHYT (1.5%), BHTN (1%)
  - Tính thuế TNCN theo biểu thuế lũy tiến
  - Giảm trừ gia cảnh bản thân + người phụ thuộc
- Tính lương OT theo quy định:
  - 150%: ngày thường
  - 200%: ngày nghỉ hàng tuần
  - 300%: ngày lễ, tết
- Tính lương theo ngày công thực tế (từ bảng chấm công)
- Khấu trừ: đi trễ, nghỉ không phép, tạm ứng
- Phiếu lương (payslip) cho nhân viên
- Lịch sử lương, điều chỉnh lương
- Xuất báo cáo lương, báo cáo thuế TNCN
- Khoá bảng lương theo tháng (lock payroll)

### 4.5. Đánh giá hiệu suất - KPI (Performance Evaluation)

**Mục tiêu:** Đánh giá hiệu suất nhân viên theo KPI, tổng hợp theo quý/năm.

**Chức năng:**
- Quản lý bộ KPI mẫu (KPI template)
- Gán KPI cho nhân viên/phòng ban theo chu kỳ
- Cấu hình trọng số (weight) cho từng KPI
- Đánh giá KPI:
  - **Hàng tháng:** nhân viên tự đánh giá → manager đánh giá → HR xác nhận
  - **Hàng quý:** tổng hợp từ 3 tháng
  - **Hàng năm:** tổng hợp từ 4 quý
- Xếp loại hiệu suất (xuất sắc, tốt, đạt, chưa đạt, kém)
- Lịch sử đánh giá
- Báo cáo hiệu suất cá nhân, phòng ban, toàn công ty

### 4.6. Đào tạo & Phát triển (Training & Development)

**Mục tiêu:** Quản lý các chương trình đào tạo nội bộ và bên ngoài.

**Chức năng:**
- Tạo và quản lý khoá đào tạo (tên, mô tả, thời gian, giảng viên, địa điểm)
- Đăng ký tham gia khoá đào tạo
- Theo dõi tiến độ đào tạo
- Đánh giá sau đào tạo
- Chứng chỉ, bằng cấp nhân viên đạt được
- Ngân sách đào tạo
- Báo cáo đào tạo

### 4.7. Quản lý tài sản (Asset Management)

**Mục tiêu:** Theo dõi thiết bị, tài sản cấp cho nhân viên.

**Chức năng:**
- Danh mục tài sản (laptop, điện thoại, thẻ, chìa khoá, ...)
- Cấp phát tài sản cho nhân viên
- Thu hồi tài sản (khi chuyển phòng, nghỉ việc)
- Lịch sử cấp phát, thu hồi
- Trạng thái tài sản: đang sử dụng, trong kho, hỏng, thanh lý
- Báo cáo tài sản

### 4.8. Thông báo & Email (Notification)

**Mục tiêu:** Gửi thông báo tự động qua hệ thống và email.

**Chức năng:**
- Thông báo trong hệ thống (in-app notification)
- Gửi email tự động khi:
  - Gửi/duyệt/từ chối đơn nghỉ phép
  - Duyệt OT
  - Hợp đồng sắp hết hạn
  - Nhắc đánh giá KPI
  - Nhắc chấm công
  - Thông báo lương
- Cấu hình template email
- Lịch sử thông báo

### 4.9. Báo cáo & Thống kê (Reports & Dashboard)

**Mục tiêu:** Cung cấp báo cáo tổng hợp, dashboard trực quan.

**Chức năng:**
- Dashboard tổng quan:
  - Tổng nhân viên, nhân viên mới, nghỉ việc
  - Tỷ lệ chấm công, đi trễ
  - Biểu đồ nhân sự theo phòng ban, chi nhánh
- Báo cáo nhân sự: danh sách, biến động, thâm niên
- Báo cáo chấm công: tổng hợp tháng, đi trễ/về sớm, OT
- Báo cáo lương: bảng lương tổng hợp, thuế TNCN, BHXH
- Báo cáo KPI: hiệu suất cá nhân, phòng ban
- Báo cáo nghỉ phép: số dư, sử dụng
- Xuất báo cáo: Excel, PDF

---

## 5. Hệ thống phân quyền (Authorization)

### 5.1. Mô hình phân quyền

Hệ thống sử dụng **RBAC mở rộng** (Role-Based Access Control) kết hợp nhiều chiều:

| Loại phân quyền | Mô tả |
|-----------------|--------|
| **Phân quyền theo vai trò (Role)** | Admin, HR, Manager, Employee - mỗi vai trò có tập quyền mặc định |
| **Phân quyền theo phòng ban (Department)** | Manager phòng A chỉ xem/quản lý nhân viên phòng A |
| **Phân quyền theo dự án (Project)** | PM dự án X chỉ quản lý thành viên dự án X |
| **Phân quyền bổ sung (Additional)** | Cấp thêm quyền cụ thể cho cá nhân ngoài vai trò mặc định |

### 5.2. Chi tiết quyền

- **Admin:** toàn quyền hệ thống, cấu hình, phân quyền
- **HR:** quản lý hồ sơ, hợp đồng, lương, chấm công toàn công ty (hoặc theo chi nhánh)
- **Manager:** xem/quản lý nhân viên thuộc phạm vi (phòng ban/dự án), duyệt đơn, đánh giá KPI
- **Employee:** xem thông tin cá nhân, gửi đơn, xem lương, tự đánh giá KPI

### 5.3. Phân quyền bổ sung

- Cấp thêm quyền cụ thể cho một nhân viên (ví dụ: nhân viên A được quyền duyệt đơn nghỉ phép dù không phải manager)
- Thu hồi quyền bổ sung
- Lịch sử thay đổi quyền

---

## 6. Yêu cầu phi chức năng

| Yêu cầu | Chi tiết |
|----------|----------|
| **Hiệu năng** | Đáp ứng 500-1.000 user đồng thời |
| **Bảo mật** | Mã hoá dữ liệu nhạy cảm (lương, CMND), JWT authentication |
| **Audit log** | Ghi lại mọi thao tác quan trọng (ai, làm gì, lúc nào) |
| **Backup** | Sao lưu dữ liệu định kỳ |
| **Responsive** | Giao diện web responsive (desktop + tablet) |
| **Browser** | Hỗ trợ Chrome, Edge, Firefox phiên bản mới nhất |

---

## 7. Tích hợp bên ngoài

| Hệ thống | Mục đích |
|-----------|----------|
| **ZKTeco** | Đồng bộ dữ liệu chấm công (khuôn mặt, bàn tay, vân tay) |
| **Email Server (SMTP)** | Gửi thông báo, phiếu lương qua email |
