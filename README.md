# FashionHub - Ứng Dụng Quản Lý Cửa Hàng Thời Trang Trực Tuyến

Dự án thiết kế và lập trình Front-End xây dựng giao diện cửa hàng thời trang tích hợp giỏ hàng và trang quản trị (Admin Dashboard). Dự án đáp ứng các tiêu chí đánh giá của học phần Thiết kế Lập trình Front-End.

**Kho lưu trữ (Repository):** `FIT-DNU-FE-NHOM-9`  
**Đơn vị:** Nhóm 9 - Đại học Đại Nam (DNU)

---

## Chức Năng Chính

Dự án được chia thành 2 phân hệ rõ ràng:

### Trang Khách Hàng (Public - `index.html`)
- **Giao diện Minimalist:** Thiết kế hiện đại, tối giản, hiển thị dạng lưới (Grid) tương thích trên mọi thiết bị (Responsive).
- **Trưng bày sản phẩm:** Tự động gọi API để tải và hiển thị danh sách sản phẩm.
- **Bộ lọc thông minh:** Lọc sản phẩm theo danh mục (Áo thun, Quần Jean...) bằng logic JavaScript thuần (`for` loop, không sử dụng `while`).
- **Giỏ hàng (Cart):** Thêm sản phẩm, thay đổi số lượng, tính tổng tiền tự động và lưu trữ tạm thời.
- **Thanh toán:** Đóng gói giỏ hàng và gửi dữ liệu lên MockAPI (tài nguyên `orders`).

### Trang Quản Trị (Admin - `admin.html`)
- **Quản lý danh sách:** Hiển thị toàn bộ sản phẩm đang có trong cơ sở dữ liệu dưới dạng bảng.
- **Thao tác CRUD:** Thêm mới (POST), Đọc (GET), Sửa (PUT), và Xóa (DELETE) sản phẩm trực tiếp từ giao diện.
- **Form Validation:** Kiểm tra tính hợp lệ của dữ liệu đầu vào (tên không rỗng, giá tiền > 0) trước khi gửi lên máy chủ.

---

## Công Nghệ Sử Dụng

- **HTML5 & CSS3:** Xây dựng cấu trúc và tùy chỉnh giao diện.
- **Bootstrap 5:** Sử dụng Grid system, Card, Modal, Button, và các Utility classes để dựng layout nhanh chóng.
- **JavaScript (Vanilla):** Xử lý logic chính (fetch API, thao tác DOM, quản lý mảng dữ liệu). Sử dụng triệt để cấu trúc điều khiển `for` và `if/return`.
- **jQuery:** Hỗ trợ chọn phần tử và xử lý một số sự kiện.
- **MockAPI.io:** Xây dựng RESTful API giả lập với 2 tài nguyên chính: `products` và `orders`.
- **Vercel:** Triển khai (Deploy) dự án lên môi trường live.

---

## Cấu Trúc Thư Mục

```text
FIT-DNU-FE-NHOM-9/
│
├── index.html          # Trang chủ dành cho khách hàng
├── admin.html          # Trang quản trị dành cho chủ shop
│
├── css/
│   └── style.css       # Các mã CSS tùy chỉnh (hiệu ứng hover, font chữ)
│
└── js/
    ├── api.js          # Chứa các đường dẫn URL kết nối với MockAPI
    ├── utils.js        # Các hàm tiện ích (VD: format tiền tệ)
    ├── main.js         # Logic xử lý cho trang khách hàng (Hiển thị, Lọc, Giỏ hàng)
    └── admin.js        # Logic xử lý cho trang quản trị (CRUD sản phẩm)