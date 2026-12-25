# Bài 20: Hiệu ứng ảnh với CSS Filter

**Thuộc:** Chương 3 – CSS3: Bố cục & Hiệu ứng nâng cao  
**Mục tiêu:** Thuộc tính `filter`, `transform`, xử lý sự kiện nút bấm bằng JavaScript.

## 1. Mô tả bài tập
Hiển thị ảnh hoa hồng kèm dòng chữ **“Special For You”** và thanh 13 nút áp hiệu ứng: `Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`.

## 2. Yêu cầu giao diện & thông số thiết kế
- Khung ảnh nền tối `#1c2226`, bo góc `12px`, đặt giữa trang.
- Dòng chữ “Special For You”: gradient vàng gold, in nghiêng.
- Thanh nút: nền `#232b30`, nút đang chọn nổi bật `#0d6efd`.
- Hiệu ứng dùng CSS3 `filter`/`transform` (và SVG filter cho `Wave`).

## 3. Tài nguyên hình ảnh
`images/hoahong.gif` (từ `Anh/Bai20/hoahong.gif`).

## 4. Cấu trúc thư mục
```text
ex20/
├── index.html          # Trang chính của bài
├── css/
│   └── style.css       # Toàn bộ mã CSS định dạng giao diện
├── js/
│   └── script.js       # Xử lý tương tác JavaScript
├── images/             # Thư mục chứa hình ảnh sử dụng trong bài
└── README.md           # Tài liệu mô tả bài tập
```

## 5. Cách chạy
Mở trực tiếp tệp `ex20/index.html` bằng trình duyệt web (Chrome, Edge, Firefox,...).
