# Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

Bài tập thuộc môn **Phát triển ứng dụng web cơ bản (CSE122)** – Chương 2: Lập trình tương tác với JavaScript.

## 1. Giới thiệu
Ứng dụng mô phỏng một tờ lịch bloc truyền thống kết hợp biểu mẫu tra cứu ngày, tháng, năm. Khi người dùng nhập thông tin và nhấn **In lịch**, giao diện sẽ cập nhật ngay lập tức mà không tải lại trang.

## 2. Chức năng chính
- **Hiển thị tờ lịch bloc**: Gồm 4 thông tin căn giữa:
  - Năm (`#C62828`, 14px)
  - Tháng (`#1565C0`, 18px)
  - Ngày (`#C62828`, 52px, in đậm)
  - Thứ trong tuần (`#1565C0`, 18px) – tự động tính bằng `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`
- **Lời chào theo thời gian thực**: Lấy giờ hiện tại từ hệ thống (`new Date().getHours()`) để hiển thị:
  - Trước 12h: *Chào buổi sáng!*
  - Từ 12h đến 17h: *Chào buổi chiều!*
  - Từ 18h trở đi: *Chào buổi tối!*
- **Kiểm tra dữ liệu hợp lệ**: Cảnh báo nếu người dùng nhập ngày/tháng/năm không tồn tại (ví dụ: 30/02).

## 3. Cấu trúc thư mục
```text
cse122-2551271221/
└── ex12/
    ├── index.html
    ├── README.md
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── images/
        └── Nen.gif
```

## 4. Công nghệ sử dụng
- **HTML5**: Cấu trúc ngữ nghĩa và biểu mẫu nhập liệu (`<form>`, `<input type="number">`).
- **CSS3**: Bố cục Flexbox, đổ bóng, bo góc và ảnh nền lặp (`Nen.gif`).
- **JavaScript (ES6)**: Xử lý đối tượng `Date`, `Intl.DateTimeFormat` và sự kiện `submit` với `event.preventDefault()`.

## 5. Cách chạy
1. Tải hoặc clone repository về máy:
   ```bash
   git clone https://github.com/caoht-sys/cse122-2551271221.git
   ```
2. Mở tệp `ex12/index.html` trực tiếp bằng trình duyệt web.

## 6. Thông tin sinh viên
- **Họ tên**: Cao Thị Hà Thương
- **Mã sinh viên**: 2551271221
