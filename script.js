// Product Data (Demo)
// Using highly reliable Unsplash IDs for fashion
const products = [
    { id: 1, name: "Royal Banarasi Silk Saree", price: 12500, category: "Sarees", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80", desc: "Handwoven pure silk Banarasi saree in maroon." },
    { id: 2, name: "Embroidered Georgette Suit", price: 4200, category: "Suits", image: "https://images.unsplash.com/photo-1589810635657-232948472d98?auto=format&fit=crop&w=600&q=80", desc: "Elegant teal georgette suit with intricate gold embroidery." },
    { id: 3, name: "Cotton Block Print Kurti", price: 1299, category: "Kurtis", image: "https://images.unsplash.com/photo-1627932688003-8d05260840b3?auto=format&fit=crop&w=600&q=80", desc: "Breathable cotton kurti with traditional Jaipur block prints." },
    { id: 4, name: "Velvet Party Wear Lehenga", price: 8500, category: "Party Wear", image: "https://images.unsplash.com/photo-1549439602-43ebca2327af?auto=format&fit=crop&w=600&q=80", desc: "Luxurious navy blue velvet lehenga for wedding receptions." },
    { id: 5, name: "Chikankari Pastel Anarkali", price: 3800, category: "Kurtis", image: "https://images.unsplash.com/photo-1605900227168-96db86c47677?auto=format&fit=crop&w=600&q=80", desc: "Soft pastel pink Anarkali with authentic Lucknowi Chikankari." },
    { id: 6, name: "Kanjivaram Festive Saree", price: 15999, category: "Sarees", image: "https://images.unsplash.com/photo-1617627193755-654579848777?auto=format&fit=crop&w=600&q=80", desc: "Traditional gold and red Kanjivaram saree." },
    { id: 7, name: "Contemporary Fusion Set", price: 2999, category: "Active", image: "https://images.unsplash.com/photo-1631245023970-2b1029c7b949?auto=format&fit=crop&w=600&q=80", desc: "Modern fusion wear crop top and skirt set." },
    { id: 8, name: "Phulkari Heavy Dupatta", price: 2100, category: "Ethnic", image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=600&q=80", desc: "Authentic Punjab Phulkari dupatta, multicolor." },
    { id: 9, name: "Silk Blend Palazzo Suit", price: 3450, category: "Suits", image: "https://images.unsplash.com/photo-1522851442994-43c2c10b7a42?auto=format&fit=crop&w=600&q=80", desc: "Comfortable and stylish palazzo suit in emerald green." },
    { id: 10, name: "Mirror Work Kurti", price: 1850, category: "Kurtis", image: "https://images.unsplash.com/photo-1627932688661-0b5c1c876b5d?auto=format&fit=crop&w=600&q=80", desc: "Gujarati style mirror work kurti." },
    { id: 11, name: "Designer Gown", price: 5600, category: "Party Wear", image: "https://images.unsplash.com/photo-1518049129640-60b83b38153b?auto=format&fit=crop&w=600&q=80", desc: "Floor length evening gown with sequins." },
    { id: 12, name: "Floral Organza Saree", price: 6200, category: "Sarees", image: "https://images.unsplash.com/photo-1623941008581-30d8800998f4?auto=format&fit=crop&w=600&q=80", desc: "Lightweight organza saree with hand-painted florals." }
];

let cart = [];
const GST_RATE = 0.12;

// DOM Elements
const productsGrid = document.getElementById('featured-products');
const cartSidebar = document.getElementById('cart-sidebar');
const sidebarOverlay = document.getElementById('sidebar-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartCountSpan = document.getElementById('cart-count');
const cartSubtotalSpan = document.getElementById('cart-subtotal');
const cartTotalSpan = document.getElementById('cart-total');
const checkoutModal = document.getElementById('checkout-modal');
const successModal = document.getElementById('success-modal');
const sectionTitle = document.querySelector('.featured-products .section-title');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products); // Render all products initially
    setupEventListeners();
});

