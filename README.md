# ☕ TH Coffee - Coffee Shop Management System

## 📌 Giới thiệu

**TH Coffee - Coffee Shop Management System** là hệ thống quản lý quán cà phê được xây dựng dưới dạng ứng dụng web nhằm hỗ trợ các nghiệp vụ cơ bản trong quá trình vận hành quán.

Hệ thống hỗ trợ quản lý nhân viên, danh mục thức uống, thức uống, nguyên liệu, nhập - xuất kho, đơn hàng, hóa đơn và theo dõi một số số liệu kinh doanh thông qua Dashboard.

Ứng dụng được xây dựng theo mô hình frontend - backend tách biệt. Angular đảm nhiệm giao diện và tương tác với người dùng; ASP.NET Core Web API xử lý nghiệp vụ; Entity Framework Core hỗ trợ truy xuất dữ liệu; SQL Server được sử dụng để lưu trữ dữ liệu.

---

## 🎯 Mục tiêu

Dự án được xây dựng nhằm:

- Quản lý tập trung dữ liệu phục vụ hoạt động của quán cà phê.
- Hỗ trợ quản lý nhân viên, thức uống và nguyên liệu.
- Theo dõi quá trình nhập - xuất nguyên liệu và số lượng tồn kho.
- Hỗ trợ tạo đơn hàng, thanh toán và lập hóa đơn.
- Phân quyền chức năng giữa Quản lý và Nhân viên bán hàng.
- Tổng hợp một số thông tin kinh doanh thông qua Dashboard.

---

## ✨ Chức năng chính

### 🔐 Đăng nhập và phân quyền

- Đăng nhập vào hệ thống.
- Xác thực người dùng bằng JSON Web Token (JWT).
- Kiểm soát quyền truy cập theo vai trò.
- Hỗ trợ hai vai trò:
  - Quản lý (`QuanLy`)
  - Nhân viên bán hàng (`BanHang`)

### 👥 Quản lý nhân viên

- Xem danh sách nhân viên.
- Thêm nhân viên mới.
- Cập nhật thông tin nhân viên.
- Theo dõi trạng thái làm việc.
- Tự động tạo mã nhân viên theo dạng `H001`, `H002`, ...
- Cung cấp danh sách nhân viên đang làm việc phục vụ nghiệp vụ tạo đơn hàng.

### ☕ Quản lý danh mục và thức uống

- Quản lý danh mục thức uống.
- Thêm và cập nhật thông tin thức uống.
- Quản lý giá bán theo Size M và Size L.
- Quản lý hình ảnh thức uống.
- Theo dõi trạng thái đang bán/ngừng bán.
- Tìm kiếm và lọc thức uống theo danh mục.

### 📦 Quản lý nguyên liệu

- Quản lý thông tin nguyên liệu.
- Theo dõi đơn vị tính và số lượng tồn.
- Theo dõi trạng thái nguyên liệu.
- Cảnh báo nguyên liệu sắp hết hoặc đã hết.

### 📥 Quản lý phiếu nhập

- Lập phiếu nhập nguyên liệu.
- Thêm nhiều nguyên liệu vào cùng một phiếu.
- Ghi nhận số lượng và đơn giá.
- Tính thành tiền của từng chi tiết.
- Tính tổng tiền phiếu nhập.
- Tự động tăng số lượng tồn sau khi nhập kho.
- Xem thông tin chi tiết phiếu nhập.

### 📤 Quản lý phiếu xuất

- Lập phiếu xuất nguyên liệu.
- Ghi nhận lý do xuất.
- Thêm nhiều nguyên liệu vào một phiếu xuất.
- Kiểm tra số lượng tồn trước khi xuất.
- Không cho phép xuất vượt quá số lượng tồn.
- Tự động giảm tồn kho sau khi xuất thành công.
- Xem thông tin chi tiết phiếu xuất.

### 🛒 Quản lý đơn hàng

- Chọn nhân viên đang làm việc phụ trách đơn hàng.
- Hiển thị danh sách thức uống đang bán.
- Lọc thức uống theo danh mục.
- Tìm kiếm thức uống.
- Chọn Size M hoặc Size L.
- Thêm thức uống vào đơn hàng.
- Tăng, giảm số lượng.
- Tính thành tiền và tổng tiền.
- Tạo đơn hàng với trạng thái ban đầu `Mới tạo`.
- Tra cứu và lọc danh sách đơn hàng.

### 🧾 Thanh toán và hóa đơn

- Thanh toán đơn hàng đã được tạo.
- Lựa chọn phương thức thanh toán.
- Tạo hóa đơn tương ứng sau khi thanh toán.
- Chuyển trạng thái đơn hàng từ `Mới tạo` sang `Đã thanh toán`.
- Ngăn thanh toán lại đơn hàng đã hoàn tất.
- Tra cứu danh sách hóa đơn.
- Xem thông tin hóa đơn.
- Hỗ trợ in hóa đơn.

### 📊 Dashboard

