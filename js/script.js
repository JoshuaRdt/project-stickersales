/**
 * STICKER TECH STORE - Main JavaScript
 * Handles: Products, Cart, Checkout, FAQ, UI Interactions
 */

// ── Products Data ──
const products = [
    { 
        id: 1, 
        name: "STICKER PROGRAMMING BERWARNA ISI 50 PCS", 
        price: 20000, 
        originalPrice: 30000, 
        category: "products 1", 
        image: "https://i.ibb.co.com/k60gjM1y/IMG-20260207-205031.jpg", 
        badge: "Best Seller" 
    },
    { 
        id: 2, 
        name: "STICKER BRAND RANDOM BERWARNA ISI 100+ PCS", 
        price: 25000, 
        originalPrice: null, 
        category: "products 2", 
        image: "https://i.ibb.co.com/TMjpL1qK/IMG-20260207-202922.jpg", 
        badge: "New" 
    },
    { 
        id: 3, 
        name: "STICKER BRAND RANDOM BERWARNA ISI 50 PCS", 
        price: 15000, 
        originalPrice: null, 
        category: "products 3", 
        image: "https://down-id.img.susercontent.com/file/id-11134207-7rbk3-m6qcsrootaikda@resize_w900_nl.webp", 
        badge: null 
    },
    { 
        id: 4, 
        name: "STICKER BAND RANDOM BLACK&WHITE ISI 50 PCS", 
        price: 15000, 
        originalPrice: 20000, 
        category: "products 4", 
        image: "https://i.ibb.co.com/B2DWSTtV/IMG-20260207-202856.jpg", 
        badge: "Sale" 
    },
];

// ── FAQ Data ──
const faqs = [
    { 
        q: "Bagaimana cara membeli produk disini?", 
        a: "Cara membeli produk di sini cukup mudah, Anda dapat memilih produk yang diinginkan lalu memasukkannya ke keranjang dan melanjutkan ke pembayaran. Selanjutnya, pilih metode pembayaran, isi data dengan benar, lalu klik kirim via WhatsApp dan sertakan bukti transfer. Setelah semua selesai, pesanan Anda akan segera kami proses secepat mungkin." 
    },
    { 
        q: "Bagaimana sistem pemesanan disini?", 
        a: "Sistem pemesanan di sini memerlukan estimasi waktu pengiriman sekitar 2–5 hari, tergantung lokasi. Namun, jika produk tersedia dan ingin mendapatkannya lebih cepat, Anda dapat memilih opsi COD atau bertemu langsung." 
    },
    { 
        q: "Kapan saya bisa mendapat produk setelah pemesanan?", 
        a: "Anda dapat menerima produk dalam waktu sekitar 2–5 hari setelah pesanan diproses, tergantung lokasi pengiriman. Jika stok tersedia, Anda juga bisa mendapatkannya lebih cepat melalui COD atau saat bertemu langsung." 
    },
    { 
        q: "Apakah ada garansi jika barang rusak?", 
        a: "Tentu ada jika barang sudah diterima lalu saat dibuka ada kerusakan kami akan ganti" 
    },
    { 
        q: "Metode pembayaran apa yang tersedia?", 
        a: "Metode pembayaran melalui DANA dan GoPay dengan nomor 082246601083. Kami juga menyediakan opsi COD (bayar di tempat) untuk area terdekat atau saat bertemu langsung." 
    },
];

// ── Payment Info (DANA & GoPay ONLY) ──
const paymentInfo = {
    dana:  { number: "082246601083", name: "Sticker Tech Store", label: "Nomor DANA" },
    gopay: { number: "082246601083", name: "Sticker Tech Store", label: "Nomor GoPay" }
};

// ── Global State ──
let cart = JSON.parse(localStorage.getItem('stickerCart') || '[]');
let selectedPayment = null;
let currentStep = 1;