// --- Render Products ---
function renderProducts(productsToRender) {
    if (productsToRender.length === 0) {
        productsGrid.innerHTML = '<p class="text-center" style="grid-column: 1/-1; padding: 20px;">No products found in this category.</p>';
        return;
    }

    productsGrid.innerHTML = productsToRender.map(product => `
        <div class="product-card fade-in">
            <div class="product-img-container">
                <img src="${product.image}"
                     alt="${product.name}"
                     class="product-img"
                     onerror="this.src='https://placehold.co/400x500?text=Image+Not+Found'">
                ${product.price < 3000 ? '<span class="discount-badge">BESTSELLER</span>' : ''}
                <button class="wishlist-icon-btn"><i class="ph ph-heart"></i></button>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-desc">${product.desc}</p>
                <div class="product-price">₹${product.price.toLocaleString('en-IN')}</div>
                <select class="size-dropdown" id="size-${product.id}">
                    <option value="S">Size: S</option>
                    <option value="M" selected>Size: M</option>
                    <option value="L">Size: L</option>
                    <option value="XL">Size: XL</option>
                </select>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// --- Category Filtering ---
function filterProducts(category) {
    let filtered;
    if (category === 'All') {
        filtered = products;
        sectionTitle.innerText = "Featured Collection";
    } else {
        filtered = products.filter(p => p.category === category || (category === 'Ethnic' && p.category === 'Ethnic'));
        // Special mapping if needed, e.g. mapping 'Designer Suits' to 'Suits'
        if (category === 'Designer Suits') filtered = products.filter(p => p.category === 'Suits');
        if (category === 'Active Wear') filtered = products.filter(p => p.category === 'Active');
        if (category === 'Festive Collection') filtered = products.filter(p => p.category === 'Sarees' || p.category === 'Suits' || p.category === 'Party Wear');

        sectionTitle.innerText = category;
    }

    renderProducts(filtered);

    // Smooth scroll to products section
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
}

// Global scope for HTML access
window.filterProducts = filterProducts;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQty = updateQty;


// --- Cart Logic ---
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const size = document.getElementById(`size-${productId}`).value;

    const existingItem = cart.find(item => item.id === productId && item.size === size);

    if (existingItem) {
        existingItem.qty++;
    } else {
        cart.push({ ...product, size, qty: 1 });
    }

    updateCartUI();
    openCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateQty(index, change) {
    cart[index].qty += change;
    if (cart[index].qty <= 0) {
        removeFromCart(index);
    } else {
        updateCartUI();
    }
}

function updateCartUI() {
    cartCountSpan.innerText = cart.reduce((acc, item) => acc + item.qty, 0);

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Your cart is empty. Start shopping!</div>';
        cartSubtotalSpan.innerText = '₹0';
        cartTotalSpan.innerText = '₹0';
        return;
    }

    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-meta">Size: ${item.size} | ₹${item.price.toLocaleString('en-IN')}</div>
                <div class="cart-item-controls">
                    <div style="display:flex; align-items:center;">
                        <button class="qty-btn" onclick="updateQty(${index}, -1)">-</button>
                        <span class="qty-val">${item.qty}</span>
                        <button class="qty-btn" onclick="updateQty(${index}, 1)">+</button>
                    </div>
                    <span class="remove-item" onclick="removeFromCart(${index})">Remove</span>
                </div>
            </div>
        </div>
    `).join('');

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    cartSubtotalSpan.innerText = '₹' + subtotal.toLocaleString('en-IN');
    cartTotalSpan.innerText = '₹' + subtotal.toLocaleString('en-IN');
}

function openCart() {
    cartSidebar.classList.add('active');
    sidebarOverlay.classList.add('active');
}

function closeCart() {
    cartSidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
}

// --- Sidebar Navigation ---
function toggleSidebar() {
    document.getElementById('sidebar').classList.add('active');
    sidebarOverlay.classList.add('active');
}

function closeSidebar() {
    document.getElementById('sidebar').classList.remove('active');
    sidebarOverlay.classList.remove('active');
}

