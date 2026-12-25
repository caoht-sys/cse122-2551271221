# Bài 22: Chế độ Sáng / Tối (CSS Variables + JS)

**Thuộc:** Chương 3 – CSS3: Bố cục & Hiệu ứng nâng cao  
**Mục tiêu:** Biến CSS (`:root`), chuyển đổi giao diện bằng JavaScript, hiệu ứng `transition`.

## 1. Mô tả bài tập
Trang thông tin có nút gạt chuyển đổi mượt mà giữa chế độ **Sáng** và **Tối**.

## 2. Yêu cầu giao diện & thông số thiết kế
- Toàn bộ màu khai báo trong `:root` và ghi đè bằng class `.toi` trên `<body>`.
- Chế độ tối: nền `#0f172a`, chữ `#e2e8f0`.
- Thẻ thông tin: nền `var(--the)`, viền `var(--vien)`, bo góc `10px`.
- Nút gạt màu `#2563eb` / `#60a5fa`, có `transition` mượt khi đổi màu.

## 3. Tài nguyên hình ảnh
Không sử dụng ảnh.

## 4. Cấu trúc thư mục
```text
ex22/
├── index.html          # Trang chính của bài
├── css/
│   └── style.css       # Toàn bộ mã CSS định dạng giao diện
├── js/
│   └── script.js       # Xử lý tương tác JavaScript
└── README.md           # Tài liệu mô tả bài tập
```

## 5. Cách chạy
Mở trực tiếp tệp `ex22/index.html` bằng trình duyệt web (Chrome, Edge, Firefox,...).