// ── Initialization ──
document.addEventListener('DOMContentLoaded', () => {
    // Hide Loader
    setTimeout(() => {
        const loader = document.getElementById('loader');
        loader.style.opacity = '0'; 
        loader.style.transition = 'opacity .5s ease';
        setTimeout(() => loader.style.display = 'none', 500);
    }, 2200);
    
    // Init AOS Animation
    AOS.init({ duration: 700, once: true, offset: 80 });
    
    // Render Content
    renderProducts('all');
    renderFAQ();
    updateCartUI();
    
    // Scroll Handler for Navbar
    window.addEventListener('scroll', handleScroll);
});

// ── Render Products ──
function renderProducts(category) {
    const grid = document.getElementById('productsGrid');
    const list = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
    
    grid.innerHTML = list.map(p => `
        <div class="pc rounded-2xl overflow-hidden group" data-aos="fade-up">
            <div class="relative overflow-hidden" style="height:220px">
                <img src="${p.image}" alt="${p.name}"
                     class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                     onerror="this.src='https://placehold.co/400x220/0c1426/3b82f6?text=Sticker'">
                ${p.badge ? `<div class="absolute top-3 left-3 z-20"><span class="bdg">${p.badge}</span></div>` : ''}
                ${p.originalPrice ? `<div class="absolute top-3 right-3 z-20 px-2 py-1 rounded-full text-[10px] font-syne font-bold text-white" style="background:rgba(239,68,68,.9)">-${Math.round((1-p.price/p.originalPrice)*100)}%</div>` : ''}
                
                <div class="absolute inset-0 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 product-overlay" style="background:linear-gradient(to top,rgba(8,14,29,.9),transparent); z-index: 10;">
                    <button onclick="addToCart(${p.id}); event.stopPropagation();" 
                        class="btn-p flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs translate-y-3 group-hover:translate-y-0 transition-transform duration-300 product-btn">
                        <i class="fas fa-plus"></i> Tambah
                    </button>
                </div>
            </div>
            <div class="p-5">
                <div class="text-[10px] mb-2 tracking-[.2em] uppercase font-syne font-bold" style="color:rgba(96,165,250,.6)">${p.category}</div>
                <h3 class="font-syne font-bold text-sm text-white mb-3 leading-snug" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${p.name}</h3>
                <div class="flex items-center gap-2 mb-4">
                    <span class="font-bebas text-xl" style="color:var(--acc)">Rp ${p.price.toLocaleString('id-ID')}</span>
                    ${p.originalPrice ? `<span class="text-xs text-white/25 font-dm line-through">Rp ${p.originalPrice.toLocaleString('id-ID')}</span>` : ''}
                </div>
                <button onclick="addToCart(${p.id}); event.stopPropagation();"
                    class="w-full py-2.5 rounded-xl text-xs font-syne font-bold tracking-wider uppercase transition-all glass text-white/45 hover:text-blue-400 flex items-center justify-center gap-2 product-btn"
                    style="border:1px solid rgba(255,255,255,.07)"
                    onmouseover="this.style.borderColor='rgba(59,130,246,.35)'; this.style.background='rgba(37,99,235,.1)'" 
                    onmouseout="this.style.borderColor='rgba(255,255,255,.07)'; this.style.background='rgba(255,255,255,.03)'">
                    <i class="fas fa-shopping-bag text-xs"></i> Tambah ke Keranjang
                </button>
            </div>
        </div>`).join('');
}

// ── Filter Products ──
function filterProducts(category) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.dataset.category === category) {
            btn.style.cssText = 'background:var(--b2);color:#fff;border-color:var(--b2)';
        } else {
            btn.style.cssText = 'background:rgba(255,255,255,.03);color:rgba(255,255,255,.55);border-color:rgba(255,255,255,.1)';
        }
    });
    
    const grid = document.getElementById('productsGrid');
    grid.style.opacity = '0';
    setTimeout(() => { 
        renderProducts(category); 
        grid.style.opacity = '1'; 
    }, 250);
}

