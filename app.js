// ==========================================
// DAFTAR 20 NISN & PASSWORD SISWA (HARDCODED)
// ==========================================
const VALID_BUYERS = [
    { nisn: "0012345601", password: "123", name: "Ahmad Rizky" },
    { nisn: "0012345602", password: "123", name: "Amanda Putri" },
    { nisn: "0012345603", password: "123", name: "Bagus Setiawan" },
    { nisn: "0012345604", password: "123", name: "Bima Pratama" },
    { nisn: "0012345605", password: "123", name: "Citra Lestari" },
    { nisn: "0012345606", password: "123", name: "Dewi Anggraini" },
    { nisn: "0012345607", password: "123", name: "Dika Kurniawan" },
    { nisn: "0012345608", password: "123", name: "Eka Rahmawati" },
    { nisn: "0012345609", password: "123", name: "Fajar Nugraha" },
    { nisn: "0012345610", password: "123", name: "Farhan Syahputra" },
    { nisn: "0012345611", password: "123", name: "Gita Salsabila" },
    { nisn: "0012345612", password: "123", name: "Hadi Kusuma" },
    { nisn: "0012345613", password: "123", name: "Indah Permata" },
    { nisn: "0012345614", password: "123", name: "Kevin Sanjaya" },
    { nisn: "0012345615", password: "123", name: "Larasati Suci" },
    { nisn: "0012345616", password: "123", name: "Muhammad Fikri" },
    { nisn: "0012345617", password: "123", name: "Nabila Aulia" },
    { nisn: "0012345618", password: "123", name: "Rian Hidayat" },
    { nisn: "0012345619", password: "123", name: "Siti Nurhaliza" },
    { nisn: "0012345620", password: "123", name: "Yusuf Prasetyo" }
];

// DAFTAR AKUN PENJUAL
const VALID_SELLERS = [
    { storeName: "Kantin Bu Siti", password: "123" },
    { storeName: "Kantin Pak Joko", password: "123" },
    { storeName: "Kantin Bu Ani", password: "123" }
];

