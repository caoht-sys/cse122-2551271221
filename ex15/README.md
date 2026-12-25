# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

Mô phỏng ứng dụng máy tính bỏ túi hoạt động thực tế bằng HTML5, CSS Grid và JavaScript thuần.

## Cấu trúc thư mục

```text
ex15/
├── index.html          # Trang chính của ứng dụng
├── css/
│   └── style.css       # Toàn bộ định dạng giao diện
├── js/
│   └── script.js       # Xử lý sự kiện và tính toán biểu thức an toàn
├── images/             # Thư mục ảnh (để trống nếu không dùng ảnh ngoài)
└── README.md           # Tài liệu hướng dẫn
```

## Tính năng chính

- **Màn hình hiển thị 2 dòng (`.man-hinh`)**:
  - Dòng trên (`.phep-tinh`): hiển thị biểu thức đang nhập (ví dụ `12 + 8 × 3`).
  - Dòng dưới (`.ket-qua`): hiển thị kết quả cỡ lớn `34px`.
  - Phông chữ monospace, căn phải, nền xanh rêu tối (`#022c22`), chữ xanh lá sáng (`#4ade80`).
- **Bàn phím lưới 4 cột × 5 hàng (`.luoi-phim`)**:
  - Các nút số `0-9` và dấu `.` (nền `#25313f`), trong đó nút `0` chiếm 2 cột (`grid-column: span 2`).
  - Các nút phép tính `+`, `−`, `×`, `÷`, `%`, `( )` (nền `#0d6efd`).
  - Nút `C` xóa sạch màn hình (nền `#dc2626`) và nút `=` tính kết quả (nền `#16a34a`).
- **Tương tác**:
  - Hỗ trợ nhấn chuột trên bàn phím ảo và nhập trực tiếp từ bàn phím máy tính (`0-9`, `.`, `+`, `-`, `*`, `/`, `%`, `(`, `)`, `Enter`/`=`, `Esc`/`c`, `Backspace`).
  - Tính toán biểu thức toán học an toàn, kiểm tra ký tự hợp lệ và bắt lỗi chia cho 0 / sai cú pháp.

## Cách chạy

Mở trực tiếp tệp `index.html` bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox, Safari).
