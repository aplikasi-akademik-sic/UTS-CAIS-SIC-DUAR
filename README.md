# UTS-CAIS-SIC-DUAR

Collaborative Academic Information System (CAIS) adalah aplikasi informasi akademik sederhana berbasis web. CAIS memiliki halaman beranda, login, dashboard ringkasan akademik, dan data mahasiswa. Proyek ini dikerjakan bersama sebagai UTS Praktikum Collaborative Computing, Kelas SI C, Universitas Binaniaga Indonesia.

Status proyek: Selesai, semua modul sudah diintegrasikan ke main.

## Fitur

1. Beranda dengan judul aplikasi dan navigasi ke semua halaman.
2. Login dengan validasi email dan password (field kosong, format email, panjang password) serta akun contoh `admin@cais.ac.id` / `admin123`.
3. Dashboard berisi ringkasan informasi akademik: jumlah mahasiswa, mata kuliah semester ini, jadwal hari ini, rata-rata IPK, jadwal kuliah, dan pengumuman.
4. Data mahasiswa berupa tabel lima data contoh dengan pencarian berdasarkan nama atau NIM.

## Anggota dan Kontribusi

| Nama | NIM | Peran | Modul | Branch | Kontribusi |
|---|---|---|---|---|---|
| Riandy Fauzi | 11523022 | Ketua tim, integrator, dokumentasi | Beranda, navigasi, style dan script bersama, README | main, update-readme | [Commit](https://github.com/aplikasi-akademik-sic/UTS-CAIS-SIC-DUAR/commits?author=RiandyFauzi), review dan merge semua Pull Request, penyelesaian merge conflict |
| Dinda Tarwiyah | 11523006 | Frontend developer | Halaman login | feature-login | [Commit](https://github.com/aplikasi-akademik-sic/UTS-CAIS-SIC-DUAR/commits?author=dinda311), [PR #3](https://github.com/aplikasi-akademik-sic/UTS-CAIS-SIC-DUAR/pull/3), reviewer PR #1 |
| Ahmad Umar Shydik | 11523003 | Frontend developer, pengelola workspace Trello | Data mahasiswa | feature-mahasiswa | [Commit](https://github.com/aplikasi-akademik-sic/UTS-CAIS-SIC-DUAR/commits?author=umrshydik), [PR #1](https://github.com/aplikasi-akademik-sic/UTS-CAIS-SIC-DUAR/pull/1), reviewer PR #3 dan PR #4 |
| Suci Aura Puspitasari | 11523019 | Frontend developer | Dashboard | feature-dashboard | [Commit](https://github.com/aplikasi-akademik-sic/UTS-CAIS-SIC-DUAR/commits?author=Aura0402), [PR #4](https://github.com/aplikasi-akademik-sic/UTS-CAIS-SIC-DUAR/pull/4), reviewer PR #1 dan PR #3 |

## Struktur Folder

```
UTS-CAIS-SIC-DUAR/
├── index.html            Beranda dan navigasi utama
├── css/
│   ├── style.css         Style bersama semua halaman
│   ├── login.css         Style halaman login
│   ├── dashboard.css     Style halaman dashboard
│   └── mahasiswa.css     Style halaman data mahasiswa
├── js/
│   ├── main.js           Script bersama (menu aktif, menu layar kecil)
│   ├── login.js          Validasi form login
│   ├── dashboard.js      Data dan tampilan dashboard
│   └── mahasiswa.js      Tabel dan pencarian data mahasiswa
├── pages/
│   ├── login.html
│   ├── dashboard.html
│   └── mahasiswa.html
└── README.md
```

## Cara Menjalankan

1. Clone repository:
   ```
   git clone https://github.com/aplikasi-akademik-sic/UTS-CAIS-SIC-DUAR.git
   ```
2. Buka folder proyek di Visual Studio Code.
3. Buka `index.html` di browser, atau klik kanan `index.html` lalu pilih Open with Live Server.
4. Gunakan menu navigasi untuk berpindah ke halaman Login, Dashboard, dan Data Mahasiswa.

Aplikasi tidak memerlukan instalasi atau server khusus karena hanya memakai HTML, CSS, dan JavaScript.

## Workspace dan Pembagian Tugas

Pekerjaan dikelola di Trello: https://trello.com/b/X8wMxhWR

| Tugas | Penanggung jawab | Status |
|---|---|---|
| Struktur halaman, beranda, dan navigasi | Riandy Fauzi | Done |
| Halaman login | Dinda Tarwiyah | Done |
| Dashboard | Suci Aura Puspitasari | Done |
| Modul data mahasiswa | Ahmad Umar Shydik | Done |
| Integrasi modul dan dokumentasi | Riandy Fauzi | Done |

## Aturan Komunikasi Tim

1. Koordinasi harian lewat grup WhatsApp kelompok; keputusan penting dicatat di kartu tugas Trello.
2. Setiap anggota memperbarui status tugasnya sendiri (To Do, In Progress, Done) setiap ada kemajuan.
3. Setiap anggota bekerja di branch masing-masing dan tidak push langsung ke main. Branch main dilindungi: perubahan hanya masuk melalui Pull Request dengan minimal satu approval.
4. Perubahan pada file bersama (index.html, css/style.css, js/main.js, README.md) dikabarkan di grup sebelum dikerjakan.
5. Pesan commit ditulis jelas dalam bahasa Indonesia.
6. Pull Request harus di-review minimal oleh satu anggota lain sebelum di-merge.

## Alur Kolaborasi melalui GitHub

1. Riandy membuat repository, struktur folder, beranda, navigasi, serta style dan script bersama, lalu menambahkan anggota sebagai collaborator.
2. Setiap anggota membuat branch fitur sendiri, mengerjakan modulnya, lalu push dan membuka Pull Request ke main.
3. Pull Request yang sudah di-merge:

| PR | Branch | Pembuat | Review | Hasil |
|---|---|---|---|---|
| [#1](https://github.com/aplikasi-akademik-sic/UTS-CAIS-SIC-DUAR/pull/1) Tambah halaman data mahasiswa | feature-mahasiswa | Ahmad Umar Shydik | Dinda dan Suci memberi komentar (pencarian NIM dan penamaan), Umar memperbaiki, Riandy approve | Merged |
| [#2](https://github.com/aplikasi-akademik-sic/UTS-CAIS-SIC-DUAR/pull/2) Perbarui status proyek di README | update-readme | Riandy Fauzi | Merge oleh integrator | Merged |
| [#3](https://github.com/aplikasi-akademik-sic/UTS-CAIS-SIC-DUAR/pull/3) Feature login | feature-login | Dinda Tarwiyah | Approve oleh Suci dan Umar, merge conflict README diselesaikan | Merged |
| [#4](https://github.com/aplikasi-akademik-sic/UTS-CAIS-SIC-DUAR/pull/4) Tambah halaman dashboard | feature-dashboard | Suci Aura Puspitasari | Approve oleh Riandy, Dinda, dan Umar | Merged |

4. Simulasi merge conflict: branch update-readme (Riandy) dan feature-login (Dinda) sama-sama mengubah baris status proyek di README.md. Setelah PR #2 di-merge, PR #3 mengalami conflict. Conflict diselesaikan dengan menggabungkan maksud kedua perubahan menjadi satu baris status, menghapus penanda conflict, lalu menyimpan hasilnya pada commit `0068fef`.
