# SânNhanh — Website Đặt Sân Thể Thao Trực Tuyến (Nhóm 9)

Ứng dụng web fullstack đặt sân thể thao theo khung giờ dành cho **bài tập lớn Nhóm 9 (4 sinh viên)**, hỗ trợ 2 vai trò **Khách hàng (`customer`)** và **Chủ sân (`owner`)**.

---

## 1. Tính năng chính

- **Xem & tìm kiếm sân thể thao:** Lọc theo môn thể thao (Bóng đá, Cầu lông, Pickleball, Tennis, Bóng rổ), khu vực/quận, mức giá tối đa, từ khóa, sắp xếp và phân trang.
- **Lịch trống theo khung giờ:** Chọn ngày chơi và xem trực quan từng khung giờ (`Còn trống`, `Trong giỏ`, `Đã đặt`, `Hết giờ`, `Đang bảo trì`).
- **Đặt sân qua giỏ, chống trùng giờ & thanh toán trước qua VietQR:** Chọn nhiều khung giờ vào giỏ đặt sân (Redux Toolkit), hệ thống giữ chỗ 15 phút (trạng thái `pending_payment`, chống trùng bằng *partial unique index*) và chuyển sang trang thanh toán `/payment/:paymentCode` hiển thị mã **VietQR** (ngân hàng `BIDV`, STK `4860801329`, chủ TK `LE DUC DUY`) điền sẵn số tiền & nội dung chuyển khoản dạng `datsan_<ten_san>_<HH:00>_<D/M/YYYY>`. Khách bấm *"Tôi đã chuyển khoản"* để Chủ sân duyệt thu tiền (hoặc *"Xác nhận ngay (Demo)"*).
- **Quản lý lịch đặt & hủy sân:** Khách hàng xem lịch sử theo trạng thái, đổi khung giờ/sửa ghi chú hoặc hủy sân trước giờ chơi để giải phóng khung giờ ngay lập tức.
- **Quản lý sân (Chủ sân):** Thêm, sửa, bật/tắt trạng thái hoạt động ↔ bảo trì, xóa sân (tự động chặn xóa khi còn đơn đặt sắp tới).
- **Đánh giá sân & Thống kê doanh thu:** Người chơi thêm/sửa/xóa đánh giá (tự cập nhật điểm trung bình của sân); Chủ sân xem KPI doanh thu, tỉ lệ hủy, biểu đồ doanh thu theo ngày/theo sân và xác nhận hoàn thành/hủy đơn.

---

## 2. Kiến trúc & Công nghệ

| Tầng | Công nghệ sử dụng |
|---|---|
| **Frontend (`client/`)** | React 19, Vite 6, React Router 7 (**10 màn hình** responsive), Tailwind CSS v4, Lucide Icons, Recharts |
| **Quản lý State** | `AuthContext` (đăng nhập, đăng ký, hồ sơ, phân quyền `ProtectedRoute`) + **Redux Toolkit** (`bookingCartSlice`, `courtFilterSlice`) |
| **Backend (`server/`)** | Node.js, Express 4 REST API, **JWT (`jsonwebtoken`)**, **mã hóa mật khẩu (`bcryptjs`)**, **phân quyền RBAC**, middleware xử lý lỗi tập trung (`AppError`, `notFound`, `errorHandler`) |
| **Cơ sở dữ liệu** | MongoDB Community Server + Mongoose (**4 collections** có quan hệ `ref`: `User`, `Court`, `Booking`, `Review`) |
| **Giao diện UI/UX** | Thiết kế responsive đa thiết bị, bảng màu Emerald & Orange, font `Plus Jakarta Sans` + `Inter`, icon `Lucide` đồng nhất |

### Mô hình 4 Collection & Quan hệ
1. **`User`**: thông tin người dùng, vai trò `customer | owner`.
2. **`Court`**: thông tin sân, giá/giờ, giờ mở–đóng, tiện ích, `ownerId → User`, `averageRating`, `reviewCount`.
3. **`Booking`**: đơn đặt theo khung giờ, `courtId → Court`, `userId → User`, `ownerId → User`, mảng `hours` kèm *partial unique index* `{ courtId, date, hours }` khi `isActive: true` để chặn đặt trùng giờ, kèm snapshot `courtName`, `customerName` bảo toàn doanh thu lịch sử.
4. **`Review`**: đánh giá 1–5 sao, `courtId → Court`, `userId → User`, unique index `{ courtId, userId }` (mỗi người 1 đánh giá/sân, có thể sửa/xóa).

