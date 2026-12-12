// Script bersama untuk semua halaman CAIS:
// menandai menu yang sedang aktif, membuka/menutup menu di layar kecil,
// dan mengisi tahun di footer.

document.addEventListener('DOMContentLoaded', function () {
  tandaiMenuAktif();
  aturTombolMenu();
  isiTahunFooter();
});

function tandaiMenuAktif() {
  const halamanSekarang = window.location.pathname.split('/').pop() || 'index.html';
  const daftarMenu = document.querySelectorAll('.nav a');

  daftarMenu.forEach(function (menu) {
    const tujuanMenu = menu.getAttribute('href').split('/').pop();
    if (tujuanMenu === halamanSekarang) {
      menu.classList.add('active');
    }
  });
}

function aturTombolMenu() {
  const tombolMenu = document.querySelector('.nav-toggle');
  const navigasi = document.querySelector('.nav');

  if (!tombolMenu || !navigasi) {
    return;
  }

  tombolMenu.addEventListener('click', function () {
    navigasi.classList.toggle('open');
  });
}

function isiTahunFooter() {
  const elemenTahun = document.getElementById('tahun');
  if (elemenTahun) {
    elemenTahun.textContent = new Date().getFullYear();
  }
}