// ── Cart Functions ──
function addToCart(id) {
    const product = products.find(x => x.id === id);
    const existing = cart.find(x => x.id === id);
    
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart(); 
    updateCartUI();
    showToast(`${product.name} ditambahkan ke keranjang`);
    
    // Animate badge
    const badge = document.getElementById('cartBadge');
    badge.classList.remove('hidden');
    badge.style.animation = 'none'; 
    badge.offsetHeight; // Trigger reflow
    badge.style.animation = 'bounceCart 0.4s ease';
}

function removeFromCart(id) {
    cart = cart.filter(x => x.id !== id);
    saveCart(); 
    updateCartUI();
}

function updateQuantity(id, delta) {
    const item = cart.find(x => x.id === id);
    if (!item) return;
    
    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(id);
    } else {
        saveCart(); 
        updateCartUI();
    }
}

function saveCart() { 
    localStorage.setItem('stickerCart', JSON.stringify(cart)); 
}

function updateCartUI() {
    const itemsEl = document.getElementById('cartItems');
    const badge = document.getElementById('cartBadge');
    const totalEl = document.getElementById('cartTotal');
    
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    
    // Update badge
    if (totalQty > 0) {
        badge.textContent = totalQty;
        badge.classList.remove('hidden');
    } else {
        badge.classList.add('hidden');
    }
    
    // Update total
    totalEl.textContent = `Rp ${totalPrice.toLocaleString('id-ID')}`;
    
    // Render cart items
    if (cart.length === 0) {
        itemsEl.innerHTML = `
            <div class="text-center text-white/25 py-16">
                <i class="fas fa-shopping-bag text-3xl mb-4 opacity-20 block"></i>
                <p class="text-sm font-dm">Keranjang masih kosong</p>
                <p class="text-xs text-white/15 mt-1 font-dm">Tambahkan produk favoritmu</p>
            </div>`;
    } else {
        itemsEl.innerHTML = cart.map(item => `
            <div class="flex gap-3 p-4 rounded-xl" style="background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06)">
                <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-lg flex-shrink-0" onerror="this.src='https://placehold.co/64/0c1426/3b82f6?text=S'">
                <div class="flex-1 min-w-0">
                    <h4 class="font-syne font-bold text-xs text-white mb-1 truncate">${item.name}</h4>
                    <p class="font-bebas text-base" style="color:var(--acc)">Rp ${item.price.toLocaleString('id-ID')}</p>
                    <div class="flex items-center gap-2 mt-2">
                        <button onclick="updateQuantity(${item.id},-1)" class="w-6 h-6 rounded-md glass flex items-center justify-center text-white/50 text-xs hover:text-blue-400 transition-colors cursor-pointer" style="border:1px solid rgba(255,255,255,.1)">−</button>
                        <span class="text-xs font-syne font-bold text-white w-6 text-center">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id},1)" class="w-6 h-6 rounded-md glass flex items-center justify-center text-white/50 text-xs hover:text-blue-400 transition-colors cursor-pointer" style="border:1px solid rgba(255,255,255,.1)">+</button>
                        <button onclick="removeFromCart(${item.id})" class="ml-auto text-red-400/50 hover:text-red-400 text-xs transition-colors cursor-pointer"><i class="fas fa-trash-alt"></i></button>
                    </div>
                </div>
            </div>`).join('');
    }
}

// ── Toggle Cart Sidebar ──
function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    
    if (sidebar.classList.contains('translate-x-full')) {
        // Open cart
        sidebar.classList.remove('translate-x-full');
        overlay.classList.remove('hidden');
        setTimeout(() => overlay.classList.remove('opacity-0'), 10);
        document.body.style.overflow = 'hidden';
    } else {
        // Close cart
        sidebar.classList.add('translate-x-full');
        overlay.classList.add('opacity-0');
        setTimeout(() => overlay.classList.add('hidden'), 300);
        document.body.style.overflow = '';
    }
}

