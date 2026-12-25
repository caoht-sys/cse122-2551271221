# Bài 21: Bố cục trang 4 vùng

**Thuộc:** Chương 3 – CSS3: Bố cục & Hiệu ứng nâng cao  
**Mục tiêu:** Chia bố cục trang bằng CSS Grid/Flexbox; quản lý vùng nội dung responsive.

## 1. Mô tả bài tập
Trang web **“Hệ thống bài tập Lập trình Web”** gồm 4 vùng: Banner trên cùng, Menu dọc bên trái, Nội dung chính ở giữa (có hộp vàng menu con), Cột quảng cáo bên phải (2 banner).

## 2. Yêu cầu giao diện & thông số thiết kế
- Banner: nền `#C62828` kèm ảnh nền, chữ trắng.
- Menu dọc bên trái (`200px`): gradient `#C62828` → `#8E0000`.
- Hộp menu con: nền `#FFE082`, bo góc.
- Nội dung chính: nền `#FFFFFF`, viền `#e0e0e0`.
- Cột quảng cáo bên phải (`160px`): 2 ảnh xếp dọc.
- Responsive: gộp về 1 cột trên màn hình hẹp.

## 3. Tài nguyên hình ảnh
`images/` gồm `LogoTT.gif`, `Nen_banner.jpg`, `Qcao01.gif`, `Qcao02.gif` (từ `Anh/Bai21/`).

## 4. Cấu trúc thư mục
```text
ex21/
├── index.html          # Trang chính của bài
├── css/
│   └── style.css       # Toàn bộ mã CSS định dạng giao diện
├── images/             # Thư mục chứa hình ảnh sử dụng trong bài
└── README.md           # Tài liệu mô tả bài tập
```

## 5. Cách chạy
Mở trực tiếp tệp `ex21/index.html` bằng trình duyệt web (Chrome, Edge, Firefox,...).
