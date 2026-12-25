function taoTheAnhSo(n) {
  const chuc = Math.floor(n / 10);
  const donVi = n % 10;
  return (
    `<img src="images/0${chuc}.gif" alt="${chuc}">` +
    `<img src="images/0${donVi}.gif" alt="${donVi}">`
  );
}

function capNhat() {
  const now = new Date();
  const gio = now.getHours();
  const phut = now.getMinutes();
  const giay = now.getSeconds();

  const haiCham = `<img src="images/haicham.gif" alt=":">`;

  const htmlDongHo =
    taoTheAnhSo(gio) +
    haiCham +
    taoTheAnhSo(phut) +
    haiCham +
    taoTheAnhSo(giay);

  document.getElementById("dong-ho").innerHTML = htmlDongHo;

  let loiChao = "Chào buổi tối!";
  if (gio < 12) {
    loiChao = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChao = "Chào buổi chiều!";
  }

  document.getElementById("loi-chao").textContent = loiChao;
}

capNhat();
setInterval(capNhat, 1000);
