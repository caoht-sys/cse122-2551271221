const phepTinhEl = document.getElementById("phepTinh");
const ketQuaEl = document.getElementById("ketQua");
const buttons = document.querySelectorAll(".luoi-phim button");

// Trạng thái khởi tạo khớp với ảnh mẫu
let bieuThuc = "12 + 8 × 3";
let vuaTinhXong = true;

function capNhatManHinh(bieuThucText, ketQuaText) {
  phepTinhEl.textContent = bieuThucText;
  ketQuaEl.textContent = ketQuaText;
}

// Chuẩn hóa biểu thức hiển thị sang cú pháp toán học JS và tính toán an toàn
function tinhToanAnToan(expr) {
  if (!expr.trim()) return "0";

  // Đổi ký tự hiển thị sang toán tử JavaScript
  let sanitized = expr
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/%/g, "/100");

  // Chỉ cho phép các ký tự toán học hợp lệ
  if (!/^[0-9+\-*/().\s]+$/.test(sanitized)) {
    throw new Error("Biểu thức không hợp lệ");
  }

  // Thực thi biểu thức trong ngữ cảnh nghiêm ngặt
  const result = Function(`"use strict"; return (${sanitized})`)();

  if (typeof result !== "number" || !Number.isFinite(result)) {
    throw new Error("Không thể chia cho 0");
  }

  // Làm tròn nhẹ để tránh sai số dấu phẩy động (vd: 0.1 + 0.2)
  return Number.isInteger(result)
    ? String(result)
    : String(parseFloat(result.toFixed(10)));
}

function xuLyXoa() {
  bieuThuc = "";
  vuaTinhXong = false;
  capNhatManHinh("", "0");
}

function xuLyNgoac() {
  if (vuaTinhXong) {
    bieuThuc = "";
    vuaTinhXong = false;
  }

  const mo = (bieuThuc.match(/\(/g) || []).length;
  const dong = (bieuThuc.match(/\)/g) || []).length;
  const kyTuCuoi = bieuThuc.trim().slice(-1);

  if (mo > dong && /[0-9)%]$/.test(kyTuCuoi)) {
    bieuThuc += ")";
  } else {
    bieuThuc += "(";
  }

  capNhatManHinh(bieuThuc, ketQuaEl.textContent);
}

function xuLyNhap(giaTri) {
  const laToanTu = ["+", "−", "×", "÷"].includes(giaTri);

  if (vuaTinhXong) {
    if (laToanTu) {
      bieuThuc = ketQuaEl.textContent !== "Lỗi" ? ketQuaEl.textContent : "";
    } else {
      bieuThuc = "";
    }
    vuaTinhXong = false;
  }

  if (laToanTu) {
    bieuThuc = bieuThuc.trim() + ` ${giaTri} `;
  } else {
    bieuThuc += giaTri;
  }

  capNhatManHinh(bieuThuc, ketQuaEl.textContent);
}

function xuLyBang() {
  if (!bieuThuc.trim()) return;
  try {
    const ketQua = tinhToanAnToan(bieuThuc);
    capNhatManHinh(bieuThuc, ketQua);
    vuaTinhXong = true;
  } catch (err) {
    capNhatManHinh(bieuThuc, "Lỗi");
    vuaTinhXong = true;
  }
}

// Lắng nghe sự kiện click chuột trên bàn phím ảo
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const action = btn.dataset.action;
    const value = btn.dataset.value;

    if (action === "clear") {
      xuLyXoa();
    } else if (action === "paren") {
      xuLyNgoac();
    } else if (action === "equals") {
      xuLyBang();
    } else if (value) {
      xuLyNhap(value);
    }
  });
});

// Hỗ trợ thêm thao tác bằng bàn phím máy tính
document.addEventListener("keydown", (e) => {
  const key = e.key;
  if (/^[0-9.]$/.test(key)) {
    xuLyNhap(key);
  } else if (key === "+") {
    xuLyNhap("+");
  } else if (key === "-") {
    xuLyNhap("−");
  } else if (key === "*") {
    xuLyNhap("×");
  } else if (key === "/") {
    e.preventDefault();
    xuLyNhap("÷");
  } else if (key === "%") {
    xuLyNhap("%");
  } else if (key === "(" || key === ")") {
    xuLyNhap(key);
  } else if (key === "Enter" || key === "=") {
    e.preventDefault();
    xuLyBang();
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    xuLyXoa();
  } else if (key === "Backspace") {
    bieuThuc = bieuThuc.trimEnd().slice(0, -1).trimEnd();
    vuaTinhXong = false;
    capNhatManHinh(bieuThuc, bieuThuc ? ketQuaEl.textContent : "0");
  }
});
