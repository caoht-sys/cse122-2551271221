# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

- **Môn học:** Lập trình Web (CSE122)
- **Sinh viên:** <Họ và tên>
- **Mã sinh viên:** <Mã sinh viên>

## 1. Giới thiệu
Ứng dụng web quản lý danh sách việc cần làm (To-do List) được xây dựng bằng **HTML5, CSS3 và JavaScript thuần**, không sử dụng thư viện hay ảnh ngoài.

## 2. Chức năng chính
- **Thêm công việc mới:** Nhập tên việc vào ô input và bấm nút **Thêm** (hoặc nhấn phím **Enter**). Ô nhập sẽ tự động được xóa trắng sau khi thêm.
- **Đánh dấu hoàn thành:** Bấm vào dòng công việc hoặc ô vuông `.o-kiem` để bật/tắt trạng thái hoàn thành (`done`). Khi hoàn thành, ô vuông tô màu tím `#6d28d9`, chữ gạch ngang (`line-through`) và chuyển sang màu xám `#9ca3af`.
- **Xóa công việc:** Bấm nút **Xoá** ở bên phải mỗi dòng để xóa công việc khỏi danh sách.
- **Bộ đếm tự động:** Phần chân trang (`.chan-trang`) tự động cập nhật số lượng **"Còn X việc chưa hoàn thành"** sau mỗi thao tác.

## 3. Cấu trúc thư mục
```text
ex16/
├── index.html      # Trang chính của ứng dụng
├── css/
│   └── style.css   # Định dạng giao diện
├── js/
│   └── script.js   # Xử lý logic thêm, xóa, đánh dấu và đếm công việc
├── images/
│   └── preview.png # Ảnh chụp màn hình kết quả chạy bài
└── README.md       # Tài liệu hướng dẫn và mô tả bài làm
```

## 4. Hình ảnh minh họa
![Giao diện ứng dụng To-do List](images/preview.png)

## 5. Cách chạy
1. Tải hoặc clone repository `cse122-<mã sinh viên>`.
2. Mở thư mục `ex16/`.
3. Mở file `index.html` trực tiếp bằng trình duyệt web (Chrome, Edge, Firefox,...).
