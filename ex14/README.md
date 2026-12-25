# Bài 14: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

Trang web giới thiệu 6 kỳ quan thiên nhiên nổi tiếng của Việt Nam, được xây dựng theo bố cục lưới 3 cột × 2 hàng bằng HTML5, CSS Grid và JavaScript (kết xuất dữ liệu động từ mảng đối tượng).

## Cấu trúc thư mục

```text
ex14/
├── index.html          # Trang chính của bài
├── css/
│   └── style.css       # Định dạng giao diện
├── js/
│   └── script.js       # Mảng dữ liệu & hàm hiển thị 6 thẻ kỳ quan
├── images/             # Thư mục chứa 6 ảnh tài nguyên
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
└── README.md           # Tài liệu hướng dẫn
```

## Hướng dẫn sử dụng

1. Chép đủ 6 tệp ảnh vào thư mục `images/` đúng theo tên liệt kê ở trên.
2. Mở tệp `index.html` bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox...) để xem giao diện.

## Thông số thiết kế chính

- **Dải tiêu đề (`<header>`):** nền `#2E7D32`, chữ `#FFEB3B`, căn giữa.
- **Đoạn dẫn nhập (`.dan-nhap`):** chữ `#1b5e20`, in nghiêng, có viền dưới `#e0e6df`.
- **Lưới hiển thị (`.luoi-ky-quan`):** CSS Grid 3 cột (`repeat(3, 1fr)`), khoảng cách `18px`.
- **Thẻ kỳ quan (`.the`):** viền `1px solid #e0e6df`, bo góc `8px`, ảnh cao `150px` (`object-fit: cover`) kèm viền đáy `3px solid #2E7D32`.
