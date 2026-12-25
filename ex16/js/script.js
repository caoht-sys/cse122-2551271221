const formThem = document.getElementById("form-them");
const oNhap = document.getElementById("o-nhap");
const danhSachEl = document.getElementById("danh-sach");
const chanTrangEl = document.getElementById("chan-trang");

let danhSachViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, ten: "Làm bài tập CSS Grid", done: false },
  { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

function capNhatThongKe() {
  const soViecChuaXong = danhSachViec.filter((viec) => !viec.done).length;
  chanTrangEl.textContent = `Còn ${soViecChuaXong} việc chưa hoàn thành`;
}

function hienThiDanhSach() {
  danhSachEl.innerHTML = "";

  danhSachViec.forEach((viec) => {
    const li = document.createElement("li");
    if (viec.done) {
      li.classList.add("done");
    }

    const noiDung = document.createElement("div");
    noiDung.className = "noi-dung-viec";

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    noiDung.appendChild(oKiem);
    noiDung.appendChild(tenViec);

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    // Bấm vào dòng công việc hoặc ô vuông để đổi trạng thái hoàn thành
    li.addEventListener("click", () => {
      viec.done = !viec.done;
      hienThiDanhSach();
    });

    // Bấm nút Xoá để xoá công việc (ngăn sự kiện lan lên thẻ li)
    nutXoa.addEventListener("click", (e) => {
      e.stopPropagation();
      danhSachViec = danhSachViec.filter((item) => item.id !== viec.id);
      hienThiDanhSach();
    });

    li.appendChild(noiDung);
    li.appendChild(nutXoa);
    danhSachEl.appendChild(li);
  });

  capNhatThongKe();
}

// Thêm công việc mới (hỗ trợ cả bấm nút Thêm và phím Enter)
formThem.addEventListener("submit", (e) => {
  e.preventDefault();
  const tenMoi = oNhap.value.trim();

  if (tenMoi === "") {
    oNhap.focus();
    return;
  }

  danhSachViec.push({
    id: Date.now(),
    ten: tenMoi,
    done: false
  });

  oNhap.value = "";
  oNhap.focus();
  hienThiDanhSach();
});

// Khởi tạo giao diện ban đầu
hienThiDanhSach();
