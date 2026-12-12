const nutChuyenCheDo = document.getElementById('nut-chuyen-che-do');
const chuTrangThai = document.getElementById('trang-thai');
const body = document.body;

nutChuyenCheDo.addEventListener('click', () => {
    body.classList.toggle('toi');

    if (body.classList.contains('toi')) {
        chuTrangThai.textContent = 'Đây là giao diện ở chế độ TỐI (đang bật).';
    } else {
        chuTrangThai.textContent = 'Đây là giao diện ở chế độ SÁNG (mặc định).';
    }
});
