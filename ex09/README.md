# Bài 9: Trang hồ sơ cá nhân (CV)

**Thuộc:** Chương 1 – HTML5 Cơ bản  
**Mục tiêu:** Bố cục 2 cột, danh sách, liên kết, thẻ ngữ nghĩa.

## 1. Mô tả bài tập
Trang hồ sơ cá nhân (CV) gồm cột trái (ảnh đại diện tròn, họ tên, chức danh, liên hệ) và cột phải (Giới thiệu, Kỹ năng, Học vấn, Liên kết).

## 2. Yêu cầu giao diện & thông số thiết kế
- Thẻ hồ sơ: nền `#FFFFFF`, bóng đổ, bố cục 2 cột (`280px` + `1fr`).
- Cột trái: nền gradient `#1565C0` → `#0d3f7a`, chữ trắng, căn giữa.
- Ảnh đại diện: vẽ bằng CSS, hình tròn (`border-radius: 50%`), nền `#FFFFFF`, chữ `#1565C0`.
- Tiêu đề mục cột phải: màu `#1565C0`, có gạch chân.
- Kỹ năng: hiển thị dạng chip bo tròn, nền `#e3f0ff`, chữ `#0d3f7a`.

## 3. Tài nguyên hình ảnh
Không sử dụng ảnh (ảnh đại diện vẽ bằng CSS).

## 4. Cấu trúc thư mục
```text
ex09/
├── index.html          # Trang chính của bài
├── css/
│   └── style.css       # Toàn bộ mã CSS định dạng giao diện
└── README.md           # Tài liệu mô tả bài tập
```

## 5. Cách chạy
Mở trực tiếp tệp `ex09/index.html` bằng trình duyệt web (Chrome, Edge, Firefox,...).