// ── Checkout Wizard ──
function openCheckout() {
    if (cart.length === 0) { 
        showToast('Keranjang masih kosong!', 'error'); 
        return; 
    }
    
    const modal = document.getElementById('checkoutModal');
    const box = document.getElementById('checkoutBox');
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    
    // Render order items
    document.getElementById('co-items').innerHTML = cart.map(item => `
        <div class="flex items-center gap-3 py-3" style="border-bottom:1px solid rgba(255,255,255,.05)">
            <img src="${item.image}" alt="${item.name}" class="w-12 h-12 rounded-xl object-cover flex-shrink-0" onerror="this.src='https://placehold.co/48/0c1426/3b82f6?text=S'">
            <div class="flex-1 min-w-0">
                <p class="text-xs font-syne font-bold text-white truncate">${item.name}</p>
                <p class="text-xs text-white/35 font-dm">${item.quantity}× Rp ${item.price.toLocaleString('id-ID')}</p>
            </div>
            <p class="font-bebas text-base flex-shrink-0" style="color:var(--acc)">Rp ${(item.price*item.quantity).toLocaleString('id-ID')}</p>
        </div>`).join('');
    
    document.getElementById('co-total').textContent = `Rp ${total.toLocaleString('id-ID')}`;
    
    // Reset payment selection
    selectedPayment = null;
    resetPaymentUI();
    goStep(1, true);
    
    // Show modal
    modal.classList.remove('hidden'); 
    modal.classList.add('flex');
    setTimeout(() => { 
        box.classList.remove('scale-95','opacity-0'); 
        box.classList.add('scale-100','opacity-100'); 
    }, 10);
    
    toggleCart(); // Close cart sidebar
}

function closeCheckout() {
    const modal = document.getElementById('checkoutModal');
    const box = document.getElementById('checkoutBox');
    
    box.classList.remove('scale-100','opacity-100'); 
    box.classList.add('scale-95','opacity-0');
    setTimeout(() => { 
        modal.classList.add('hidden'); 
        modal.classList.remove('flex'); 
    }, 300);
    document.body.style.overflow = '';
}

function goStep(stepNumber, isInit = false) {
    currentStep = stepNumber;
    
    // Hide all steps, show current
    ['step1','step2','step3'].forEach(s => 
        document.getElementById(s).classList.add('hidden')
    );
    document.getElementById(`step${stepNumber}`).classList.remove('hidden');
    
    // Update step indicators
    for (let i = 1; i <= 3; i++) {
        const dot = document.getElementById(`sd${i}`);
        dot.classList.remove('active','done');
        if (i < stepNumber) dot.classList.add('done');
        else if (i === stepNumber) dot.classList.add('active');
    }
    for (let i = 1; i <= 2; i++) {
        document.getElementById(`sl${i}`).classList.toggle('done', i < stepNumber);
    }
    
    // Update step label
    const labels = { 
        1: 'Langkah 1 dari 3 — Ringkasan Pesanan', 
        2: 'Langkah 2 dari 3 — Metode Pembayaran', 
        3: 'Langkah 3 dari 3 — Data Pengiriman' 
    };
    document.getElementById('stepLabel').textContent = labels[stepNumber];
    
    // Update payment reminder on step 3
    if (stepNumber === 3 && selectedPayment) {
        const info = paymentInfo[selectedPayment];
        const total = cart.reduce((s,i) => s + i.price * i.quantity, 0);
        const pmName = { dana:'DANA', gopay:'GoPay' }[selectedPayment];
        document.getElementById('payReminderText').textContent =
            `Silakan transfer Rp ${total.toLocaleString('id-ID')} via ${pmName} ke ${info.number} (${info.name}). Kirim bukti transfer setelah menghubungi WhatsApp kami.`;
    }
}

