# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Cấu trúc thư mục
```text
ex17/
├── index.html          # Trang chính chứa biểu mẫu Đăng ký tài khoản
├── css/
│   └── style.css       # Định dạng giao diện, màu sắc, trạng thái lỗi/hợp lệ
├── js/
│   └── script.js       # Logic kiểm tra dữ liệu phía trình duyệt (Client-side Validation)
├── images/
│   └── preview.png     # Ảnh giao diện mục tiêu (nếu có)
└── README.md           # Hướng dẫn sử dụng
```

## Chức năng chính
1. **Họ và tên**: Không được để trống, tối thiểu 2 ký tự.
2. **Email**: Đúng định dạng email chuẩn (có `@` và tên miền phía sau, ví dụ `an.nv@tlu.edu.vn`).
3. **Mật khẩu**: Phải có ít nhất 6 ký tự.
4. **Xác nhận mật khẩu**: Không được để trống và phải khớp chính xác với ô Mật khẩu.

## Phản hồi trực quan
- **Không hợp lệ**: Ô nhập có viền đỏ (`#dc2626`), nền hồng nhạt (`#fef2f2`), hiển thị thông báo đỏ `✗ [Lý do lỗi]` bên dưới.
- **Hợp lệ**: Ô nhập có viền xanh lá (`#16a34a`), nền trắng, hiển thị thông báo xanh `✓ Hợp lệ` bên dưới.
- Kiểm tra ngay khi người dùng gõ sửa (`input` event) và khi bấm nút **Đăng ký** (`submit` event).

## Cách chạy
Mở trực tiếp tệp `ex17/index.html` bằng trình duyệt web (Chrome, Edge, Firefox,...).