- Tổng hợp một số chỉ số hoạt động của quán.
- Theo dõi doanh thu.
- Theo dõi số lượng đơn hàng.
- Thống kê doanh thu trong 7 ngày.
- Thống kê số lượng đơn hàng trong 7 ngày.
- Hiển thị các hóa đơn gần đây.

---

## 🛠️ Công nghệ sử dụng

### Frontend

- Angular
- TypeScript
- HTML
- CSS
- Angular HttpClient
- Angular Router
- Route Guard
- HTTP Interceptor

### Backend

- ASP.NET Core Web API
- C#
- Entity Framework Core
- RESTful API
- JSON Web Token (JWT)

### Cơ sở dữ liệu

- Microsoft SQL Server

### Công cụ hỗ trợ

- Swagger / OpenAPI
- Visual Studio
- Visual Studio Code
- SQL Server Management Studio
- Git
- GitHub

---

## 🏗️ Kiến trúc hệ thống

Hệ thống được xây dựng theo mô hình frontend - backend tách biệt:

```text
Người dùng
    ↓
Angular
    ↓
ASP.NET Core Web API
    ↓
Entity Framework Core
    ↓
SQL Server
```

Trong đó:

- **Angular** xây dựng giao diện, tiếp nhận thao tác và gửi HTTP request đến backend.
- **ASP.NET Core Web API** tiếp nhận request, kiểm tra dữ liệu và xử lý nghiệp vụ.
- **Entity Framework Core** hỗ trợ truy vấn và cập nhật dữ liệu.
- **SQL Server** lưu trữ dữ liệu của hệ thống.
- **JWT** hỗ trợ xác thực và kiểm soát quyền truy cập.
- **Swagger/OpenAPI** hỗ trợ kiểm thử các API trong quá trình phát triển.

---

## 🗄️ Cơ sở dữ liệu

Cơ sở dữ liệu của hệ thống gồm 11 bảng nghiệp vụ chính:

- `NhanViens`
- `DanhMucThucUongs`
- `ThucUongs`
- `NguyenLieus`
- `PhieuNhaps`
- `ChiTietPhieuNhaps`
- `PhieuXuats`
- `ChiTietPhieuXuats`
- `DonHangs`
- `ChiTietDonHangs`
- `HoaDons`

Các bảng được liên kết thông qua khóa chính và khóa ngoại để thể hiện mối quan hệ giữa các nghiệp vụ trong hệ thống.

Một số quan hệ chính:

```text
DanhMucThucUong  ───< ThucUong

NhanVien ───< PhieuNhap
NhanVien ───< PhieuXuat
NhanVien ───< DonHang

PhieuNhap ───< ChiTietPhieuNhap >─── NguyenLieu

PhieuXuat ───< ChiTietPhieuXuat >─── NguyenLieu

DonHang ───< ChiTietDonHang >─── ThucUong

DonHang ─── HoaDon
```

---

## 🔐 Phân quyền

Hệ thống hỗ trợ hai nhóm người dùng chính:

| Chức năng | Quản lý | Nhân viên bán hàng |
|---|:---:|:---:|
| Dashboard | ✅ | ❌ |
| Quản lý nhân viên | ✅ | ❌ |
| Xem danh mục thức uống | ✅ | ✅ |
| Quản lý danh mục thức uống | ✅ | ❌ |
| Xem thức uống | ✅ | ✅ |
| Quản lý thức uống | ✅ | ❌ |
| Quản lý nguyên liệu | ✅ | ❌ |
| Phiếu nhập | ✅ | ❌ |
| Phiếu xuất | ✅ | ❌ |
| Tạo đơn hàng | ✅ | ✅ |
| Hóa đơn | ✅ | ✅ |

Nhân viên bán hàng được phép truy cập danh sách nhân viên đang làm việc để lựa chọn nhân viên phụ trách khi tạo đơn hàng nhưng không có quyền quản trị thông tin nhân viên.

---

## 🔄 Quy trình bán hàng

Quy trình bán hàng chính của hệ thống:

```text
Đăng nhập
    ↓
Chọn nhân viên phụ trách
    ↓
Chọn thức uống
    ↓
Chọn kích thước M/L
    ↓
Chọn số lượng
    ↓
Tạo đơn hàng
    ↓
Đơn hàng: "Mới tạo"
    ↓
Thanh toán
    ↓
Tạo hóa đơn
    ↓
Đơn hàng: "Đã thanh toán"
```

Giá thức uống được backend lấy từ dữ liệu hiện có để xác định đơn giá và tính lại tổng tiền trước khi lưu đơn hàng.

Sau khi thanh toán thành công, hóa đơn tương ứng được tạo và trạng thái đơn hàng được chuyển thành `Đã thanh toán`.

---

# 🚀 Hướng dẫn cài đặt và chạy dự án

## 1. Yêu cầu môi trường

Trước khi chạy dự án, máy cần cài đặt:

- .NET SDK
- Node.js và npm
- Angular CLI
- SQL Server
- SQL Server Management Studio
- Visual Studio hoặc Visual Studio Code
- Git

Kiểm tra các công cụ bằng:

```bash
dotnet --version
node --version
npm --version
ng version
git --version
```

---

