// --- DATABASE PROFIL AKADEMIS MAHASISWA ---
const dataProfilMahasiswa = {
    nama: "ZUARIYAH",
    nim: "24220386",
    kelas: "Si-4H",
    matkul: "Interaksi Manusia dan Komputer",
    prodi: "Sistem Informasi",
    dosen: "Dewi Maharani S.Kom, M.Kom"
};

// --- DATABASE PRODUK E-COMMERCE (16 PRODUK) ---
const databaseProduk = [
    { id: 1, nama: "Technical Shell Jacket", kategori: "pakaian", harga: "Rp. 1.499.000", gambar: "https://images.unsplash.com/photo-1544441893-675973e31985?w=400&q=80" },
    { id: 2, nama: "Waterproof Cargo Pants", kategori: "pakaian", harga: "Rp. 799.000", gambar: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&q=80" },
    { id: 3, nama: "Windbreaker Running Vest", kategori: "pakaian", harga: "Rp. 549.000", gambar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&q=80" },
    { id: 4, nama: "Merino Wool Thermal Tee", kategori: "pakaian", harga: "Rp. 399.000", gambar: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400&q=80" },
    { id: 5, nama: "Speed Trail Shoes", kategori: "sepatu", harga: "Rp. 2.199.000", gambar: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=400&q=80" },
    { id: 6, nama: "Ultralight Hiking Boots", kategori: "sepatu", harga: "Rp. 2.450.000", gambar: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=400&q=80" },
    { id: 7, nama: "All-Terrain Urban Sneakers", kategori: "sepatu", harga: "Rp. 1.850.000", gambar: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&q=80" },
    { id: 8, nama: "Recovery Outdoor Sandals", kategori: "sepatu", harga: "Rp. 649.000", gambar: "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?w=400&q=80" },
    { id: 9, nama: "Hydropack Backpack 15L", kategori: "tas", harga: "Rp. 899.000", gambar: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80" },
    { id: 10, nama: "Tactical Waistbag", kategori: "tas", harga: "Rp. 450.000", gambar: "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=400&q=80" },
    { id: 13, nama: "Gorpcore Technical Cap", kategori: "aksesoris", harga: "Rp. 349.000", gambar: "https://images.unsplash.com/photo-1508962914676-134849a727f0?w=400&q=80" },
    { id: 14, nama: "Polarized Outdoor Glasses", kategori: "aksesoris", harga: "Rp. 520.000", gambar: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80" },
    { id: 15, nama: "Stainless Thermal Tumbler", kategori: "aksesoris", harga: "Rp. 299.000", gambar: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80" },
    
];

// --- SELEKSI ELEMEN ---
const navHome = document.getElementById('nav-home');
const navProduct = document.getElementById('nav-product');
const navArtikel = document.getElementById('nav-artikel');
const bannerTitle = document.getElementById('banner-title');
const contentTitle = document.getElementById('content-title');
const dynamicArea = document.getElementById('dynamic-content-area');

const modalOverlay = document.getElementById('interactive-modal');
const modalPlaceholder = document.getElementById('modal-content-placeholder');
const closeModalBtn = document.querySelector('.close-modal-btn');

let totalCartItems = 0;

// --- RENDER ENGINE PRODUK ---
function tampilkanProduk(filterKategori = "all") {
    dynamicArea.innerHTML = '<div class="product-grid" id="main-product-grid"></div>';
    const gridElement = document.getElementById('main-product-grid');
    
    const produkTersaring = filterKategori === "all" 
        ? databaseProduk 
        : databaseProduk.filter(p => p.kategori === filterKategori);

    produkTersaring.forEach(produk => {
        const cardHTML = `
            <div class="product-card">
                <div class="product-image"><img src="${produk.gambar}" alt="${produk.nama}"></div>
                <h4 class="product-name">${produk.nama}</h4>
                <button class="add-to-cart-btn" data-id="${produk.id}">Tambah ke Keranjang</button>
                <div class="product-info">
                    <div class="rating"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
                    <p class="price">${produk.harga}</p>
                </div>
            </div>
        `;
        gridElement.innerHTML += cardHTML;
    });
    attachCartEvents();
}
tampilkanProduk("all");

// Filter Kategori
document.querySelectorAll('.category-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.category-link').forEach(l => l.classList.remove('active-cat'));
        link.classList.add('active-cat');
        const kategoriDipilih = link.getAttribute('data-cat');
        contentTitle.innerText = kategoriDipilih === "all" ? "SEMUA PRODUK" : kategoriDipilih.toUpperCase();
        clearActiveStatus();
        navProduct.classList.add('active');
        bannerTitle.innerText = "PRODUCT";
        tampilkanProduk(kategoriDipilih);
    });
});

function attachCartEvents() {
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.onpointerdown = () => {
            totalCartItems++;
            document.getElementById('cart-counter').innerText = totalCartItems;
            alert("✅ Produk berhasil dimasukkan ke dalam keranjang belanja!");
        };
    });
}

function clearActiveStatus() {
    navHome.classList.remove('active');
    navProduct.classList.remove('active');
    navArtikel.classList.remove('active');
}

// --- LOGIKA HALAMAN HOME ---
navHome.addEventListener('click', (e) => {
    e.preventDefault();
    clearActiveStatus();
    navHome.classList.add('active');
    bannerTitle.innerText = "RIAZUA OFFICIAL STORE";
    contentTitle.innerText = "BERANDA UTAMA";
    dynamicArea.innerHTML = `
        <div class="home-wrapper" style="font-family: 'Segoe UI', sans-serif;">
            <div class="hero-banner" style="background: linear-gradient(135deg, #007bff, #00c6ff); color: white; padding: 40px 30px; border-radius: 8px; text-align: center; margin-bottom: 30px;">
                <h2 style="font-size: 28px; margin-bottom: 10px; font-weight: 800;">Jelajahi Petualangan Tanpa Batas</h2>
                <p style="font-size: 15px; margin-bottom: 20px; opacity: 0.9;">Dapatkan koleksi perlengkapan Gorpcore dan Technical Gear terbaik pendukung aktivitas Anda.</p>
                <button class="action-btn" style="width: auto; padding: 12px 30px; background-color: #fff; color: #007bff; border-radius: 25px;" onclick="document.getElementById('nav-product').click()">Mulai Belanja &rarr;</button>
            </div>
            <div class="features-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px;">
                <div style="background: #fff; padding: 20px; border: 1px solid #eef0f5; border-radius: 8px; text-align: center;"><i class="fa-solid fa-truck-fast" style="font-size: 30px; color: #007bff; margin-bottom: 12px;"></i><h4>Gratis Ongkir</h4></div>
                <div style="background: #fff; padding: 20px; border: 1px solid #eef0f5; border-radius: 8px; text-align: center;"><i class="fa-solid fa-shield-halved" style="font-size: 30px; color: #28a745; margin-bottom: 12px;"></i><h4>100% Original</h4></div>
                <div style="background: #fff; padding: 20px; border: 1px solid #eef0f5; border-radius: 8px; text-align: center;"><i class="fa-solid fa-rotate-left" style="font-size: 30px; color: #dc3545; margin-bottom: 12px;"></i><h4>Mudah Retur</h4></div>
            </div>
        </div>
    `;
});

navProduct.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('[data-cat="all"]').click();
});

// --- LOGIKA HALAMAN ARTIKEL ---
navArtikel.addEventListener('click', (e) => {
    e.preventDefault();
    clearActiveStatus();
    navArtikel.classList.add('active');
    bannerTitle.innerText = "RIAZUA JOURNAL & BLOG";
    contentTitle.innerText = "ARTIKEL TERBARU";
    dynamicArea.innerHTML = `
        <div class="blog-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 25px;">
            <div style="background: #fff; border: 1px solid #eef0f5; border-radius: 8px; overflow: hidden; display: flex; flex-direction: column; text-align:left;">
                <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400" style="height: 160px; object-fit: cover;">
                <div style="padding: 20px;">
                    <span style="font-size: 11px; color:#007bff; font-weight:700;">FASHION TREND</span>
                    <h4 style="margin: 10px 0; font-size:16px;">Evolusi Gorpcore: Dari Gunung ke Jalanan Kota</h4>
                    <p style="font-size: 13px; color:#666; line-height:1.5;">Kombinasi fungsional jaket teknis kini mendominasi gaya kasual urban...</p>
                </div>
            </div>
        </div>
    `;
});

// --- POP-UP MODAL ENGINE ---
function openPopup(htmlContent) {
    modalPlaceholder.innerHTML = htmlContent;
    modalOverlay.style.display = 'flex';
}

// Event Klik Pemicu Modal Profil Akademis
document.getElementById('menu-profile').addEventListener('click', (e) => {
    e.preventDefault();
    openPopup(`
        <div class="profile-card-modal">
            <div class="profile-avatar-box">
                <i class="fa-solid fa-user-graduate"></i>
            </div>
            <h3 style="text-align: center; margin-bottom: 15px; font-size: 18px; color: #111;">KARTU IDENTITAS MAHASISWA</h3>
            <table class="profile-details-table">
                <tr><td class="label-data">Nama Lengkap</td><td>: <b>${dataProfilMahasiswa.nama}</b></td></tr>
                <tr><td class="label-data">NIM</td><td>: ${dataProfilMahasiswa.nim}</td></tr>
                <tr><td class="label-data">Kelas</td><td>: ${dataProfilMahasiswa.kelas}</td></tr>
                <tr><td class="label-data">Program Studi</td><td>: ${dataProfilMahasiswa.prodi}</td></tr>
                <tr><td class="label-data">Mata Kuliah</td><td>: ${dataProfilMahasiswa.matkul}</td></tr>
                <tr><td class="label-data">Dosen Pengampu</td><td>: ${dataProfilMahasiswa.dosen}</td></tr>
            </table>
        </div>
    `);
});

document.getElementById('menu-cart').addEventListener('click', () => {
    openPopup(`
        <i class="fa-solid fa-basket-shopping" style="font-size: 40px; color: #28a745; margin-bottom: 15px;"></i>
        <h2>Keranjang Belanja</h2>
        <p style="margin: 15px 0; color: #555;">Saat ini terdapat <b>${totalCartItems} item</b> siap diproses.</p>
        <button class="action-btn" style="background-color: #28a745;" onclick="alert('Melanjutkan ke transaksi...');">Checkout</button>
    `);
});

document.getElementById('menu-telepon').addEventListener('click', () => alert('Menghubungi: +62 812-3456-7890'));
document.getElementById('menu-email').addEventListener('click', () => alert('Mengirim email ke: support@riazuacuy.com'));
document.getElementById('menu-search').addEventListener('click', () => {
    let kw = prompt("Ketik nama produk:");
    if(kw) alert(`Mencari produk: "${kw}"`);
});

closeModalBtn.addEventListener('click', () => modalOverlay.style.display = 'none');
window.addEventListener('click', (e) => { if (e.target === modalOverlay) modalOverlay.style.display = 'none'; });

// --- LOGIKA ENGINE CHATBOT DIALOG ---
const chatbotToggle = document.getElementById('chatbot-toggle');
const chatbotWindow = document.getElementById('chatbot-window');
const chatbotClose = document.getElementById('chatbot-close');
const chatbotInput = document.getElementById('chatbot-input');
const chatbotSend = document.getElementById('chatbot-send');
const chatbotMessages = document.getElementById('chatbot-messages');

// Buka - Tutup Chatbox
chatbotToggle.addEventListener('click', () => {
    chatbotWindow.style.display = chatbotWindow.style.display === 'flex' ? 'none' : 'flex';
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
});
chatbotClose.addEventListener('click', () => chatbotWindow.style.display = 'none');

// Kirim Pesan Obrolan
function kirimPesanUser() {
    const teksPesan = chatbotInput.value.trim();
    if (teksPesan === "") return;

    // 1. Render pesan user ke layar chat
    chatbotMessages.innerHTML += `<div class="msg-bubble user-msg">${teksPesan}</div>`;
    chatbotInput.value = "";
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    // 2. Balasan otomatis simulasi bot (Simulasi delay 600ms)
    setTimeout(() => {
        let balasanBot = "Maaf, saya kurang memahami pertanyaan Anda. Hubungi menu telepon bantuan di atas untuk respon langsung dari tim administrasi.";
        const keyword = teksPesan.toLowerCase();

        if (keyword.includes('halo') || keyword.includes('hai')) {
            balasanBot = "Halo! Ada yang bisa saya bantu terkait produk outdoor atau informasi tugas web ini?";
        } else if (keyword.includes('produk') || keyword.includes('beli')) {
            balasanBot = "Anda bisa menjelajahi menu 'PRODUCT' di bar atas atau menyaringnya lewat menu sidebar kategori pakaian, sepatu, dan tas.";
        } else if (keyword.includes('profil') || keyword.includes('mahasiswa') || keyword.includes('nim')) {
            balasanBot = `Tentu! Berikut sekilas data saya:\nNama: ${dataProfilMahasiswa.nama}\nNIM: ${dataProfilMahasiswa.nim}\nProdi: ${dataProfilMahasiswa.prodi}. Klik tombol 'PROFIL SAYA' di pojok kanan atas untuk melihat detail lengkapnya.`;
        } else if (keyword.includes('harga') || keyword.includes('ongkir')) {
            balasanBot = "Seluruh produk kami tertera harga pas di bawah nama produk, dan kami menyediakan promo Gratis Ongkir untuk bulan ini!";
        }

        chatbotMessages.innerHTML += `<div class="msg-bubble bot-msg">${balasanBot.replace(/\n/g, '<br>')}</div>`;
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }, 600);
}

chatbotSend.addEventListener('click', kirimPesanUser);
chatbotInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') kirimPesanUser(); });