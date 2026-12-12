// Validasi form login CAIS.
// Akun contoh disimpan di sini karena prototype belum memakai server.

const AKUN_CONTOH = {
  email: 'admin@cais.ac.id',
  password: 'admin123'
};

const formLogin = document.getElementById('form-login');
const inputEmail = document.getElementById('email');
const inputPassword = document.getElementById('password');
const errorEmail = document.getElementById('error-email');
const errorPassword = document.getElementById('error-password');
const pesanLogin = document.getElementById('pesan-login');
const tombolLihat = document.getElementById('tombol-lihat');

function formatEmailValid(email) {
  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return polaEmail.test(email);
}

function tampilkanError(input, elemenError, pesan) {
  input.classList.add('input-error');
  elemenError.textContent = pesan;
}

function hapusError(input, elemenError) {
  input.classList.remove('input-error');
  elemenError.textContent = '';
}

function validasiForm(email, password) {
  let valid = true;

  hapusError(inputEmail, errorEmail);
  hapusError(inputPassword, errorPassword);

  if (email === '') {
    tampilkanError(inputEmail, errorEmail, 'Email wajib diisi.');
    valid = false;
  } else if (!formatEmailValid(email)) {
    tampilkanError(inputEmail, errorEmail, 'Format email tidak valid.');
    valid = false;
  }

  if (password === '') {
    tampilkanError(inputPassword, errorPassword, 'Password wajib diisi.');
    valid = false;
  } else if (password.length < 6) {
    tampilkanError(inputPassword, errorPassword, 'Password minimal 6 karakter.');
    valid = false;
  }

  return valid;
}

formLogin.addEventListener('submit', function (event) {
  event.preventDefault();

  const email = inputEmail.value.trim();
  const password = inputPassword.value;
  pesanLogin.textContent = '';
  pesanLogin.className = 'pesan-login';

  if (!validasiForm(email, password)) {
    return;
  }

  if (email === AKUN_CONTOH.email && password === AKUN_CONTOH.password) {
    pesanLogin.textContent = 'Login berhasil. Mengalihkan ke dashboard...';
    pesanLogin.classList.add('pesan-sukses');
    setTimeout(function () {
      window.location.href = 'dashboard.html';
    }, 1000);
  } else {
    pesanLogin.textContent = 'Email atau password salah.';
    pesanLogin.classList.add('pesan-error');
  }
});

tombolLihat.addEventListener('click', function () {
  const sedangTersembunyi = inputPassword.type === 'password';
  inputPassword.type = sedangTersembunyi ? 'text' : 'password';
  tombolLihat.textContent = sedangTersembunyi ? 'Sembunyikan' : 'Lihat';
});