## 2. Clone source code

Clone repository:

```bash
git clone <URL_REPOSITORY>
```

Sau đó di chuyển vào thư mục project:

```bash
cd Coffee-Shop-Management-System
```

---

## 3. Cấu hình cơ sở dữ liệu

Mở project backend và kiểm tra chuỗi kết nối trong:

```text
appsettings.json
```

Ví dụ:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=YOUR_SERVER;Database=CoffeeShopDB;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
```

Thay:

```text
YOUR_SERVER
```

bằng tên SQL Server trên máy đang chạy dự án.

> Không nên đưa mật khẩu SQL Server hoặc các khóa bí mật thật lên repository public.

---

## 4. Tạo/cập nhật cơ sở dữ liệu

Nếu sử dụng Visual Studio, mở:

```text
Tools
→ NuGet Package Manager
→ Package Manager Console
```

Chạy:

```powershell
Update-Database
```

Hoặc sử dụng .NET CLI nếu project đã cấu hình EF Core CLI:

```bash
dotnet ef database update
```

Entity Framework Core sẽ áp dụng các migration hiện có để tạo hoặc cập nhật cơ sở dữ liệu.

---

## 5. Chạy Backend

Mở project ASP.NET Core Web API và chạy ứng dụng.

Backend hiện được cấu hình tại:

```text
https://localhost:7295
```

Swagger có thể truy cập tại:

```text
https://localhost:7295/swagger
```

Khi Swagger hiển thị danh sách API, backend đã chạy thành công.

---

## 6. Cấu hình Frontend

Trong Angular, kiểm tra file:

```text
src/environments/environment.ts
```

Địa chỉ API cần trỏ về backend:

```ts
export const environment = {
  apiUrl: 'https://localhost:7295/api'
};
```

Nếu backend chạy ở port khác, cần thay đổi `apiUrl` cho phù hợp.

---

## 7. Cài đặt Frontend

Mở Terminal tại thư mục Angular:

```bash
cd Coffee-Shop-Management-System-Web
```

Cài đặt các package:

```bash
npm install
```

---

## 8. Chạy Frontend

Chạy Angular:

```bash
ng serve
```

Sau khi build thành công, truy cập:

```text
http://localhost:4200
```

> Cần giữ cả Backend và Frontend chạy đồng thời để sử dụng đầy đủ chức năng của hệ thống.

---

## 9. Thứ tự chạy đề xuất

```text
1. Khởi động SQL Server
        ↓
2. Chạy ASP.NET Core Web API
        ↓
3. Kiểm tra Swagger
        ↓
4. Chạy Angular bằng ng serve
        ↓
5. Truy cập http://localhost:4200
        ↓
6. Đăng nhập và sử dụng hệ thống
```

---

## 🔑 Tài khoản thử nghiệm

### Quản lý

```text
Tên đăng nhập: quanly
Mật khẩu: 123456
```

### Nhân viên bán hàng

```text
Tên đăng nhập: banhang
Mật khẩu: 123456
```

> Các tài khoản trên được sử dụng phục vụ mục đích thử nghiệm trong phạm vi đồ án.

---

## 📁 Cấu trúc dự án

Cấu trúc tổng quát:

```text
Coffee-Shop-Management-System
│
├── Backend
│   ├── Controllers
│   ├── Data
│   ├── DTOs
│   ├── Models
│   ├── Migrations
│   ├── Program.cs
│   └── appsettings.json
│
└── Frontend
    └── src
        ├── environments
        │
        └── app
            ├── core
            │   ├── guards
            │   ├── interceptors
            │   ├── models
            │   └── services
            │
            └── pages
                ├── login
                ├── dashboard
                ├── nhan-vien
                ├── danh-muc-thuc-uong
                ├── thuc-uong
                ├── nguyen-lieu
                ├── phieu-nhap
                ├── phieu-xuat
                ├── don-hang
                └── hoa-don
```

---

## 📈 Hướng phát triển

Hệ thống có thể tiếp tục được mở rộng theo các hướng:

- Xây dựng công thức định lượng nguyên liệu cho từng thức uống.
- Tự động trừ nguyên liệu theo số lượng thức uống đã bán.
- Quản lý khách hàng và chương trình khách hàng thân thiết.
- Tích hợp thanh toán trực tuyến hoặc thanh toán bằng mã QR.
- Mở rộng các tiêu chí thống kê và báo cáo.
- Xuất báo cáo dưới định dạng Excel hoặc PDF.
- Cải thiện trải nghiệm sử dụng trên thiết bị di động.
- Triển khai ứng dụng trên môi trường máy chủ thực tế.
- Bổ sung các cơ chế sao lưu và bảo vệ dữ liệu.

---

## 👩‍💻 Tác giả

**Bùi Thị Thu Hương**

**Đề tài:** Xây dựng hệ thống quản lý quán cà phê sử dụng Angular và ASP.NET Core Web API.

---

## 📄 Mục đích sử dụng

Dự án được xây dựng phục vụ mục đích học tập và thực hiện đồ án chuyên ngành Hệ thống thông tin quản lý.
