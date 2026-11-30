const registerForm = document.querySelector('.form');
const emailInput = document.getElementById('email');
const usernameInput = document.getElementById('username');
const teleponInput = document.getElementById('telepon');
const sandiInput = document.getElementById('sandi');
const konfirmasiInput = document.getElementById('konfirmasi');
const setujuCheckbox = document.querySelector('input[name="setuju"]');


const halamanTujuan = '../Login/Login.html';

registerForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const email = emailInput.value.trim();
  const username = usernameInput.value.trim();
  const telepon = teleponInput.value.trim();
  const sandi = sandiInput.value.trim();
  const konfirmasi = konfirmasiInput.value.trim();

  if (email === '' || username === '' || telepon === '' || sandi === '' || konfirmasi === '') {
    alert('Semua kolom wajib diisi!');
    return;
  }


  if (sandi !== konfirmasi) {
    alert('Kata Sandi dan Konfirmasi Kata Sandi tidak cocok!');
    return;
  }

  if (!setujuCheckbox.checked) {
    alert('Silakan centang Syarat dan Ketentuan terlebih dahulu.');
    return;
  }

  alert('Pendaftaran berhasil!');
  window.location.href = '../Login/Login.html';
});