// ── Payment Selection ──
function selectPayment(method, element) {
    selectedPayment = method;
    
    // Reset all selections
    document.querySelectorAll('.pay-method').forEach(c => c.classList.remove('selected'));
    document.querySelectorAll('[id^="pm-"][id$="-check"]').forEach(c => {
        c.style.background = 'transparent';
        c.style.borderColor = 'rgba(255,255,255,.2)';
        c.querySelector('i').style.color = 'transparent';
    });
    
    // Apply selection
    element.classList.add('selected');
    const check = document.getElementById(`pm-${method}-check`);
    check.style.background = 'var(--b2)';
    check.style.borderColor = 'var(--b2)';
    check.querySelector('i').style.color = '#fff';
    
    // Show payment info
    const info = paymentInfo[method];
    document.getElementById('payInfoBox').classList.remove('hidden');
    document.getElementById('payInfoTitle').textContent = info.label;
    document.getElementById('payInfoNumber').textContent = info.number;
    document.getElementById('payInfoName').textContent = info.name;
    
    // Enable next button
    const btn = document.getElementById('btn-step2-next');
    btn.disabled = false;
    btn.style.opacity = '1';
    btn.style.pointerEvents = 'auto';
    btn.classList.remove('cursor-not-allowed');
}

function resetPaymentUI() {
    document.querySelectorAll('.pay-method').forEach(c => c.classList.remove('selected'));
    document.querySelectorAll('[id^="pm-"][id$="-check"]').forEach(c => {
        c.style.background = 'transparent';
        c.style.borderColor = 'rgba(255,255,255,.2)';
        c.querySelector('i').style.color = 'transparent';
    });
    document.getElementById('payInfoBox').classList.add('hidden');
    
    const btn = document.getElementById('btn-step2-next');
    btn.disabled = true;
    btn.style.opacity = '0.4';
    btn.style.pointerEvents = 'none';
    btn.classList.add('cursor-not-allowed');
}

function copyPayNum() {
    const num = document.getElementById('payInfoNumber').textContent;
    navigator.clipboard.writeText(num).then(() => 
        showToast('Nomor berhasil disalin!')
    );
}

// ── Process Checkout ──
function processCheckout() {
    const name = document.getElementById('c-name').value.trim();
    const phone = document.getElementById('c-phone').value.trim();
    const address = document.getElementById('c-address').value.trim();
    
    if (!name || !phone || !address) { 
        showToast('Harap isi semua data!', 'error'); 
        return; 
    }
    
    const total = cart.reduce((s,i) => s + i.price * i.quantity, 0);
    const pmName = { dana:'DANA', gopay:'GoPay' }[selectedPayment] || '-';
    const pmNum = paymentInfo[selectedPayment]?.number || '-';
    
    // Build WhatsApp message
    let msg = `*PESANAN BARU*\n`;
    msg += `*STICKER TECH STORE*\n\n`;
    msg += `*DATA PEMESAN*\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `Nama    : ${name}\n`;
    msg += `No. WA  : ${phone}\n`;
    msg += `Alamat  : ${address}\n\n`;
    msg += `*DETAIL PESANAN*\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━━━\n`;
    
    cart.forEach((item, index) => { 
        msg += `${index + 1}. ${item.name}\n`;
        msg += `   Qty: ${item.quantity} x Rp ${item.price.toLocaleString('id-ID')}\n`;
        msg += `   *Subtotal: Rp ${(item.price*item.quantity).toLocaleString('id-ID')}*\n\n`;
    });
    
    msg += `*TOTAL PEMBAYARAN*\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `*Rp ${total.toLocaleString('id-ID')}*\n\n`;
    msg += `*METODE PEMBAYARAN*\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `${pmName}\n`;
    msg += `No. *${pmNum}*\n\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `*Catatan:*\n`;
    msg += `Silakan lakukan pembayaran sesuai nominal di atas.\n`;
    msg += `Konfirmasi dengan mengirim bukti transfer.\n\n`;
    msg += `*Terima kasih telah berbelanja!*`;
    
    // Open WhatsApp
    const whatsappURL = `https://wa.me/6285802720983?text=${encodeURIComponent(msg)}`;
    window.open(whatsappURL, '_blank');
    
    // Clear cart & close
    cart = []; 
    saveCart(); 
    updateCartUI();
    closeCheckout();
    showToast('Pesanan berhasil! Silakan selesaikan pembayaran.');
}