const state = {
    currentUser: null,
    products: [
        { id: 1, store: 'Kantin Bu Siti', name: 'Ayam Geprek Sambal Ijo', price: 12000, stock: 5, category: 'makanan', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&auto=format&fit=crop&q=80' },
        { id: 2, store: 'Kantin Bu Siti', name: 'Mie Ayam Bakso Special', price: 13000, stock: 10, category: 'makanan', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&auto=format&fit=crop&q=80' },
        { id: 6, store: 'Kantin Bu Siti', name: 'Roti Bakar Cokelat Keju', price: 8000, stock: 10, category: 'camilan', image: 'https://images.unsplash.com/photo-1584776296944-ab6fb57b0bdd?w=400&auto=format&fit=crop&q=80' },
        { id: 9, store: 'Kantin Bu Siti', name: 'Es Teh Manis Jumbo', price: 4000, stock: 30, category: 'minuman', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&auto=format&fit=crop&q=80' },
        { id: 3, store: 'Kantin Pak Joko', name: 'Nasi Goreng Telur Spesial', price: 11000, stock: 8, category: 'makanan', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&auto=format&fit=crop&q=80' },
        { id: 4, store: 'Kantin Pak Joko', name: 'Soto Ayam Lamongan + Nasi', price: 12000, stock: 12, category: 'makanan', image: 'https://images.unsplash.com/photo-1572656631137-7935297eff55?w=400&auto=format&fit=crop&q=80' },
        { id: 7, store: 'Kantin Pak Joko', name: 'Kentang Goreng (French Fries)', price: 7000, stock: 15, category: 'camilan', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&auto=format&fit=crop&q=80' },
        { id: 10, store: 'Kantin Pak Joko', name: 'Es Jeruk Peras Segar', price: 5000, stock: 25, category: 'minuman', image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&auto=format&fit=crop&q=80' },
        { id: 5, store: 'Kantin Bu Ani', name: 'Nasi Uduk Komplit Ayam Suwir', price: 10000, stock: 3, category: 'makanan', image: 'https://images.unsplash.com/photo-1630409351241-e90e7f5e434d?w=400&auto=format&fit=crop&q=80' },
        { id: 8, store: 'Kantin Bu Ani', name: 'Pisang Cokelat Lumer (Piscok)', price: 5000, stock: 20, category: 'camilan', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&auto=format&fit=crop&q=80' },
        { id: 11, store: 'Kantin Bu Ani', name: 'Es Matcha Latte', price: 8000, stock: 12, category: 'minuman', image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&auto=format&fit=crop&q=80' },
        { id: 12, store: 'Kantin Bu Ani', name: 'Susu UHT Cokelat 250ml', price: 6000, stock: 18, category: 'minuman', image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&auto=format&fit=crop&q=80' }
    ],
    cart: [],
    notifications: [],
    orders: [
        {
            id: '#A127',
            buyerName: 'Ahmad Rizky',
            session: 'Istirahat 1 (09.40 - 10.00)',
            items: [
                { id: 1, store: 'Kantin Bu Siti', name: 'Ayam Geprek Sambal Ijo', price: 12000, qty: 1, note: 'Sambalnya dipisah ya bu' },
                { id: 9, store: 'Kantin Bu Siti', name: 'Es Teh Manis Jumbo', price: 4000, qty: 1, note: 'Esnya dikit aja' }
            ],
            total: 16000,
            status: 'Sedang Disiapkan',
            time: '09:15'
        }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    initTimer();
    renderProducts();
    renderCart();
    renderActiveOrders();
    renderSellerDashboard();
});

function showSection(sectionId) {
    ['login-view', 'student-view', 'seller-view'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
    });
    
    const targetEl = document.getElementById(sectionId);
    if (targetEl) targetEl.classList.remove('hidden');

    const userBar = document.getElementById('user-bar');
    if (state.currentUser) {
        if (userBar) userBar.classList.remove('hidden');
        const nameDisplay = document.getElementById('user-name-display');
        const roleDisplay = document.getElementById('user-role-display');
        
        if (nameDisplay) nameDisplay.innerText = state.currentUser.name;
        if (roleDisplay) roleDisplay.innerText = state.currentUser.role === 'buyer' ? 'Pembeli (Siswa)' : `Penjual (${state.currentUser.name})`;

        const notifBtn = document.getElementById('buyer-notif-btn');
        if (notifBtn) {
            if (state.currentUser.role === 'buyer') notifBtn.classList.remove('hidden');
            else notifBtn.classList.add('hidden');
        }
    } else {
        if (userBar) userBar.classList.add('hidden');
    }
}

function switchLoginRole(role) {
    const tabBuyer = document.getElementById('tab-buyer');
    const tabSeller = document.getElementById('tab-seller');
    const formBuyer = document.getElementById('form-buyer');
    const formSeller = document.getElementById('form-seller');

    if (role === 'buyer') {
        tabBuyer.className = 'py-2 text-sm font-semibold rounded-lg transition bg-white text-indigo-600 shadow-sm';
        tabSeller.className = 'py-2 text-sm font-semibold rounded-lg transition text-slate-600 hover:text-slate-900';
        formBuyer.classList.remove('hidden');
        formSeller.classList.add('hidden');
    } else {
        tabSeller.className = 'py-2 text-sm font-semibold rounded-lg transition bg-white text-amber-600 shadow-sm';
        tabBuyer.className = 'py-2 text-sm font-semibold rounded-lg transition text-slate-600 hover:text-slate-900';
        formSeller.classList.remove('hidden');
        formBuyer.classList.add('hidden');
    }
}

function loginBuyer(e) {
    e.preventDefault();
    const nisnInput = document.getElementById('buyer-nisn');
    const passInput = document.getElementById('buyer-password');

    const nisn = nisnInput ? nisnInput.value.trim() : '';
    const pass = passInput ? passInput.value.trim() : '';

    if (!nisn || !pass) return alert('Silakan isi NISN dan Password.');

    const foundStudent = VALID_BUYERS.find(s => s.nisn === nisn && s.password === pass);
    if (!foundStudent) return alert('NISN atau Password salah!\nContoh:\nNISN: 0012345601\nPassword: 123');

    state.currentUser = { name: foundStudent.name, nisn: foundStudent.nisn, role: 'buyer' };
    showSection('student-view');
    renderActiveOrders();
    updateNotifBadge();
}

function loginSeller(e) {
    e.preventDefault();
    const userInput = document.getElementById('seller-username');
    const passInput = document.getElementById('seller-password');

    const storeName = userInput ? userInput.value.trim() : '';
    const pass = passInput ? passInput.value.trim() : '';

    if (!storeName || !pass) return alert('Lengkapi Nama Kantin dan Password.');

    const foundSeller = VALID_SELLERS.find(s => s.storeName.toLowerCase() === storeName.toLowerCase() && s.password === pass);
    if (!foundSeller) {
        return alert('Nama Kantin atau Password salah!\nDaftar Kantin Terdaftar:\n- Kantin Bu Siti (Pass: 123)\n- Kantin Pak Joko (Pass: 123)\n- Kantin Bu Ani (Pass: 123)');
    }

    state.currentUser = { name: foundSeller.storeName, role: 'seller' };
    renderSellerDashboard();
    showSection('seller-view');
}

function logout() {
    state.currentUser = null;
    state.cart = [];
    renderCart();
    showSection('login-view');
}

function renderProducts() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const searchTerm = document.getElementById('search-input')?.value.toLowerCase() || '';
    const category = document.getElementById('category-filter')?.value || 'all';

    const filtered = state.products.filter(p => {
        return p.name.toLowerCase().includes(searchTerm) && (category === 'all' || p.category === category);
    });

    filtered.forEach(p => {
        const isLowStock = p.stock > 0 && p.stock <= 5;
        const isOutOfStock = p.stock <= 0;

        const card = document.createElement('div');
        card.className = 'bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition';
        card.innerHTML = `
            <div>
                <div class="relative h-36 bg-slate-100 overflow-hidden">
                    <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover">
                    <span class="absolute top-2 right-2 bg-indigo-900/80 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-lg shadow">${p.store}</span>
                    ${isLowStock ? `<span class="absolute top-2 left-2 bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">⚠️ Sisa ${p.stock}</span>` : ''}
                    ${isOutOfStock ? `<span class="absolute top-2 left-2 bg-rose-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">Habis</span>` : ''}
                </div>
                <div class="p-3.5">
                    <h4 class="font-bold text-slate-800 text-sm">${p.name}</h4>
                    <p class="text-xs text-indigo-600 font-bold mt-1">Rp${p.price.toLocaleString('id-ID')}</p>
                </div>
            </div>
            <div class="px-3.5 pb-3.5">
                <button onclick="addToCart(${p.id})" ${isOutOfStock ? 'disabled' : ''} class="w-full py-2 px-3 rounded-xl font-semibold text-xs ${isOutOfStock ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white transition'}">
                    ${isOutOfStock ? 'Stok Habis' : 'Pesan Sekarang'}
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterMenu() { renderProducts(); }

function addToCart(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product || product.stock <= 0) return;

    const cartItem = state.cart.find(item => item.productId === productId);
    if (cartItem) {
        if (cartItem.qty + 1 > product.stock) return alert('Stok tidak mencukupi!');
        cartItem.qty++;
    } else {
        state.cart.push({ productId, qty: 1, note: '' });
    }
    renderCart();
}

function updateCartQty(productId, delta) {
    const index = state.cart.findIndex(item => item.productId === productId);
    if (index === -1) return;

    const product = state.products.find(p => p.id === productId);
    const newQty = state.cart[index].qty + delta;

    if (newQty > product.stock) return alert('Stok tidak mencukupi!');
    if (newQty <= 0) state.cart.splice(index, 1);
    else state.cart[index].qty = newQty;

    renderCart();
}

// UPDATE CATATAN KHUSUS DI KERANJANG
function updateCartNote(productId, noteValue) {
    const cartItem = state.cart.find(item => item.productId === productId);
    if (cartItem) {
        cartItem.note = noteValue;
    }
}

function renderCart() {
    const container = document.getElementById('cart-items-container');
    const summary = document.getElementById('cart-summary');
    if (!container) return;
    container.innerHTML = '';

    if (state.cart.length === 0) {
        container.innerHTML = `<p class="text-center py-6 text-slate-400 text-xs">Keranjang masih kosong</p>`;
        if (summary) summary.classList.add('hidden');
        return;
    }

    if (summary) summary.classList.remove('hidden');
    let totalCount = 0;
    let totalPrice = 0;

    state.cart.forEach(item => {
        const product = state.products.find(p => p.id === item.productId);
        if (!product) return;

        const subtotal = product.price * item.qty;
        totalCount += item.qty;
        totalPrice += subtotal;

        container.innerHTML += `
            <div class="bg-slate-50 p-2.5 rounded-xl border border-slate-100 space-y-2">
                <div class="flex items-center justify-between text-xs">
                    <div class="flex-grow pr-2">
                        <p class="font-semibold text-slate-800">${product.name}</p>
                        <p class="text-indigo-600 font-medium text-[10px]">${product.store}</p>
                        <p class="text-slate-500 text-[10px]">Rp${product.price.toLocaleString('id-ID')}</p>
                    </div>
                    <div class="flex items-center space-x-2">
                        <div class="flex items-center border rounded-lg bg-white">
                            <button onclick="updateCartQty(${product.id}, -1)" class="px-2 py-0.5 font-bold">-</button>
                            <span class="px-2 font-bold">${item.qty}</span>
                            <button onclick="updateCartQty(${product.id}, 1)" class="px-2 py-0.5 font-bold">+</button>
                        </div>
                        <span class="font-bold text-indigo-600 min-w-[50px] text-right">Rp${subtotal.toLocaleString('id-ID')}</span>
                    </div>
                </div>
                <!-- INPUT CATATAN KHUSUS -->
                <div class="pt-1">
                    <input type="text" value="${item.note || ''}" onchange="updateCartNote(${product.id}, this.value)" placeholder="✏️ Catatan khusus (contoh: pedas, es dikit)..." class="w-full bg-white text-[11px] px-2.5 py-1 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-400">
                </div>
            </div>
        `;
    });

    const countElem = document.getElementById('cart-total-count');
    const priceElem = document.getElementById('cart-total-price');
    if (countElem) countElem.innerText = totalCount;
    if (priceElem) priceElem.innerText = `Rp${totalPrice.toLocaleString('id-ID')}`;
}

function openCheckoutModal() {
    if (state.cart.length === 0) return;

    const selectedSessionElem = document.querySelector('input[name="break-session"]:checked');
    const selectedSession = selectedSessionElem ? selectedSessionElem.value : 'Istirahat 1';
    
    let total = 0;
    state.cart.forEach(item => {
        const p = state.products.find(x => x.id === item.productId);
        if (p) total += p.price * item.qty;
    });

    document.getElementById('qris-target-session').innerText = selectedSession;
    document.getElementById('qris-total-amount').innerText = `Rp${total.toLocaleString('id-ID')}`;
    document.getElementById('qris-modal').classList.remove('hidden');
}

function closeQrisModal() {
    document.getElementById('qris-modal').classList.add('hidden');
}

function confirmPaymentSimulated() {
    if (!state.currentUser) return;

    const selectedSessionElem = document.querySelector('input[name="break-session"]:checked');
    const selectedSession = selectedSessionElem ? selectedSessionElem.value : 'Istirahat 1';
    
    let total = 0;
    const items = [];

    state.cart.forEach(cartItem => {
        const product = state.products.find(p => p.id === cartItem.productId);
        if (product) {
            product.stock -= cartItem.qty;
            total += product.price * cartItem.qty;
            items.push({ 
                id: product.id, 
                store: product.store, 
                name: product.name, 
                price: product.price, 
                qty: cartItem.qty,
                note: cartItem.note || '' // SIMPAN CATATAN KHUSUS
            });
        }
    });

    const newOrderCode = '#A' + Math.floor(100 + Math.random() * 900);
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newOrder = {
        id: newOrderCode,
        buyerName: state.currentUser.name,
        session: selectedSession,
        items: items,
        total: total,
        status: 'Pembayaran Berhasil',
        time: timeStr
    };

    state.orders.unshift(newOrder);
    state.cart = [];

    closeQrisModal();
    renderProducts();
    renderCart();
    renderActiveOrders();
    renderSellerDashboard();

    alert(`Pembayaran Berhasil!\nKode Pesanan: ${newOrderCode}`);
}

// RENDER PESANAN AKTIF & RIWAYAT PEMESANAN SISWA
function renderActiveOrders() {
    const activeContainer = document.getElementById('active-orders-list');
    const historyContainer = document.getElementById('history-orders-list');

    if (!activeContainer || !state.currentUser) return;
    
    activeContainer.innerHTML = '';
    if (historyContainer) historyContainer.innerHTML = '';

    const myOrders = state.orders.filter(o => o.buyerName === state.currentUser.name);
    const activeOrders = myOrders.filter(o => o.status !== 'Selesai');
    const historyOrders = myOrders.filter(o => o.status === 'Selesai');

    if (activeOrders.length === 0) {
        activeContainer.innerHTML = `<p class="text-center text-xs text-slate-400 py-4">Belum ada pesanan aktif.</p>`;
    } else {
        activeOrders.forEach(o => {
            let statusBadgeClass = 'bg-amber-100 text-amber-700';
            if (o.status === 'Sedang Disiapkan') statusBadgeClass = 'bg-blue-100 text-blue-700';
            if (o.status === 'Siap Diambil') statusBadgeClass = 'bg-emerald-100 text-emerald-700 font-bold animate-pulse';

            const isReady = o.status === 'Siap Diambil';

            activeContainer.innerHTML += `
                <div class="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs space-y-2">
                    <div class="flex justify-between items-center">
                        <span class="font-black text-indigo-600 text-sm">${o.id}</span>
                        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${statusBadgeClass}">${o.status}</span>
                    </div>
                    <p class="text-[11px] font-semibold text-amber-600"><i class="fa-solid fa-clock mr-1"></i> ${o.session}</p>
                    <div class="space-y-1">
                        ${o.items.map(i => `
                            <p class="text-slate-600 text-[11px]">
                                <strong>[${i.store}]</strong>${i.name} (x${i.qty})${i.note ? `<br><span class="text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 text-[10px]"><i class="fa-solid fa-pen mr-1"></i>${i.note}</span>` : ''}
                            </p>
                        `).join('')}
                    </div>
                    <div class="flex justify-between items-center pt-2 border-t border-slate-200">
                        <span class="font-bold text-slate-800">Rp${o.total.toLocaleString('id-ID')}</span>
                        <div class="flex items-center space-x-1.5">
                            <button onclick="showTicketModal('${o.id}')" class="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-2.5 py-1 rounded-lg text-[10px]">
                                <i class="fa-solid fa-qrcode mr-1"></i> QR
                            </button>
                            ${isReady ? `
                                <button onclick="completeOrderBuyer('${o.id}')" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-2.5 py-1 rounded-lg text-[10px] shadow-sm animate-bounce">
                                    <i class="fa-solid fa-circle-check mr-1"></i> Selesai & Ambil
                                </button>
                            ` : ''}
                        </div>
                    </div>
                </div>
            `;
        });
    }

    if (historyContainer) {
        if (historyOrders.length === 0) {
            historyContainer.innerHTML = `<p class="text-center text-xs text-slate-400 py-4">Belum ada riwayat pesanan.</p>`;
        } else {
            historyOrders.forEach(o => {
                historyContainer.innerHTML += `
                    <div class="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs space-y-1.5 opacity-80 hover:opacity-100 transition">
                        <div class="flex justify-between items-center">
                            <span class="font-bold text-slate-700 text-xs">${o.id}</span>
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 text-slate-600"><i class="fa-solid fa-check-double mr-1"></i> Selesai</span>
                        </div>
                        <p class="text-[10px] text-slate-500">${o.time} WIB • ${o.session}</p>
                        <p class="text-slate-600 text-[11px]">${o.items.map(i => `${i.name} (x${i.qty})`).join(', ')}</p>
                        <div class="flex justify-between items-center pt-1 border-t border-slate-200 font-bold text-slate-700">
                            <span>Total</span>
                            <span>Rp${o.total.toLocaleString('id-ID')}</span>
                        </div>
                    </div>
                `;
            });
        }
    }
}

function completeOrderBuyer(orderId) {
    const order = state.orders.find(o => o.id === orderId);
    if (order) {
        order.status = 'Selesai';
        renderActiveOrders();
        renderSellerDashboard();
        alert(`Pesanan ${order.id} telah diselesaikan dan dipindahkan ke Riwayat Pemesanan!`);
    }
}

function showTicketModal(orderId) {
    const order = state.orders.find(o => o.id === orderId);
    if (!order) return;

    document.getElementById('ticket-code').innerText = order.id;
    document.getElementById('ticket-buyer').innerText = `Pemesan: ${order.buyerName} • ${order.time} WIB`;
    document.getElementById('ticket-session').innerText = `Pengambilan: ${order.session}`;

    const itemsContainer = document.getElementById('ticket-items-list');
    itemsContainer.innerHTML = '';
    order.items.forEach(i => {
        itemsContainer.innerHTML += `
            <div class="py-1 border-b border-slate-100">
                <div class="flex justify-between">
                    <span><strong>[${i.store}]</strong> ${i.name} x${i.qty}</span>
                    <span class="font-semibold">Rp${(i.price * i.qty).toLocaleString('id-ID')}</span>
                </div>
                ${i.note ? `<p class="text-[10px] text-amber-700 bg-amber-50 px-1 py-0.5 rounded mt-0.5">✏️ ${i.note}</p>` : ''}
            </div>
        `;
    });

    const qrContainer = document.getElementById('qrcode-display');
    qrContainer.innerHTML = '';
    if (typeof QRCode !== 'undefined') {
        new QRCode(qrContainer, {
            text: `KANTINKU_TICKET_${order.id}_${order.buyerName}`,
            width: 128,
            height: 128
        });
    }

    document.getElementById('ticket-modal').classList.remove('hidden');
}

function closeTicketModal() { document.getElementById('ticket-modal').classList.add('hidden'); }

function renderSellerDashboard() {
    const container = document.getElementById('seller-orders-container');
    if (!container || !state.currentUser || state.currentUser.role !== 'seller') return;
    container.innerHTML = '';

    const currentStore = state.currentUser.name;

    const storeHeaderTitle = document.getElementById('seller-store-title');
    if (storeHeaderTitle) storeHeaderTitle.innerText = `Dashboard Pesanan - ${currentStore}`;

    let revenue = 0, pendingCount = 0, completedCount = 0;

    const storeOrders = state.orders.filter(o => o.items.some(i => i.store === currentStore));

    storeOrders.forEach(o => {
        if (o.status === 'Selesai') { revenue += o.total; completedCount++; } 
        else { pendingCount++; }
    });

    const revElem = document.getElementById('stat-revenue');
    const pendElem = document.getElementById('stat-pending');
    const compElem = document.getElementById('stat-completed');

    if (revElem) revElem.innerText = `Rp${revenue.toLocaleString('id-ID')}`;
    if (pendElem) pendElem.innerText = pendingCount;
    if (compElem) compElem.innerText = completedCount;

    if (storeOrders.length === 0) {
        container.innerHTML = `<p class="text-center text-slate-400 py-8 text-sm">Belum ada pesanan masuk untuk ${currentStore}.</p>`;
        return;
    }

    storeOrders.forEach(o => {
        let actionBtn = '';
        if (o.status === 'Pembayaran Berhasil') {
            actionBtn = `<button onclick="updateOrderStatus('${o.id}', 'Sedang Disiapkan')" class="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-3 py-1.5 rounded-lg shadow-sm transition">Proses Pesanan</button>`;
        } else if (o.status === 'Sedang Disiapkan') {
            actionBtn = `<button onclick="updateOrderStatus('${o.id}', 'Siap Diambil')" class="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-3 py-1.5 rounded-lg shadow-sm transition"><i class="fa-solid fa-bell mr-1"></i> Tandai Siap Diambil</button>`;
        } else if (o.status === 'Siap Diambil') {
            actionBtn = `<button onclick="updateOrderStatus('${o.id}', 'Selesai')" class="bg-slate-700 hover:bg-slate-800 text-white font-semibold text-xs px-3 py-1.5 rounded-lg shadow-sm transition">Selesaikan Pesanan</button>`;
        } else {
            actionBtn = `<span class="text-xs font-bold text-slate-400"><i class="fa-solid fa-check-double mr-1"></i> Selesai</span>`;
        }

        const filteredItems = o.items.filter(i => i.store === currentStore);

        container.innerHTML += `
            <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div class="space-y-1.5">
                    <div class="flex items-center space-x-2">
                        <span class="font-black text-indigo-600 text-base">${o.id}</span>
                        <span class="text-xs font-semibold bg-white border px-2 py-0.5 rounded-md text-slate-700">${o.buyerName}</span>
                        <span class="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">${o.session}</span>
                    </div>
                    
                    <!-- DISPLAY CATATAN KHUSUS UNTUK PENJUAL -->
                    <div class="space-y-1">
                        ${filteredItems.map(i => `
                            <p class="text-xs text-slate-700">
                                • <strong>${i.name}</strong> (x${i.qty})${i.note ? `<span class="ml-2 bg-amber-100 text-amber-800 border border-amber-300 font-bold px-2 py-0.5 rounded text-[11px]"><i class="fa-solid fa-note-sticky mr-1"></i>${i.note}</span>` : ''}
                            </p>
                        `).join('')}
                    </div>

                    <p class="text-xs font-bold text-slate-800">Total Pesanan Kantin Ini: Rp${filteredItems.reduce((sum, i) => sum + (i.price * i.qty), 0).toLocaleString('id-ID')}</p>
                </div>
                <div class="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-end">
                    <span class="text-xs font-bold px-2.5 py-1 rounded-full border bg-white">${o.status}</span>
                    ${actionBtn}
                </div>
            </div>
        `;
    });
}

function updateOrderStatus(orderId, newStatus) {
    const order = state.orders.find(o => o.id === orderId);
    if (order) {
        order.status = newStatus;
        renderSellerDashboard();
        renderActiveOrders();

        if (newStatus === 'Siap Diambil') {
            triggerReadyNotification(order);
        }
    }
}

// SISTEM NOTIFIKASI
function triggerReadyNotification(order) {
    playNotificationSound();
    showToastNotification(`Pesanan ${order.id} milik ${order.buyerName} sudah SIAP DIGUNAKAN/DIAMBIL!`);

    state.notifications.unshift({
        id: Date.now(),
        orderId: order.id,
        buyerName: order.buyerName,
        message: `Pesanan ${order.id} siap diambil di kantin!`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: false
    });

    updateNotifBadge();

    if (state.currentUser && state.currentUser.role === 'buyer' && state.currentUser.name === order.buyerName) {
        showReadyModal(order);
    }
}

function updateNotifBadge() {
    const badge = document.getElementById('notif-badge');
    if (!badge || !state.currentUser) return;

    const myNotifs = state.notifications.filter(n => n.buyerName === state.currentUser.name && !n.read);
    if (myNotifs.length > 0) {
        badge.innerText = myNotifs.length;
        badge.classList.remove('hidden');
    } else {
        badge.classList.add('hidden');
    }
}

function toggleNotifDropdown() {
    const dropdown = document.getElementById('notif-dropdown');
    if (!dropdown) return;

    dropdown.classList.toggle('hidden');

    if (!dropdown.classList.contains('hidden') && state.currentUser) {
        const container = document.getElementById('notif-list-container');
        if (!container) return;
        container.innerHTML = '';

        const myNotifs = state.notifications.filter(n => n.buyerName === state.currentUser.name);

        if (myNotifs.length === 0) {
            container.innerHTML = `<p class="text-center text-xs text-slate-400 py-4">Belum ada notifikasi.</p>`;
        } else {
            myNotifs.forEach(n => {
                n.read = true;
                container.innerHTML += `
                    <div class="p-2.5 bg-indigo-50/50 rounded-xl border border-indigo-100 text-xs space-y-1">
                        <div class="flex justify-between items-center">
                            <span class="font-bold text-indigo-700"><i class="fa-solid fa-circle-check text-emerald-500 mr-1"></i> Pesanan Siap!</span>
                            <span class="text-[10px] text-slate-400">${n.time}</span>
                        </div>
                        <p class="text-slate-600 text-[11px]">${n.message}</p>
                    </div>
                `;
            });
            updateNotifBadge();
        }
    }
}

function playNotificationSound() {
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        const ctx = new AudioContext();
        const now = ctx.currentTime;
        
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(523.25, now);
        gain1.gain.setValueAtTime(0.3, now);
        gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc1.connect(gain1);
        gain1.connect(ctx.destination);
        osc1.start(now);
        osc1.stop(now + 0.3);

        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(659.25, now + 0.15);
        gain2.gain.setValueAtTime(0.3, now + 0.15);
        gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start(now + 0.15);
        osc2.stop(now + 0.5);
    } catch (e) {
        console.log("Audio not supported or blocked", e);
    }
}

function showReadyModal(order) {
    const modal = document.getElementById('order-ready-modal');
    if (!modal) return;

    document.getElementById('ready-order-code').innerText = order.id;
    document.getElementById('ready-order-session').innerText = order.session;

    const itemsContainer = document.getElementById('ready-order-items');
    if (itemsContainer) {
        itemsContainer.innerHTML = order.items.map(i => `
            <li>
                • <strong>${i.store}:</strong> ${i.name} (x${i.qty})
                ${i.note ? `<br><span class="text-amber-700 font-semibold ml-2">✏️ ${i.note}</span>` : ''}
            </li>
        `).join('');
    }

    const confirmBtn = document.getElementById('ready-modal-confirm-btn');
    if (confirmBtn) {
        confirmBtn.onclick = () => {
            completeOrderBuyer(order.id);
            closeReadyModal();
        };
    }

    modal.classList.remove('hidden');
}

function closeReadyModal() {
    const modal = document.getElementById('order-ready-modal');
    if (modal) modal.classList.add('hidden');
}

function showToastNotification(message) {
    const toast = document.getElementById('toast-notification');
    const toastMsg = document.getElementById('toast-message');
    if (!toast || !toastMsg) return;

    toastMsg.innerText = message;
    toast.classList.remove('hidden');
    toast.classList.add('animate-bounce');

    setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('animate-bounce');
    }, 5000);
}

function toggleAddProductModal() {
    document.getElementById('add-product-modal').classList.toggle('hidden');
}

function addNewProduct(e) {
    e.preventDefault();
    if (!state.currentUser || state.currentUser.role !== 'seller') return;

    const name = document.getElementById('new-prod-name').value.trim();
    const price = parseInt(document.getElementById('new-prod-price').value);
    const stock = parseInt(document.getElementById('new-prod-stock').value);
    const category = document.getElementById('new-prod-cat').value;
    let image = document.getElementById('new-prod-img').value.trim();

    if (!image) {
        if (category === 'makanan') image = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&auto=format&fit=crop&q=80';
        else if (category === 'camilan') image = 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&auto=format&fit=crop&q=80';
        else image = 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&auto=format&fit=crop&q=80';
    }

    state.products.push({ 
        id: Date.now(), 
        store: state.currentUser.name, 
        name, 
        price, 
        stock, 
        category, 
        image 
    });

    toggleAddProductModal();
    renderProducts();
    e.target.reset();
    alert('Menu baru berhasil ditambahkan!');
}

function initTimer() {
    function updateTimer() {
        const now = new Date();
        const break1 = new Date();
        break1.setHours(9, 40, 0, 0);

        const break2 = new Date();
        break2.setHours(11, 30, 0, 0);

        let target, label = '';
        if (now < break1) { target = break1; label = 'Istirahat Ke-1 (09:40)'; } 
        else if (now < break2) { target = break2; label = 'Istirahat Ke-2 (11:30)'; } 
        else {
            target = new Date();
            target.setDate(target.getDate() + 1);
            target.setHours(9, 40, 0, 0);
            label = 'Istirahat Ke-1 (Besok)';
        }

        const diff = target - now;
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        const timerElem = document.getElementById('break-timer');
        const labelElem = document.getElementById('break-label');

        if (timerElem) timerElem.innerText = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        if (labelElem) labelElem.innerText = label;
    }
    updateTimer();
    setInterval(updateTimer, 1000);
}