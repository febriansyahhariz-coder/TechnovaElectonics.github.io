// 1. DATA MANAGEMENT (LOCAL STORAGE)
// Menambahkan data Acer Nitro V, Axioo Pongo, dan Lenovo Legion ke daftar awal
let laptops = JSON.parse(localStorage.getItem('stokLaptop')) || [
    { 
        nama: "Acer Nitro V ANV15-51", 
        harga: "Rp 11.000.000", 
        Spek: "RTX 4050, 16GB RAM, 1TB SSD, i5-13420H", 
        img: "Acer Nitro V ANV15-51 Gaming Laptop ( RTX 4050 _ 16GB ram _ 1TB SSD _ 13th Gen Core i5-13420H ) launched in India _ Tech Stories India.jpg" 
    },
    { 
        nama: "Axioo PONGO 725 V2", 
        harga: "Rp 9.500.000", 
        Spek: "RTX 2050 4GB, i7-13620H, 16GB RAM, 1TB SSD", 
        img: "Laptop GAMING Axioo PONGO 725 V2 RTX 2050 4GB i7-13620H RAM 16GB SSD 1TB 15_6 inch 144Hz W11 PRO.jpg" 
    },
    { 
        nama: "Lenovo Legion Pro 7", 
        harga: "Rp 11.500.000", 
        Spek: "Intel Core Ultra 9, 64GB RAM, 2TB SSD, RTX 5080", 
        img: "LENOVO - Portátil Gaming Lenovo Legion Pro 7 16IAX10H, Intel Core Ultra 9-275HX, 64GB, 2TB SSD, Nvidia GeForce RTX 5080 16GB, 16.jpg" 
    },
    { 
        nama: "Lenovo Thinkpad X280", 
        harga: "Rp 3.500.000", 
        Spek: "i5 Gen 8, RAM 8GB, SSD 256GB", 
        img: "Laptop Lenovo Thinkpad X280 Intel Core i5 Ram 16GB 512GB SSD 12_5 Win10 + Office.jpg" 
    },
    { 
        nama: "Macbook Air M1", 
        harga: "Rp 9.800.000", 
        Spek: "Chip M1, RAM 8GB, SSD 256GB", 
        img: "Macbook Air M1.jpg" 
    },
    { 
        nama: "Asus ROG Strix", 
        harga: "Rp 11.500.000", 
        Spek: "Ryzen 7, RTX 3050, 144Hz", 
        img: "Asus ROG Strix.jpg" 
    },
    { 
        nama: "Asus Vivobook 14", 
        harga: "Rp 5.200.000", 
        Spek: "Ryzen 3, RAM 8GB, SSD 512GB", 
        img: "ASUS Vivobook 15 Thin and Light Laptop, Core i5-12500H 12th Gen.jpg" 
    },
    { 
        nama: "Acer Aspire 5", 
        harga: "Rp 4.800.000", 
        Spek: "i3 Gen 11, RAM 8GB, SSD 256GB", 
        img: "Acer Aspire 5 A514 Core i3 gen 11 RAM 8GB SSD 512GB Nvidia MX350 2GB New.jpg" 
    },
    { 
        nama: "MSI Bravo 15", 
        harga: "Rp 8.900.000", 
        Spek: "Ryzen 5, RX6500M, RAM 16GB", 
        img: "Laptop Gaming MSI Bravo 15 B5DD Ryzen 7 5800H RAM 16 GB_SSD 512 GB Radeon RX 5500M 15”FHD IPS Normal.jpg" 
    },
    { 
        nama: "Acer Swift 3", 
        harga: "Rp 6.500.000", 
        Spek: "i5 Gen 11, RAM 16GB, IPS Panel", 
        img: "Acer Swift 3.jpg" 
    }
];

