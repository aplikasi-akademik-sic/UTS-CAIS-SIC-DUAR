// Menampilkan data mahasiswa ke tabel dan fitur pencarian.
// Data masih berupa data contoh karena prototype belum memakai database.

const daftarMahasiswa = [
  { nim: '11523001', nama: 'Andi Pratama', prodi: 'Sistem Informasi', semester: 7 },
  { nim: '11523002', nama: 'Budi Santoso', prodi: 'Sistem Informasi', semester: 7 },
  { nim: '11523003', nama: 'Citra Lestari', prodi: 'Teknik Informatika', semester: 5 },
  { nim: '11523004', nama: 'Dewi Anggraini', prodi: 'Teknik Informatika', semester: 3 },
  { nim: '11523005', nama: 'Eko Saputra', prodi: 'Sistem Informasi', semester: 1 }
];

const isiTabel = document.getElementById('isi-tabel');
const inputCari = document.getElementById('input-cari');
const jumlahData = document.getElementById('jumlah-data');

function tampilkanMahasiswa(data) {
  isiTabel.innerHTML = '';

  if (data.length === 0) {
    isiTabel.innerHTML = '<tr><td colspan="5" class="baris-kosong">Data tidak ditemukan.</td></tr>';
  }

  data.forEach(function (mahasiswa, index) {
    const baris = document.createElement('tr');
    baris.innerHTML =
      '<td class="kolom-tengah">' + (index + 1) + '</td>' +
      '<td>' + mahasiswa.nim + '</td>' +
      '<td>' + mahasiswa.nama + '</td>' +
      '<td>' + mahasiswa.prodi + '</td>' +
      '<td class="kolom-tengah">' + mahasiswa.semester + '</td>';
    isiTabel.appendChild(baris);
  });

  jumlahData.textContent = 'Menampilkan ' + data.length + ' dari ' + daftarMahasiswa.length + ' mahasiswa';
}

function cariMahasiswa(kataKunci) {
  const kata = kataKunci.trim().toLowerCase();

  return daftarMahasiswa.filter(function (mahasiswa) {
    return mahasiswa.nama.toLowerCase().includes(kata) || mahasiswa.nim.includes(kata);
  });
}

inputCari.addEventListener('input', function () {
  tampilkanMahasiswa(cariMahasiswa(inputCari.value));
});

tampilkanMahasiswa(daftarMahasiswa);