const loginForm = document.querySelector('.form');
const emailInput = document.getElementById('email');
const sandiInput = document.getElementById('sandi');


const halamanTujuan = '..pjbl.kelompok4/Homepage/homepage%20after%20login.html';

loginForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const email = emailInput.value.trim();
  const sandi = sandiInput.value.trim();

  if (email === '' || sandi === '') {
    alert('Alamat Email dan Kata Sandi tidak boleh kosong!');
    return;
  }


  window.location.href = '../Homepage/homepage%20after%20login.html';
});
