# Bài 11: Thư viện ảnh (figure / figcaption)

**Thuộc:** Chương 1 – HTML5 Cơ bản  
**Mục tiêu:** Thẻ ngữ nghĩa cho ảnh (`<figure>`, `<figcaption>`), lưới ảnh, chú thích ảnh.

## 1. Mô tả bài tập
Thư viện 6 ảnh danh thắng Việt Nam (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha).

## 2. Yêu cầu giao diện & thông số thiết kế
- Giao diện tối: nền `#0f172a`, chữ `#e2e8f0`.
- Lưới ảnh: CSS Grid 3 cột, `gap: 18px`.
- Mỗi ảnh nằm trong `<figure>` nền `#1e293b`, ảnh cùng chiều cao (`object-fit: cover`).
- Chú thích trong `<figcaption>`: chữ `#cbd5e1`, cỡ `13px`.

## 3. Tài nguyên hình ảnh
`images/` gồm 6 ảnh danh thắng (từ `Anh/Bai11/`).

## 4. Cấu trúc thư mục
```text
ex11/
├── index.html          # Trang chính của bài
├── css/
│   └── style.css       # Toàn bộ mã CSS định dạng giao diện
├── images/             # Thư mục chứa hình ảnh sử dụng trong bài
└── README.md           # Tài liệu mô tả bài tập
```

## 5. Cách chạy
Mở trực tiếp tệp `ex11/index.html` bằng trình duyệt web (Chrome, Edge, Firefox,...).
