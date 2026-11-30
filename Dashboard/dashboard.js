/* =========================================================
   Comrades – Member Space
   Menu samping, menu profil (Logout), dan filter pesanan
   Pasang sebelum </body>:  <script src="dashboard.js" defer></script>
   ========================================================= */
(() => {
  'use strict';

  /* ---------- Elemen dari HTML ---------- */
  const root = document.documentElement;
  const header = document.querySelector('.site-header');
  const menuBtn = document.querySelector('.menu-btn');
  const accountBtn = document.querySelector('.account__toggle');
  const avatarBtn = document.querySelector('.avatar-link');

  const tabs = [...document.querySelectorAll('.tab')];
  const rows = [...document.querySelectorAll('#order-rows .row')];
  const searchInput = document.querySelector('#order-search');
  const emptyMsg = document.querySelector('#order-empty');

  /* ---------- Ikon ---------- */
  const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const ICON = {
    home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    bag: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8" stroke-dasharray="3 3"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  };
  const link = (icon, text, cls = '', href = '#') =>
    `<a class="${cls}" href="${href}">${svg(ICON[icon])}<span>${text}</span></a>`;

  /* ---------- Bangun menu samping dan menu profil ---------- */
  const sideMenu = document.createElement('nav');
  sideMenu.className = 'side-menu';
  sideMenu.setAttribute('aria-label', 'Menu utama');
  sideMenu.innerHTML = `
    ${link('home', 'Home', 'side-menu__link', '../Homepage/homepage%20after%20login.html')}
    <p class="side-menu__label">Discover</p>
    ${link('bag', 'Catalog', 'side-menu__link', '../Catalog/catalog%20after%20login.html')}
    ${link('book', 'Lookbook', 'side-menu__link', '../Lookbook/lookbook%20after%20login.html')}
    <hr class="side-menu__divider">
    <p class="side-menu__label">Information</p>
    ${link('info', 'About Us', 'side-menu__link', '../About/about%20after%20login.html')}
    ${link('phone', 'Contact', 'side-menu__link', '../CHATING/index.html')}`;

  const profile = document.createElement('div');
  profile.className = 'dropdown profile-menu';
  profile.innerHTML = `
    <div class="profile-menu__head">
      <div class="profile-menu__avatar">${avatarBtn.innerHTML}</div>
      <div>
        <p class="profile-menu__title">Account</p>
        <p class="profile-menu__sub">Manage Your Account</p>
      </div>
    </div>
    <hr class="profile-menu__divider">
    ${link('user', 'Profile', 'profile-menu__item', '../Profile/profile.html')}
    ${link('bag', 'Orders', 'profile-menu__item', '../RIWAYAT%20PESANAN/index.html')}
    ${link('heart', 'Favourite', 'profile-menu__item', '../Favorite/favorite.html')}
    ${link('gear', 'Settings', 'profile-menu__item')}
    <hr class="profile-menu__divider">
    ${link('logout', 'Logout', 'profile-menu__item is-danger', '../Homepage/Homepage.html')}`;

  const logoutBtn = profile.querySelector('.is-danger');
  document.body.append(sideMenu, profile);

  /* ---------- Buka & tutup panel ---------- */
  const isOpen = (el) => el.classList.contains('is-open');

  function closeMenu() {
    sideMenu.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  function closeProfile() {
    profile.classList.remove('is-open');
    accountBtn.classList.remove('is-open');
    accountBtn.setAttribute('aria-expanded', 'false');
  }

  function closeAll() {
    closeMenu();
    closeProfile();
  }

  // Menu samping (geser dari kiri ke kanan)
  menuBtn.addEventListener('click', () => {
    const open = !isOpen(sideMenu);
    closeProfile();
    sideMenu.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  // Menu profil (turun ke bawah), dibuka dari chevron atau foto profil
  function toggleProfile(e) {
    e.preventDefault();
    const open = !isOpen(profile);
    closeMenu();
    if (open) {
      const r = avatarBtn.getBoundingClientRect();
      profile.style.top = `${r.bottom + 8}px`;
      profile.style.right = `${root.clientWidth - r.right}px`;
    }
    profile.classList.toggle('is-open', open);
    accountBtn.classList.toggle('is-open', open);
    accountBtn.setAttribute('aria-expanded', String(open));
  }
  accountBtn.addEventListener('click', toggleProfile);
  avatarBtn.addEventListener('click', toggleProfile);

  // Logout: kembali ke beranda (tampilan belum login)
  logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.location.href = '../Homepage/Homepage.html';
  });

  /* ---------- Klik, Escape, dan scroll ---------- */
  document.addEventListener('click', (e) => {
    // Tautan sementara (href="#") tidak memuat ulang halaman
    if (e.target.closest('a[href="#"]')) e.preventDefault();

    // Tautan di menu samping menutup menu
    if (e.target.closest('.side-menu a')) closeMenu();

    // Klik di luar panel menutup semua panel
    if (!e.target.closest('.side-menu, .menu-btn, .account, .dropdown')) closeAll();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });

  window.addEventListener('scroll', closeProfile, { passive: true });

  /* ---------- Tinggi header (menentukan posisi menu samping) ---------- */
  const syncHeaderHeight = () =>
    root.style.setProperty('--header-h', `${header.offsetHeight}px`);
  syncHeaderHeight();
  window.addEventListener('resize', syncHeaderHeight);

  /* ---------- Filter pesanan: tab status + pencarian ---------- */
  let activeFilter = 'all';

  function applyFilter() {
    const q = searchInput.value.trim().toLowerCase();
    let shown = 0;

    rows.forEach((row) => {
      const matchStatus = activeFilter === 'all' || row.dataset.status === activeFilter;
      const matchText = row.textContent.toLowerCase().includes(q);
      row.hidden = !(matchStatus && matchText);
      if (!row.hidden) shown++;
    });

    emptyMsg.hidden = shown > 0;
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle('is-active', isActive);
        t.setAttribute('aria-pressed', String(isActive));
      });
      activeFilter = tab.dataset.filter;
      applyFilter();
    });
  });

  searchInput.addEventListener('input', applyFilter);
  applyFilter();
})();
(function () {
      var tabs = document.querySelectorAll('.tab');
      var rows = document.querySelectorAll('#order-rows .row');
      var search = document.getElementById('order-search');
      var empty = document.getElementById('order-empty');
      var filter = 'all';

      function applyFilter() {
        var q = search.value.trim().toLowerCase();
        var shown = 0;

        rows.forEach(function (row) {
          var okStatus = filter === 'all' || row.dataset.status === filter;
          var okText = row.textContent.toLowerCase().indexOf(q) !== -1;
          row.hidden = !(okStatus && okText);
          if (!row.hidden) shown++;
        });

        empty.hidden = shown > 0;
      }

      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          tabs.forEach(function (t) {
            t.classList.remove('is-active');
            t.setAttribute('aria-pressed', 'false');
          });
          tab.classList.add('is-active');
          tab.setAttribute('aria-pressed', 'true');
          filter = tab.dataset.filter;
          applyFilter();
        });
      });

      search.addEventListener('input', applyFilter);
    })();