### 10 Màn hình Frontend
1. `/` — Trang chủ (`HomePage`): tìm kiếm nhanh, chọn môn, sân nổi bật.
2. `/courts` — Danh sách & Bộ lọc sân (`CourtsPage`): lọc đa tiêu chí + phân trang.
3. `/courts/:id` — Chi tiết sân (`CourtDetailPage`): thông tin sân, lưới khung giờ trống, đánh giá.
4. `/cart` — Giỏ đặt sân (`BookingCartPage`, *Protected*): quản lý khung giờ trong Redux & tạo phiên giữ chỗ thanh toán.
5. `/payment/:paymentCode` — Thanh toán chuyển khoản VietQR (`PaymentPage`, *Protected*): mã QR điền sẵn số tiền & nội dung chuyển khoản, sao chép nhanh, đếm ngược 15 phút, xác nhận chuyển khoản/demo/hủy.
6. `/bookings` — Lịch sử đặt sân (`BookingHistoryPage`, *Protected*): lọc trạng thái (gồm chờ thanh toán/chờ duyệt), mở lại mã QR, đổi giờ/sửa ghi chú, hủy sân.
7. `/login` & `/register` — Đăng nhập / Đăng ký (`AuthPage`): hỗ trợ chọn vai trò & điền nhanh tài khoản mẫu.
8. `/profile` — Hồ sơ cá nhân (`ProfilePage`, *Protected*): cập nhật thông tin, đổi mật khẩu, xóa tài khoản.
9. `/owner/courts` — Quản lý sân CRUD (`OwnerCourtsPage`, *Protected: owner*).
10. `/owner/stats` — Thống kê doanh thu, duyệt thu tiền & xử lý đơn (`OwnerStatsPage`, *Protected: owner*).

---

## 3. Hướng dẫn cài đặt & chạy dự án

### Yêu cầu môi trường
- Node.js >= 20
- MongoDB Community Server đang chạy tại `mongodb://127.0.0.1:27017` (Windows Service `MongoDB` mặc định chạy tự động).

### Các bước chạy nhanh

```bash
# 1. Cài đặt thư viện cho cả backend và frontend (nếu chưa cài)
npm run install:all

# 2. Cấu hình biến môi trường backend (sao chép server/.env.example thành server/.env)
copy server\.env.example server\.env
# Nội dung mẫu:
# PORT=5000
# MONGODB_URI=mongodb+srv://<db_username>:<db_password>@mir0203.thlkhig.mongodb.net/sannhanh?retryWrites=true&w=majority (thay <db_username>:<db_password> thành admin:123)
# CLIENT_ORIGIN=http://localhost:5173
# JWT_SECRET=change_me_to_a_strong_secret
# JWT_EXPIRES_IN=7d
# PAYMENT_BANK_ID=BIDV
# PAYMENT_ACCOUNT_NO=4860801329
# PAYMENT_ACCOUNT_NAME=LE DUC DUY

# 3. Nạp dữ liệu mẫu (3 tài khoản, 8 sân, 10 đơn đặt, 8 đánh giá)
npm run seed

# 4. Khởi chạy đồng thời Backend (5000) và Frontend (5173)
npm run dev
```

Mở trình duyệt tại: **http://localhost:5173**

### Chạy kiểm thử & build
```bash
# Kiểm thử tích hợp REST API (chạy trên DB riêng sannhanh_test rồi tự dọn sạch)
npm test

# Build bản production cho frontend
npm run build
```

### Tài khoản demo có sẵn sau khi chạy `npm run seed`

| Vai trò | Email | Mật khẩu |
|---|---|---|
| **Chủ sân (`owner`)** | `owner@sannhanh.vn` | `password123` |
| **Khách hàng 1 (`customer`)** | `khach1@sannhanh.vn` | `password123` |
| **Khách hàng 2 (`customer`)** | `khach2@sannhanh.vn` | `password123` |

