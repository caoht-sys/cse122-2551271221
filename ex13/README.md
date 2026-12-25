# Bài 13: Đồng hồ số điện tử thời gian thực (`setInterval`)

## 1. Giới thiệu
Trang web hiển thị đồng hồ điện tử LED 7 thanh thời gian thực theo định dạng `hh:mm:ss` bằng các tệp ảnh GIF (`00.gif` đến `09.gif` và dấu hai chấm nhấp nháy `haicham.gif`), kèm theo hộp lời chào thay đổi theo giờ hiện hành của hệ thống.

## 2. Cấu trúc thư mục
```text
ex13/
├── index.html          # Trang HTML chính
├── css/
│   └── style.css       # Toàn bộ định dạng giao diện
├── js/
│   └── script.js       # Logic tách chữ số, cập nhật giờ và lời chào
├── images/
│   ├── 00.gif ... 09.gif
│   └── haicham.gif     # Ảnh dấu hai chấm nhấp nháy
└── README.md           # Tài liệu hướng dẫn
```

## 3. Tính năng & Kỹ thuật áp dụng
- **Tách chữ số**: Sử dụng `Math.floor(n / 10)` để lấy chữ số hàng chục và `n % 10` để lấy chữ số hàng đơn vị, ánh xạ tương ứng sang `images/00.gif` – `images/09.gif`.
- **Cập nhật thời gian thực**: Gọi `capNhat()` ngay khi tải trang và lặp lại mỗi giây bằng `setInterval(capNhat, 1000)`.
- **Lời chào theo giờ hệ thống**:
  - `00:00 – 11:59`: *Chào buổi sáng!*
  - `12:00 – 17:59`: *Chào buổi chiều!*
  - `18:00 – 23:59`: *Chào buổi tối!*
- **Giao diện**:
  - Khung đồng hồ nền đen (`#000000`), bo góc `8px`, hiển thị bằng Flexbox.
  - Ảnh chữ số và dấu hai chấm cao `52px`.
  - Hộp lời chào nền trắng (`#FFFFFF`), chữ đỏ (`#c62828`), in nghiêng, cỡ chữ `22px`.

## 4. Hướng dẫn chạy
1. Giải nén thư mục bài làm.
2. Mở tệp `ex13/index.html` trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox,...).
3. Đồng hồ sẽ tự động chạy ngay khi mở trang mà không cần nhấn nút.
