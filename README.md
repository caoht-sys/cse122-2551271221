cse122-2551271221 — Bài tập môn CSE122 (Lập trình Web)

Description — Mô tả
Repository lưu các bài tập thực hành HTML/CSS của môn CSE122. Mỗi bài tập nằm trong một thư mục riêng exNN (ex01, ex02, ...) đúng quy chuẩn nộp bài: tệp chính luôn là index.html, CSS tách riêng trong css/style.css, hình ảnh đặt trong images/.

Installation — Cài đặt
Không cần cài đặt thêm gì — chỉ cần một trình duyệt hiện đại (Chrome, Edge, Firefox). Tải (clone) repository về máy:
git clone https://github.com/caoht-sys/cse122-2551271221.git

Usage — Cách sử dụng
Mở trực tiếp tệp index.html của bài tương ứng bằng trình duyệt, ví dụ:

    ex03/index.html — Bài 03: Trang giới thiệu Vịnh Hạ Long
    ex04/index.html — Bài 04: Trang giới thiệu thành phố Đà Nẵng
    ex05/index.html — Bài 05: Công ty Hoa tươi Nhân Ái
    ex08/index.html — Bài 08: Ai? Cái gì? Ở đâu? ...
    ex09/index.html — Bài 09: Hồ sơ cá nhân trực tuyến (CV Online)
    ex12/index.html — Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm
    ex13/index.html — Bài 13: Đồng hồ số điện tử
    ex18/index.html — Bài 18: Bông điên điển – Món ngon mùa nước nổi
    ex19/index.html — Bài 19: Mũi Né – Huyền bí và quyến rũ
    ex20/index.html — Bài 20: Hiệu ứng ảnh với CSS Filter
    ex21/index.html — Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid
    ex22/index.html — Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS
    ex23/index.html — Bài 23: Thư viện ảnh hiệu ứng Hover
    ex24/index.html — Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp

Hoặc dùng Live Server trong VS Code: chuột phải vào index.html → Open with Live Server. Với bài 24, có thể chạy npm start (cần Node.js) để phục vụ ex24 bằng npx serve ex24.
Cấu trúc thư mục

cse122-2551271221/
├── ex01/ ... ex24/     # mỗi bài tập một thư mục
│   ├── index.html      # trang chính của bài
│   ├── css/style.css   # toàn bộ CSS của bài
│   ├── js/script.js    # JavaScript của bài (các bài có xử lý JS)
│   └── images/         # hình ảnh của bài
├── README.md
├── package.json
└── .gitignore

Ảnh chụp giao diện
Bài 03 — Vịnh Hạ Long
<img width="1300" height="713" alt="Bai03" src="https://github.com/user-attachments/assets/2d56847d-8da6-44ad-9ccb-1af3923f3a77" />

Bài 04 — Đà Nẵng
<img width="1300" height="1026" alt="Bai04" src="https://github.com/user-attachments/assets/1033239e-9b1f-4924-8b5f-c74f0fcb55e2" />

Bài 05 — Công ty Hoa tươi Nhân Ái
<img width="1300" height="678" alt="Bai05" src="https://github.com/user-attachments/assets/8eaa582f-d58d-431c-b3d6-cdf53127b8aa" />

Bài 08 — Ai? Cái gì? Ở đâu? ...
<img width="978" height="1300" alt="Bai08" src="https://github.com/user-attachments/assets/6075bf19-774d-4e19-bb7c-177c60afb35e" />

Bài 09 — Hồ sơ cá nhân trực tuyến (CV Online)
<img width="1300" height="645" alt="Bai09" src="https://github.com/user-attachments/assets/32758120-31ff-4359-9983-7e1afcd08dab" />

Bài 12 — Ứng dụng In lịch tờ theo Ngày – Tháng – Năm
<img width="1300" height="969" alt="Bai12" src="https://github.com/user-attachments/assets/6e9dd592-7f78-4fe1-a92c-bb80fbfb3a97" />

Bài 13 — Đồng hồ số điện tử
<img width="1300" height="783" alt="Bai13" src="https://github.com/user-attachments/assets/08bad8ee-44e8-40f1-9fcd-b5049d9107c5" />

Bài 18 — Bông điên điển – Món ngon mùa nước nổi
<img width="1300" height="838" alt="Bai18" src="https://github.com/user-attachments/assets/ffee54c5-4cb7-47ba-9a14-6534556b7cc8" />

Bài 19 — Mũi Né – Huyền bí và quyến rũ
<img width="1300" height="580" alt="Bai19" src="https://github.com/user-attachments/assets/8d2fa62e-e51a-43c6-b8aa-66f796a6a3a3" />

Bài 20 — Hiệu ứng ảnh với CSS Filter
<img width="1300" height="406" alt="Bai20" src="https://github.com/user-attachments/assets/1ff5ca5e-e680-4553-874a-8ef4f14b86c3" />

Bài 21 — Bố cục cổng thông tin 4 vùng với CSS Grid
<img width="1300" height="722" alt="Bai21" src="https://github.com/user-attachments/assets/a19deafe-b0de-4434-8984-735937f69be6" />

Bài 22 — Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS
<img width="1300" height="604" alt="Bai22" src="https://github.com/user-attachments/assets/91f41214-2109-4c06-a8b2-62e22def89ab" />

Bài 23 — Thư viện ảnh hiệu ứng Hover
<img width="1300" height="651" alt="Bai23" src="https://github.com/user-attachments/assets/3337a098-89fa-48da-9354-cf0da6a6f3c5" />

Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp
<img width="1300" height="638" alt="Bai24" src="https://github.com/user-attachments/assets/aa41356e-fd60-4ad9-81d0-af48378e575d" />

Author — Tác giả
    MSSV: 2551271221
    Môn học: CSE122 — Lập trình Web