---

## 4. Danh sách REST API

| Nhóm | Method | Endpoint | Quyền | Chức năng |
|---|---|---|---|---|
| **Auth / User (TV1)** | `POST` | `/api/auth/register` | Public | Đăng ký tài khoản (`201` / `409`) |
| | `POST` | `/api/auth/login` | Public | Đăng nhập (`200` / `401`) |
| | `GET` | `/api/users/me` | Auth | Xem hồ sơ hiện tại |
| | `PUT` | `/api/users/me` | Auth | Cập nhật tên, SĐT, mật khẩu |
| | `DELETE` | `/api/users/me` | Auth | Xóa tài khoản (chặn chủ sân còn sân `409`) |
| **Courts (TV2 + TV4)** | `GET` | `/api/courts` | Public | Lọc, tìm kiếm, sắp xếp, phân trang |
| | `GET` | `/api/courts/:id` | Public | Xem chi tiết sân |
| | `POST` | `/api/courts` | Owner | Thêm sân mới (`201`) |
| | `PUT` | `/api/courts/:id` | Owner | Sửa thông tin sân |
| | `PATCH` | `/api/courts/:id/status` | Owner | Đổi trạng thái `active` ↔ `maintenance` |
| | `DELETE` | `/api/courts/:id` | Owner | Xóa sân (chặn nếu còn đơn tương lai `409`) |
| **Bookings (TV3 + TV4)** | `GET` | `/api/bookings/availability` | Public | Xem lưới khung giờ trống theo ngày |
| | `POST` | `/api/bookings` | Auth | Đặt 1 hoặc nhiều khung giờ (chặn trùng `409`) |
| | `GET` | `/api/bookings/my` | Auth | Lịch sử đặt sân của khách (lọc + phân trang) |
| | `GET` | `/api/bookings/owner` | Owner | Danh sách đơn đặt trên các sân của chủ sân |
| | `PUT` | `/api/bookings/:id` | Auth | Đổi khung giờ / sửa ghi chú đơn sắp tới |
| | `PATCH` | `/api/bookings/:id/cancel` | Auth / Owner | Hủy đơn & giải phóng khung giờ |
| | `PATCH` | `/api/bookings/:id/complete` | Owner | Đánh dấu hoàn thành đơn |
| **Reviews & Stats (TV4)** | `GET` | `/api/reviews/court/:courtId` | Public | Xem danh sách đánh giá sân |
| | `POST` | `/api/reviews` | Auth | Tạo đánh giá mới (`201`) |
| | `PUT` | `/api/reviews/:id` | Auth | Sửa đánh giá của mình |
| | `DELETE` | `/api/reviews/:id` | Auth | Xóa đánh giá của mình |
| | `GET` | `/api/stats/owner?days=30` | Owner | KPI doanh thu, tỉ lệ hủy, biểu đồ ngày & sân |

---

## 5. Phân công Nhóm 9 (chia dọc UI → API → CSDL)

Mỗi thành viên chịu trách nhiệm trọn vẹn một lát cắt tính năng từ giao diện đến API và CSDL, đồng thời **mỗi người đều có ít nhất 1 luồng đầy đủ Thêm – Sửa – Xóa (CRUD)**:

