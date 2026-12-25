const formLich = document.getElementById("form-lich");
const inputNgay = document.getElementById("ngay");
const inputThang = document.getElementById("thang");
const inputNam = document.getElementById("nam");

const hienThiNam = document.getElementById("hien-thi-nam");
const hienThiThang = document.getElementById("hien-thi-thang");
const hienThiNgay = document.getElementById("hien-thi-ngay");
const hienThiThu = document.getElementById("hien-thi-thu");
const loiChao = document.getElementById("loi-chao");

function capNhatLoiChao() {
  const gio = new Date().getHours();
  if (gio < 12) {
    loiChao.textContent = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChao.textContent = "Chào buổi chiều!";
  } else {
    loiChao.textContent = "Chào buổi tối!";
  }
}

function capNhatToLich(ngay, thang, nam) {
  const dateObj = new Date(nam, thang - 1, ngay);

  if (
    dateObj.getFullYear() !== nam ||
    dateObj.getMonth() !== thang - 1 ||
    dateObj.getDate() !== ngay
  ) {
    alert("Ngày, tháng, năm không hợp lệ! Vui lòng kiểm tra lại.");
    return;
  }

  const formatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });
  const thuStr = formatter.format(dateObj);

  hienThiNam.textContent = nam;
  hienThiThang.textContent = `Tháng ${thang}`;
  hienThiNgay.textContent = ngay;
  hienThiThu.textContent = thuStr.charAt(0).toUpperCase() + thuStr.slice(1);
}

formLich.addEventListener("submit", function (event) {
  event.preventDefault();
  const ngay = parseInt(inputNgay.value, 10);
  const thang = parseInt(inputThang.value, 10);
  const nam = parseInt(inputNam.value, 10);

  capNhatToLoiChaoVaLich(ngay, thang, nam);
});

function capNhatToLoiChaoVaLich(ngay, thang, nam) {
  capNhatLoiChao();
  capNhatToLich(ngay, thang, nam);
}

capNhatLoiChao();
capNhatToLich(
  parseInt(inputNgay.value, 10),
  parseInt(inputThang.value, 10),
  parseInt(inputNam.value, 10)
);
