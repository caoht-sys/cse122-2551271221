# Bài 18: Trang bài viết kèm danh sách

**Thuộc:** Chương 3 – CSS3: Bố cục & Hiệu ứng nâng cao  
**Mục tiêu:** Bố cục chữ + ảnh, khối phụ, danh sách nhiều cột (`columns: 2`), chữ cái đầu.

## 1. Mô tả bài tập
Bài viết **“Bông điên điển – món ngon mùa nước nổi”** kèm khối **“Hương vị miền Nam”** liệt kê 7 món đặc sản.

## 2. Yêu cầu giao diện & thông số thiết kế
- Tiêu đề bài viết: màu cam `#E65100`, cỡ lớn.
- Chữ cái đầu đoạn văn: drop cap màu `#E65100` (`p::first-letter`).
- Ảnh hoa điên điển: bo góc, nổi bên phải.
- Khối “Hương vị miền Nam”: viền `#2E7D32`, nền `#f4fbf4`, tiêu đề in nghiêng màu `#2E7D32`, danh sách chia 2 cột (`columns: 2`).

## 3. Tài nguyên hình ảnh
`images/Diendien.jpg`, `images/icon_list_c.gif` (từ `Anh/Bai18/`).

## 4. Cấu trúc thư mục
```text
ex18/
├── index.html          # Trang chính của bài
├── css/
│   └── style.css       # Toàn bộ mã CSS định dạng giao diện
├── images/             # Thư mục chứa hình ảnh sử dụng trong bài
└── README.md           # Tài liệu mô tả bài tập
```

## 5. Cách chạy
Mở trực tiếp tệp `ex18/index.html` bằng trình duyệt web (Chrome, Edge, Firefox,...).