| Thành viên | MSSV *(nhóm điền)* | Chức năng phụ trách | Frontend | Backend, CSDL & Triển khai | Luồng CRUD hoàn chỉnh |
|---|---|---|---|---|---|
| **TV1: Lê Đức Duy (Trưởng nhóm)** | *[Điền MSSV]* | Người dùng, Đăng nhập, Bảo mật (`JWT` + `bcrypt`), Phân quyền (`RBAC`), Khung dự án & **Deploy lên Internet** | `App.jsx`, `main.jsx`, `api.js` (Bearer token & `VITE_API_URL`), `AuthContext.jsx`, `ProtectedRoute.jsx` (màn hình lỗi `403`), `AuthPage.jsx`, `ProfilePage.jsx` (đổi mật khẩu xác minh mật khẩu cũ), `Layout.jsx`, `client/vercel.json` | `User.js` (`bcryptjs` pre-save), `utils/jwt.js`, `authController.js`, `userController.js`, `authRoutes.js`, `userRoutes.js`, `authMiddleware.js` (JWT + `requireRole`), `errorHandler.js`, `app.js` (CORS + phục vụ SPA `client/dist`), `db.js` (MongoDB Atlas), `render.yaml`, `package.json` (`build:all`) | Đăng ký (C), Xem hồ sơ (R), Sửa hồ sơ & đổi mật khẩu (U), Xóa tài khoản (D) |
| **TV2: Nguyễn Việt Quang** | *[Điền MSSV]* | Quản lý sân thể thao (Chủ sân) | `OwnerCourtsPage.jsx`, `CourtFormModal.jsx`, `CourtCard.jsx`, `utils/format.js` | `Court.js`, `courtController.js` (CRUD + validate), `courtRoutes.js`, `seed.js` | Thêm sân (C), Xem danh sách sân (R), Sửa thông tin/trạng thái (U), Xóa sân (D) |
| **TV3: Trần Tiến Đạt** | *[Điền MSSV]* | Đặt sân theo khung giờ, Giỏ đặt sân (`Redux`) & Thanh toán `VietQR` | `bookingCartSlice.js` (Redux), `TimeSlotGrid.jsx`, `CourtDetailPage.jsx`, `BookingCartPage.jsx`, `PaymentPage.jsx`, thao tác sửa/hủy trong `BookingHistoryPage.jsx` | `Booking.js` (partial unique index chống trùng), `bookingController.js`, `bookingRoutes.js`, `utils/time.js`, `utils/payment.js` | Đặt sân & tạo mã QR (C), Xem lịch trống (R), Đổi giờ/ghi chú & xác nhận thanh toán (U), Hủy sân (D) |
| **TV4: Bùi Văn Dũng** | *[Điền MSSV]* | Tìm kiếm, Lịch sử, Đánh giá sân & Thống kê doanh thu | `courtFilterSlice.js` (Redux), `HomePage.jsx`, `CourtsPage.jsx`, `BookingHistoryPage.jsx`, `ReviewSection.jsx`, `OwnerStatsPage.jsx` (biểu đồ Recharts) | `Review.js`, lọc/phân trang trong `courtController.js`, `reviewController.js`, `reviewRoutes.js`, `statsController.js`, `statsRoutes.js`, `tests/api.test.js` | Viết đánh giá (C), Lọc sân / Lịch sử / Thống kê (R), Sửa đánh giá (U), Xóa đánh giá (D) |

---

## 6. Tính năng nâng cao

- [x] **Mã hóa mật khẩu bằng `bcryptjs`:** Mật khẩu tự động băm (salt rounds = 10) qua Mongoose `pre('save')` trong `server/src/models/User.js`, ẩn mặc định (`select: false`) và kiểm tra mật khẩu hiện tại khi đổi mật khẩu.
- [x] **Xác thực bằng `JWT` (`jsonwebtoken`):** `/api/auth/register` & `/api/auth/login` cấp JWT token ký bằng `JWT_SECRET`; frontend tự động gửi `Authorization: Bearer <token>` và xác minh phiên khi tải lại trang; `authMiddleware.js` từ chối token hết hạn/giả mạo/tài khoản đã xóa (`401`).
- [x] **Phân quyền RBAC (Khách / Chủ sân):** Kiểm tra vai trò và quyền sở hữu ở cả Express (`requireAuth`, `requireRole('owner')`) lẫn React (`ProtectedRoute` hiển thị màn hình lỗi `403` rõ ràng khi sai vai trò).
- [x] **Sẵn sàng deploy lên Internet (Render + MongoDB Atlas / tùy chọn tách Vercel):** Vào [render.com](https://render.com) → **New + → Blueprint** → chọn repo GitHub → nhập biến `MONGODB_URI` (MongoDB Atlas) → bấm **Apply**. Express tự phục vụ cả API `/api/*` và giao diện React build (`client/dist`) trên cùng 1 đường dẫn HTTPS.