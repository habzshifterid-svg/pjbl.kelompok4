// Data produk halaman detail.
// Kunci (mis. "heritage-watch") = nilai parameter ?product= pada link tombol Details.
const productsData = {
  "heritage-watch": {
    "name": "Heritage Watch",
    "price": "Rp 249.000",
    "stock": 12,
    "image": "../Assets/Heritage%20Watch.jpg",
    "desc": [
      "Heritage Watch dari Comrades menghadirkan gaya klasik yang tidak pernah ketinggalan zaman. Bodinya berwarna emas yang elegan berpadu dengan dial putih bersih, angka Arab hitam yang tegas, dan garis menit yang rapi sehingga jam ini mudah dibaca sekilas sekaligus terlihat berkelas.",
      "Tali kulit berwarna cokelat dengan jahitan kontras memberi kesan hangat dan vintage yang autentik. Jam tangan ini cocok dipakai ke acara formal, ke kantor, maupun untuk tampilan kasual sehari-hari. Padukan dengan kemeja, blazer, atau sweater agar penampilanmu terasa lebih rapi dan berkarakter."
    ]
  },
  "essential-cap": {
    "name": "Essential Cap",
    "price": "Rp 79.000",
    "stock": 15,
    "image": "../Assets/Essential%20Cap.jpg",
    "desc": [
      "Essential Cap adalah topi polos berwarna hitam yang wajib ada di koleksimu. Dibuat dari bahan katun twill yang nyaman di kulit, permukaannya bertekstur halus dan tampilannya bersih, sehingga mudah dipadukan dengan hampir semua warna pakaian.",
      "Bordir kecil berwarna putih di bagian depan memberi aksen yang simpel tanpa terlihat berlebihan. Visor melengkung dan model topi yang pas di kepala membuatnya nyaman dipakai seharian. Cocok untuk aktivitas di luar ruangan, olahraga ringan, atau gaya kasual bersama kaos dan celana jeans."
    ]
  },
  "vanguard-watch": {
    "name": "Vanguard Watch",
    "price": "Rp 159.000",
    "stock": 8,
    "image": "../Assets/Vanguard%20Watch.jpg",
    "desc": [
      "Vanguard Watch dirancang untuk kamu yang menyukai tampilan modern dan tegas. Bodi serta rantai berbahan baja tahan karat berwarna perak memberi kesan kokoh sekaligus elegan, didukung mesin automatic. Dial abu-abu dengan efek cahaya halus membuat wajah jam ini tampak hidup dari berbagai sudut.",
      "Penanda jam yang tebal dan jarum yang jelas memudahkan kamu membaca waktu dalam sekilas pandang. Jendela hari dan tanggal di sisi kanan menambah kepraktisan untuk aktivitas harian. Padukan dengan kemeja formal, jas, atau kaos polos untuk tampilan yang tetap tangguh dan percaya diri."
    ]
  },
  "black-glasses": {
    "name": "Black Glasses",
    "price": "Rp 39.000",
    "stock": 30,
    "image": "../Assets/Black%20Glasses.jpg",
    "desc": [
      "Black Glasses dari Comrades menghadirkan kacamata hitam dengan bingkai berbentuk persegi yang tegas dan modern. Bingkai hitam mengkilap dipadukan dengan lensa gelap yang membuat tampilanmu terlihat misterius sekaligus percaya diri.",
      "Kacamata ini cocok untuk gaya kasual sehari-hari, mulai dari nongkrong, jalan-jalan, hingga bepergian di bawah terik matahari. Lensa gelapnya membantu mengurangi silau, sementara gagang yang ramping membuat kacamata tetap nyaman dipakai. Mudah dipadukan dengan kaos, hoodie, maupun jaket untuk tampilan streetwear yang simpel."
    ]
  },
  "yankee-cap": {
    "name": "New York Yankee Cap",
    "price": "Rp 99.000",
    "stock": 24,
    "image": "../Assets/New%20York%20Yankee%20Cap.jpg",
    "desc": [
      "New York Yankees Cap premium dari Comrades, dirancang untuk memberikan perpaduan antara kenyamanan, kualitas, dan gaya ikonik dalam satu produk. Terbuat dari material berkualitas tinggi yang ringan, nyaman digunakan dalam waktu lama, dan tetap mempertahankan bentuknya. Desain klasik dengan logo New York Yankees memberikan karakter sporty dan timeless yang mudah dipadukan dengan berbagai outfit. Dilengkapi dengan struktur cap yang kokoh namun tetap nyaman saat digunakan, serta bagian visor yang membantu melindungi mata dari paparan sinar matahari. Detail jahitan yang rapi dan finishing yang premium membuat cap ini tidak hanya cocok sebagai pelengkap gaya, tetapi juga dapat diandalkan untuk aktivitas sehari-hari. Cocok digunakan untuk aktivitas outdoor, riding, hangout, traveling, maupun gaya kasual sehari-hari. Padukan dengan kaos, hoodie, jaket, atau outfit streetwear favoritmu untuk menciptakan tampilan yang effortless dan tetap stylish. New York Yankees Cap dari Comrades adalah pilihan tepat bagi kamu yang menyukai aksesoris dengan desain klasik, versatile, dan memiliki karakter kuat."
    ]
  }
};

const DEFAULT_PRODUCT = "yankee-cap";

function renderProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const requested = params.get("product");
  const id = productsData[requested] ? requested : DEFAULT_PRODUCT;
  const data = productsData[id];

  document.title = "Comrades – " + data.name;

  const img = document.getElementById("prod-img");
  img.src = data.image;
  img.alt = data.name;

  document.getElementById("product-name").textContent = data.name;
  document.getElementById("prod-price").textContent = data.price;

  const stock = document.getElementById("stock");
  stock.textContent = "Stok Tersedia : " + data.stock;
  stock.dataset.stock = data.stock;

  const descBox = document.getElementById("prod-desc");
  descBox.innerHTML = "";
  data.desc.forEach(function (text) {
    const p = document.createElement("p");
    p.textContent = text;
    descBox.appendChild(p);
  });
}

renderProductDetail();
