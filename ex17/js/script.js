const form = document.getElementById("form-dk");
const hoTen = document.getElementById("ho-ten");
const email = document.getElementById("email");
const matKhau = document.getElementById("mat-khau");
const xacNhanMk = document.getElementById("xac-nhan-mk");
const tbTong = document.getElementById("tb-tong");

// Hàm hiển thị trạng thái hợp lệ / lỗi cho từng ô
function setTrangThai(input, tbId, hopLe, thongBao) {
  const tb = document.getElementById(tbId);
  if (hopLe) {
    input.classList.remove("loi");
    input.classList.add("ok");
    tb.className = "tb ok";
    tb.textContent = "✓ Hợp lệ";
  } else {
    input.classList.remove("ok");
    input.classList.add("loi");
    tb.className = "tb loi";
    tb.textContent = "✗ " + thongBao;
  }
}

// 1. Kiểm tra Họ và tên (không rỗng, tối thiểu 2 ký tự)
function ktHoTen() {
  const val = hoTen.value.trim();
  if (val === "") {
    setTrangThai(hoTen, "tb-ho-ten", false, "Họ và tên không được để trống");
    return false;
  }
  if (val.length < 2) {
    setTrangThai(hoTen, "tb-ho-ten", false, "Họ và tên phải có ít nhất 2 ký tự");
    return false;
  }
  setTrangThai(hoTen, "tb-ho-ten", true);
  return true;
}

// 2. Kiểm tra Email
function ktEmail() {
  const val = email.value.trim();
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (val === "") {
    setTrangThai(email, "tb-email", false, "Email không được để trống");
    return false;
  }
  if (!val.includes("@")) {
    setTrangThai(email, "tb-email", false, "Email không hợp lệ (thiếu ký tự @)");
    return false;
  }
  const parts = val.split("@");
  if (parts.length !== 2 || parts[1] === "" || !parts[1].includes(".")) {
    setTrangThai(email, "tb-email", false, "Email không hợp lệ (thiếu tên miền)");
    return false;
  }
  if (!regexEmail.test(val)) {
    setTrangThai(email, "tb-email", false, "Email không đúng định dạng");
    return false;
  }
  setTrangThai(email, "tb-email", true);
  return true;
}

// 3. Kiểm tra Mật khẩu (ít nhất 6 ký tự)
function ktMatKhau() {
  const val = matKhau.value;
  if (val.length < 6) {
    setTrangThai(matKhau, "tb-mat-khau", false, "Mật khẩu phải có ít nhất 6 ký tự");
    return false;
  }
  setTrangThai(matKhau, "tb-mat-khau", true);
  return true;
}

// 4. Kiểm tra Xác nhận mật khẩu (không rỗng và khớp với Mật khẩu)
function ktXacNhanMk() {
  const val = xacNhanMk.value;
  if (val === "") {
    setTrangThai(xacNhanMk, "tb-xac-nhan-mk", false, "Vui lòng xác nhận mật khẩu");
    return false;
  }
  if (val !== matKhau.value) {
    setTrangThai(xacNhanMk, "tb-xac-nhan-mk", false, "Mật khẩu xác nhận không khớp");
    return false;
  }
  setTrangThai(xacNhanMk, "tb-xac-nhan-mk", true);
  return true;
}

// Lắng nghe sự kiện gõ sửa (input event)
hoTen.addEventListener("input", ktHoTen);
email.addEventListener("input", ktEmail);
matKhau.addEventListener("input", () => {
  ktMatKhau();
  if (xacNhanMk.value !== "") {
    ktXacNhanMk();
  }
});
xacNhanMk.addEventListener("input", ktXacNhanMk);

// Kiểm tra khi bấm nút Đăng ký
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const okHoTen = ktHoTen();
  const okEmail = ktEmail();
  const okMatKhau = ktMatKhau();
  const okXacNhanMk = ktXacNhanMk();

  if (okHoTen && okEmail && okMatKhau && okXacNhanMk) {
    tbTong.textContent = "Đăng ký tài khoản thành công!";
  } else {
    tbTong.textContent = "";
  }
});
