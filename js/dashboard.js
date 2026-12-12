// Data dan tampilan dashboard akademik CAIS.
// Angka ringkasan dihitung dari data di bawah agar selalu sesuai dengan isi data.

const daftarIpkMahasiswa = [3.65, 3.48, 3.30, 3.52, 3.15];

const mataKuliahSemesterIni = [
  'Collaborative Computing',
  'Information Security Management System',
  'IS Innovation and New Technology',
  'Project Proposal and Seminar',
  'Manajemen Proyek Sistem Informasi',
  'Etika Profesi'
];

const jadwalHariIni = [
  { jam: '08.00 - 09.40', mataKuliah: 'Collaborative Computing', ruang: 'Lab 2' },
  { jam: '10.00 - 11.40', mataKuliah: 'Information Security Management System', ruang: 'R. 301' },
  { jam: '13.00 - 14.40', mataKuliah: 'IS Innovation and New Technology', ruang: 'R. 204' }
];

const pengumuman = [
  { judul: 'UTS Praktikum Collaborative Computing', tanggal: '12 Desember 2026' },
  { judul: 'Batas pengisian KRS semester genap', tanggal: '20 Desember 2026' },
  { judul: 'Libur akhir tahun', tanggal: '24 Desember 2026' }
];

function hitungRataRata(daftarNilai) {
  const total = daftarNilai.reduce(function (jumlah, nilai) {
    return jumlah + nilai;
  }, 0);
  return total / daftarNilai.length;
}

function tampilkanRingkasan() {
  document.getElementById('jumlah-mahasiswa').textContent = daftarIpkMahasiswa.length;
  document.getElementById('jumlah-mata-kuliah').textContent = mataKuliahSemesterIni.length;
  document.getElementById('jumlah-jadwal').textContent = jadwalHariIni.length;
  document.getElementById('rata-rata-ipk').textContent = hitungRataRata(daftarIpkMahasiswa).toFixed(2).replace('.', ',');
}

function tampilkanJadwal() {
  const isiJadwal = document.getElementById('isi-jadwal');

  jadwalHariIni.forEach(function (jadwal) {
    const baris = document.createElement('tr');
    baris.innerHTML = '<td>' + jadwal.jam + '</td><td>' + jadwal.mataKuliah + '</td><td>' + jadwal.ruang + '</td>';
    isiJadwal.appendChild(baris);
  });
}

function tampilkanPengumuman() {
  const daftarPengumuman = document.getElementById('daftar-pengumuman');

  pengumuman.forEach(function (item) {
    const elemenPengumuman = document.createElement('li');
    elemenPengumuman.innerHTML = item.judul + '<span class="tanggal-pengumuman">' + item.tanggal + '</span>';
    daftarPengumuman.appendChild(elemenPengumuman);
  });
}

tampilkanRingkasan();
tampilkanJadwal();
tampilkanPengumuman();