// --- Checkout ---
function openCheckout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    closeCart();

    // Populate Checkout Summary
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const gst = subtotal * GST_RATE;
    const shipping = subtotal > 5000 ? 0 : 99; // Free shipping over 5000
    const total = subtotal + gst + shipping;

    document.getElementById('checkout-items-summary').innerHTML = cart.map(item => `
        <div style="display:flex; justify-content:space-between; margin-bottom:5px; font-size:0.9rem;">
            <span>${item.qty}x ${item.name} (${item.size})</span>
            <span>₹${(item.price * item.qty).toLocaleString('en-IN')}</span>
        </div>
    `).join('');

    document.getElementById('chk-subtotal').innerText = '₹' + subtotal.toLocaleString('en-IN');
    document.getElementById('chk-gst').innerText = '₹' + gst.toLocaleString('en-IN', { maximumFractionDigits: 0 });
    document.getElementById('chk-shipping').innerText = shipping === 0 ? 'Free' : '₹' + shipping;
    document.getElementById('chk-total').innerText = '₹' + total.toLocaleString('en-IN', { maximumFractionDigits: 0 });

    checkoutModal.classList.add('active');
}

function handleOrderSubmit(e) {
    e.preventDefault();
    const orderId = '#RANG-' + Math.floor(10000 + Math.random() * 90000);
    document.getElementById('order-id').innerText = orderId;

    checkoutModal.classList.remove('active');
    successModal.classList.add('active');

    // Reset Cart
    cart = [];
    updateCartUI();
}

// --- Event Listeners ---
function setupEventListeners() {
    // Menu
    document.getElementById('menu-toggle').addEventListener('click', toggleSidebar);
    document.getElementById('close-menu').addEventListener('click', closeSidebar);

    // Cart
    document.getElementById('cart-toggle').addEventListener('click', openCart);
    document.getElementById('close-cart').addEventListener('click', closeCart);
    document.getElementById('continue-shopping').addEventListener('click', closeCart);

    // Overlay
    sidebarOverlay.addEventListener('click', () => {
        closeSidebar();
        closeCart();
    });

    // Checkout
    document.getElementById('checkout-btn').addEventListener('click', openCheckout);
    document.querySelector('.checkout-close').addEventListener('click', () => checkoutModal.classList.remove('active'));
    document.getElementById('checkout-form').addEventListener('submit', handleOrderSubmit);
    document.getElementById('close-success').addEventListener('click', () => successModal.classList.remove('active'));

    // Smooth Scroll for Anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href').substring(1);

            // Map nav links to filters if they match categories
            if (targetId === 'sarees') filterProducts('Sarees');
            else if (targetId === 'suits') filterProducts('Suits');
            else if (targetId === 'kurtis') filterProducts('Kurtis');
            else if (targetId === 'active') filterProducts('Active Wear');
            else if (targetId === 'shop') filterProducts('All');

            // Default scroll behavior handled by browser or this logic
        });
    });
}

// --- Countdown Timer ---
function startCountdown() {
    const countdownElement = document.querySelector('.countdown-timer');
    if (!countdownElement) return;

    // Set deadline to 2 days from now
    const deadline = new Date();
    deadline.setDate(deadline.getDate() + 2);

    function updateTimer() {
        const now = new Date().getTime();
        const t = deadline - now;

        if (t < 0) {
            countdownElement.innerHTML = "<div>EXPIRED</div>";
            return;
        }

        const days = Math.floor(t / (1000 * 60 * 60 * 24));
        const hours = Math.floor((t % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((t % (1000 * 60 * 60)) / (1000 * 60));

        countdownElement.innerHTML = `
            <div><span>${days < 10 ? '0' + days : days}</span>Days</div>
            <div><span>${hours < 10 ? '0' + hours : hours}</span>Hours</div>
            <div><span>${minutes < 10 ? '0' + minutes : minutes}</span>Mins</div>
        `;
    }

    updateTimer();
    setInterval(updateTimer, 60000); // Update every minute
}

// Initialize countdown
startCountdown();