// ── Toast Notification ──
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    document.getElementById('toastMessage').textContent = message;
    
    const icon = document.getElementById('toastIcon');
    icon.className = type === 'error' 
        ? 'fas fa-times text-xs' 
        : 'fas fa-check text-xs';
    icon.style.color = type === 'error' ? '#f87171' : 'var(--b3)';
    
    toast.classList.remove('translate-y-20','opacity-0');
    setTimeout(() => toast.classList.add('translate-y-20','opacity-0'), 3500);
}

// ── FAQ Functions ──
function renderFAQ() {
    document.getElementById('faqContainer').innerHTML = faqs.map((faq, index) => `
        <div class="rounded-xl overflow-hidden glass hover:border-blue-700/25 transition-all" style="border:1px solid rgba(255,255,255,.06)" data-aos="fade-up" data-aos-delay="${index*60}">
            <button onclick="toggleFAQ(${index})" class="w-full px-6 py-5 flex justify-between items-center text-left group cursor-pointer">
                <span class="font-syne font-bold text-sm text-white/75 pr-4 group-hover:text-white transition-colors">${faq.q}</span>
                <i id="faqIcon${index}" class="fas fa-plus text-xs flex-shrink-0 transition-all duration-300" style="color:var(--b3)"></i>
            </button>
            <div id="faqContent${index}" class="faq-c px-6">
                <p class="text-sm text-white/40 font-dm leading-relaxed pb-5">${faq.a}</p>
            </div>
        </div>`).join('');
}

function toggleFAQ(index) {
    const content = document.getElementById(`faqContent${index}`);
    const icon = document.getElementById(`faqIcon${index}`);
    const isOpen = content.classList.contains('open');
    
    // Close all
    document.querySelectorAll('.faq-c').forEach(el => el.classList.remove('open'));
    document.querySelectorAll('[id^="faqIcon"]').forEach(el => { 
        el.className = 'fas fa-plus text-xs flex-shrink-0 transition-all duration-300'; 
        el.style.color = 'var(--b3)'; 
    });
    
    // Toggle current
    if (!isOpen) { 
        content.classList.add('open'); 
        icon.className = 'fas fa-minus text-xs flex-shrink-0 transition-all duration-300'; 
        icon.style.color = 'var(--b3)'; 
    }
}

// ── Navbar Scroll Effect ──
function handleScroll() {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 60) {
        nav.style.background = 'rgba(8,14,29,.96)';
        nav.style.backdropFilter = 'blur(20px)';
        nav.style.borderBottom = '1px solid rgba(37,99,235,.1)';
        nav.style.paddingTop = '12px';
        nav.style.paddingBottom = '12px';
    } else {
        nav.style.background = 'transparent';
        nav.style.backdropFilter = 'none';
        nav.style.borderBottom = 'none';
        nav.style.paddingTop = '20px';
        nav.style.paddingBottom = '20px';
    }
}

// ── Mobile Menu ──
function toggleMobileMenu() { 
    document.getElementById('mobileMenu').classList.toggle('hidden'); 
}

// ── Scroll to Products with Filter (from Footer) ──
function scrollToProductsAndFilter(category) {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    
    setTimeout(() => {
        filterProducts(category);
        document.querySelectorAll('.filter-btn').forEach(btn => {
            if (btn.dataset.category === category) {
                btn.style.cssText = 'background:var(--b2);color:#fff;border-color:var(--b2)';
            } else {
                btn.style.cssText = 'background:rgba(255,255,255,.03);color:rgba(255,255,255,.55);border-color:rgba(255,255,255,.1)';
            }
        });
    }, 500);
}