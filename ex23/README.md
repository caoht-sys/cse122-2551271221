# Bài 23: Thư viện ảnh hiệu ứng Hover

**Thuộc:** Chương 3 – CSS3: Bố cục & Hiệu ứng nâng cao  
**Mục tiêu:** CSS Grid, hiệu ứng `:hover`, `transform: scale()`, lớp phủ gradient.

## 1. Mô tả bài tập
Lưới 6 ảnh danh thắng; khi rê chuột lên ảnh, ảnh phóng to mượt mà và hiện lớp phủ chú thích tên địa danh.

## 2. Yêu cầu giao diện & thông số thiết kế
- Lưới ảnh: CSS Grid 3 cột, `gap: 16px`.
- Ô ảnh: `overflow: hidden`, bo góc, bóng đổ.
- Hiệu ứng hover: `transform: scale(1.12)`, `transition: 0.4s`.
- Lớp phủ tên: gradient từ trong suốt đến `#000000`, căn đáy ảnh.

## 3. Tài nguyên hình ảnh
`images/` gồm 6 ảnh danh thắng (từ `Anh/Bai23/`).

## 4. Cấu trúc thư mục
```text
ex23/
├── index.html          # Trang chính của bài
├── css/
│   └── style.css       # Toàn bộ mã CSS định dạng giao diện
├── images/             # Thư mục chứa hình ảnh sử dụng trong bài
└── README.md           # Tài liệu mô tả bài tập
```

## 5. Cách chạy
Mở trực tiếp tệp `ex23/index.html` bằng trình duyệt web (Chrome, Edge, Firefox,...).
