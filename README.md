# UTS-CAIS-SIC-DUAR

Collaborative Academic Information System (CAIS) adalah aplikasi informasi akademik sederhana berbasis web. CAIS memiliki halaman beranda, login, dashboard ringkasan akademik, dan data mahasiswa. Proyek ini dikerjakan bersama sebagai UTS Praktikum Collaborative Computing, Kelas SI C, Universitas Binaniaga Indonesia.

Status proyek: Repository dan beranda sudah siap, halaman login sudah selesai dibuat, modul anggota lain sedang diintegrasikan.

## Anggota dan Pembagian Modul

| Nama | Peran | Modul | Branch |
|---|---|---|---|
| Riandy Fauzi | Ketua tim, integrator, dokumentasi | Beranda, navigasi, style dan script bersama, README | main |
| Dinda Tarwiyah | Frontend developer | Halaman login | feature-login |
| Ahmad Umar Shydik | Frontend developer | Data mahasiswa | feature-mahasiswa |
| Suci Aura Puspitasari | Frontend developer | Dashboard | feature-dashboard |

## Struktur Folder

```
UTS-CAIS-SIC-DUAR/
├── index.html          Beranda dan navigasi utama
├── css/
│   └── style.css       Style bersama semua halaman
├── js/
│   └── main.js         Script bersama (menu aktif, menu layar kecil)
├── pages/              Halaman modul (login, dashboard, data mahasiswa)
└── README.md
```

Setiap modul menambahkan file sendiri tanpa mengubah file milik anggota lain:

| Modul | HTML | CSS | JavaScript |
|---|---|---|---|
| Login | pages/login.html | css/login.css | js/login.js |
| Dashboard | pages/dashboard.html | css/dashboard.css | js/dashboard.js |
| Data mahasiswa | pages/mahasiswa.html | css/mahasiswa.css | js/mahasiswa.js |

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

Pekerjaan dikelola di Trello: https://trello.com/b/X8wMxhWR/uts-cais-dara

| Tugas | Penanggung jawab | Status |
|---|---|---|
| Struktur halaman, beranda, dan navigasi | Riandy Fauzi | Done |
| Halaman login | Dinda Tarwiyah | To Do |
| Dashboard | Suci Aura Puspitasari | To Do |
| Modul data mahasiswa | Ahmad Umar Shydik | To Do |
| Integrasi modul dan dokumentasi | Riandy Fauzi | To Do |

## Aturan Komunikasi Tim

1. Koordinasi harian lewat grup WhatsApp kelompok; keputusan penting dicatat di kartu tugas Trello.
2. Setiap anggota memperbarui status tugasnya sendiri (To Do, In Progress, Done) setiap ada kemajuan.
3. Setiap anggota bekerja di branch masing-masing dan tidak push langsung ke main. Penggabungan ke main dilakukan oleh integrator.
4. Perubahan pada file bersama (index.html, css/style.css, js/main.js, README.md) dikabarkan di grup sebelum dikerjakan.
5. Pesan commit ditulis jelas dalam bahasa Indonesia, misalnya "Tambah form login" atau "Perbaiki validasi email".
6. Pull Request harus di-review minimal oleh satu anggota lain sebelum di-merge.
