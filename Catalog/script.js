<script>
  const productsData = {
    "heritage-watch": {
      name: "Heritage Watch",
      price: "Rp 249.000",
      stock: "12",
      image: "Heritage Watch.jpg",
      desc: "Jam tangan klasik Heritage dari Comrades dengan desain elegan dan mekanisme presisi tinggi..."
    },
    "essential-cap": {
      name: "Essential Cap",
      price: "Rp 79.000",
      stock: "15",
      image: "Essential Cap.jpg",
      desc: "Essential Cap polos dengan bahan katun twill pilihan berkualitas tinggi..."
    },
    "vanguard-watch": {
      name: "Vanguard Watch",
      price: "Rp 159.000",
      stock: "8",
      image: "Vanguard Watch.jpg",
      desc: "Vanguard Watch memadukan gaya modern dan ketahanan tangguh untuk menemani aktivitas harianmu..."
    },
    "black-glasses": {
      name: "Black Glasses",
      price: "Rp 39.000",
      stock: "30",
      image: "Black Glasses.jpg",
      desc: "Kacamata hitam dengan bingkai stylish yang memberikan perlindungan optimal dan gaya kasual..."
    },
    "yankee-cap": {
      name: "New York Yankee Cap",
      price: "Rp 99.000",
      stock: "24",
      image: "New York Yankee Cap.jpg",
      desc: "New York Yankees Cap premium dari Comrades, dirancang untuk memberikan kenyamanan dan gaya ikonik..."
    }
  };

  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("product") || "yankee-cap";

  if (productsData[productId]) {
    const data = productsData[productId];
    document.getElementById("page-title").innerText = "Comrades – " + data.name;
    document.getElementById("prod-name").innerText = data.name;
    document.getElementById("prod-price").innerText = data.price;
    document.getElementById("prod-stock").innerText = "Stok Tersedia : " + data.stock;
    document.getElementById("prod-img").src = data.image;
    document.getElementById("prod-img").alt = data.name;
    document.getElementById("prod-desc").innerText = data.desc;
  }
</script>