// 2. TAMPILKAN KATALOG DENGAN FITUR BOOKING WA
function displayLaptops(data) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = ''; 
    
    if (data.length === 0) {
        grid.innerHTML = `<p style="color: white; text-align: center; grid-column: 1/-1;">Laptop tidak ditemukan...</p>`;
        return;
    }

    data.forEach((laptop) => {
        grid.innerHTML += `
            <div class="card" style="display: block; opacity: 1;">
                <img src="${laptop.img}" alt="${laptop.nama}" style="width: 100%; height: 180px; object-fit: cover; border-radius: 10px; display: block;">
                <div style="padding-top: 15px;">
                    <h3>${laptop.nama}</h3>
                    <p style="font-size: 0.9rem; color: #94a3b8; margin: 5px 0;">${laptop.Spek}</p>
                    <p class="price" style="color: #ffb100; font-weight: bold; font-size: 1.3rem;">${laptop.harga}</p>
                    
                    <button class="btn-login" 
                            onclick="pesanLewatWA('${laptop.nama}', '${laptop.harga}')"
                            style="width: 100%; margin-top: 10px; background: transparent; border: 2px solid #ffb100; color: #ffb100; cursor: pointer;">
                        Beli Sekarang
                    </button>
                </div>
            </div>
        `;
    });
}

// 3. SISTEM LOGIN & LOGOUT ADMIN
function prosesLogin(event) {
    event.preventDefault(); 
    const user = document.querySelector('#loginModal input[type="text"]').value;
    const pass = document.querySelector('#loginModal input[type="password"]').value;

    if (user === "admin" && pass === "12345") {
        alert("Login Berhasil!");
        document.getElementById('adminSection').style.display = 'block';
        document.querySelector('.navbar .btn-login').style.display = 'none';
        closeModal();
    } else {
        alert("Username atau Password salah!");
    }
}

function logout() {
    document.getElementById('adminSection').style.display = 'none';
    document.querySelector('.navbar .btn-login').style.display = 'block';
    alert("Anda telah keluar.");
}

// 4. TAMBAH DATA LAPTOP (ADMIN ONLY)
function tambahLaptop() {
    const nama = document.getElementById('inputNama').value;
    const harga = document.getElementById('inputHarga').value;
    const spek = document.getElementById('inputSpek').value;
    const imgInput = document.getElementById('inputGambar').value;
    
    const img = imgInput || "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=400";

    if(nama && harga && spek) {
        const laptopBaru = { nama, harga, Spek: spek, img };
        laptops.push(laptopBaru); 
        localStorage.setItem('stokLaptop', JSON.stringify(laptops));
        displayLaptops(laptops);
        alert("Berhasil menambah katalog!");
        clearForm();
    } else {
        alert("Mohon isi data dengan lengkap!");
    }
}

// 5. FITUR PENCARIAN
function searchLaptop() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = laptops.filter(laptop => 
        laptop.nama.toLowerCase().includes(query)
    );
    displayLaptops(filtered);
}

// 6. MODAL & FORM HELPERS
function openModal() { document.getElementById('loginModal').style.display = 'block'; }
function closeModal() { document.getElementById('loginModal').style.display = 'none'; }

window.onclick = function(event) {
    let modal = document.getElementById('loginModal');
    if (event.target == modal) { modal.style.display = "none"; }
}

function clearForm() {
    document.getElementById('inputNama').value = '';
    document.getElementById('inputHarga').value = '';
    document.getElementById('inputSpek').value = '';
    document.getElementById('inputGambar').value = '';
}

// 7. FUNGSIONALITAS PEMBOOKINGAN VIA WHATSAPP
function pesanLewatWA(namaLaptop, hargaLaptop) {
    const nomorWA = "6282261610729"; 
    const pesan = `Halo Technova Electronics, saya ingin memesan laptop berikut:\n\n` +
                  `*Produk:* ${namaLaptop}\n` +
                  `*Harga:* ${hargaLaptop}\n\n` +
                  `Apakah unit ini masih tersedia?`;
    
    const urlWA = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;
    window.open(urlWA, '_blank');
}

// INISIALISASI
displayLaptops(laptops);