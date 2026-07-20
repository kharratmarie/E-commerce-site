// Products Database
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 89.99,
        category: "electronics",
        image: "https://picsum.photos/id/60/400/300",
        description: "Premium noise-cancelling wireless headphones with 30-hour battery life."
    },
    {
        id: 2,
        name: "Smart Watch Pro",
        price: 249.99,
        category: "electronics",
        image: "https://picsum.photos/id/201/400/300",
        description: "Advanced fitness tracking smartwatch with heart rate monitor and GPS."
    },
    {
        id: 3,
        name: "Leather Jacket",
        price: 129.99,
        category: "fashion",
        image: "https://picsum.photos/id/1015/400/300",
        description: "Genuine leather jacket with modern slim fit design."
    },
    {
        id: 4,
        name: "Coffee Maker",
        price: 69.99,
        category: "home",
        image: "https://picsum.photos/id/106/400/300",
        description: "Automatic drip coffee maker with programmable timer."
    },
    {
        id: 5,
        name: "Skincare Set",
        price: 45.99,
        category: "beauty",
        image: "https://picsum.photos/id/1074/400/300",
        description: "Complete 5-step Korean skincare routine set."
    },
    {
        id: 6,
        name: "4K Webcam",
        price: 119.99,
        category: "electronics",
        image: "https://picsum.photos/id/180/400/300",
        description: "Ultra HD webcam perfect for streaming and video calls."
    },
    {
        id: 7,
        name: "Denim Jeans",
        price: 59.99,
        category: "fashion",
        image: "https://picsum.photos/id/201/400/300",
        description: "Premium stretch denim jeans with comfortable fit."
    },
    {
        id: 8,
        name: "Blender Pro",
        price: 89.99,
        category: "home",
        image: "https://picsum.photos/id/292/400/300",
        description: "High-powered blender with multiple speed settings."
    }
];

// Cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Current user
let currentUser = null;

// Render Products
function renderProducts(filteredProducts) {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';
    
    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="price">$${product.price}</p>
                <button onclick="addToCart(${product.id})" class="add-to-cart">Add to Cart</button>
                <button onclick="viewProduct(${product.id})" style="background:#95a5a6; margin-top:8px;">Quick View</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Filter Products
function filterProducts() {
    const category = document.getElementById('category-select').value;
    const maxPrice = parseFloat(document.getElementById('price-range').value);
    
    document.getElementById('price-value').textContent = '$' + maxPrice;
    
    let filtered = products;
    
    if (category) {
        filtered = filtered.filter(p => p.category === category);
    }
    
    filtered = filtered.filter(p => p.price <= maxPrice);
    
    renderProducts(filtered);
}

// Search Products
function searchProducts() {
    const query = document.getElementById('search-input').value.toLowerCase().trim();
    
    if (!query) {
        renderProducts(products);
        return;
    }
    
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query)
    );
    
    renderProducts(filtered);
}

// View single product
function viewProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    document.getElementById('modal-image').innerHTML = `<img src="${product.image}" alt="${product.name}">`;
    document.getElementById('modal-name').textContent = product.name;
    document.getElementById('modal-description').textContent = product.description;
    document.getElementById('modal-price').innerHTML = `$${product.price} <small style="color:#777">Free shipping</small>`;
    
    // Store current product id for add to cart
    window.currentModalProductId = id;
    
    document.getElementById('product-modal').classList.remove('hidden');
}

// Close modal
function closeModal() {
    document.getElementById('product-modal').classList.add('hidden');
}

// Add to cart from modal
function addToCartFromModal() {
    if (window.currentModalProductId) {
        addToCart(window.currentModalProductId);
        closeModal();
    }
}

// Add to Cart
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    const existing = cart.find(item => item.id === id);
    
    if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    
    // Toast notification
    showToast(`${product.name} added to cart!`);
}

// Remove from cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    renderCart();
    updateCartCount();
}

// Update quantity
function updateQuantity(id, change) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    
    item.quantity = Math.max(1, (item.quantity || 1) + change);
    saveCart();
    renderCart();
}

// Render Cart
function renderCart() {
    const container = document.getElementById('cart-items');
    container.innerHTML = '';
    
    if (cart.length === 0) {
        container.innerHTML = '<p>Your cart is empty.</p>';
        document.getElementById('cart-total').textContent = '0';
        return;
    }
    
    let total = 0;
    
    cart.forEach(item => {
        const qty = item.quantity || 1;
        const itemTotal = item.price * qty;
        total += itemTotal;
        
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div style="flex:1">
                <h4>${item.name}</h4>
                <p>$${item.price} × ${qty}</p>
                <div style="display:flex; gap:10px; margin-top:8px;">
                    <button onclick="updateQuantity(${item.id}, -1)" style="padding:4px 10px;">-</button>
                    <span style="min-width:20px; text-align:center">${qty}</span>
                    <button onclick="updateQuantity(${item.id}, 1)" style="padding:4px 10px;">+</button>
                </div>
            </div>
            <div style="text-align:right">
                <p style="font-weight:bold">$${itemTotal.toFixed(2)}</p>
                <button onclick="removeFromCart(${item.id})" style="color:#e74c3c; background:none; border:none; cursor:pointer; margin-top:10px;">Remove</button>
            </div>
        `;
        container.appendChild(div);
    });
    
    document.getElementById('cart-total').textContent = total.toFixed(2);
}

// Toggle Cart
function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    sidebar.classList.toggle('open');
    if (sidebar.classList.contains('open')) {
        renderCart();
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update cart count
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    document.getElementById('cart-count').textContent = count;
}

// Show toast
function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%);
        background: #27ae60; color: white; padding: 15px 25px; border-radius: 8px;
        z-index: 3000; box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.transition = 'all 0.4s';
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 400);
    }, 2500);
}

// Checkout
function checkout() {
    if (cart.length === 0) return;
    toggleCart();
    document.getElementById('checkout-modal').classList.remove('hidden');
}

// Complete order
function completeOrder() {
    const address = document.getElementById('address').value.trim();
    if (!address) {
        alert("Please enter shipping address");
        return;
    }
    
    alert(`🎉 Order placed successfully! Total: $${document.getElementById('cart-total').textContent}\n\nThank you for shopping at ShopSphere!`);
    
    // Clear cart
    cart = [];
    saveCart();
    updateCartCount();
    closeCheckoutModal();
    toggleCart();
}

// Close checkout
function closeCheckoutModal() {
    document.getElementById('checkout-modal').classList.add('hidden');
}

// Account modal
function toggleAccountModal() {
    const modal = document.getElementById('account-modal');
    modal.classList.toggle('hidden');
    
    // Reset to login tab
    switchTab(0);
}

function switchTab(tab) {
    const loginForm = document.getElementById('login-form');
    const regForm = document.getElementById('register-form');
    const tabs = document.querySelectorAll('.tab-btn');
    
    tabs.forEach((t, i) => {
        t.classList.toggle('active', i === tab);
    });
    
    if (tab === 0) {
        loginForm.classList.remove('hidden');
        regForm.classList.add('hidden');
    } else {
        loginForm.classList.add('hidden');
        regForm.classList.remove('hidden');
    }
}

function login() {
    const email = document.getElementById('login-email').value;
    currentUser = { name: "Alex Rivera", email: email };
    document.getElementById('auth-message').innerHTML = `<span style="color:green">✅ Logged in as ${currentUser.name}</span>`;
    
    setTimeout(() => {
        toggleAccountModal();
    }, 1200);
}

function register() {
    const name = document.getElementById('reg-name').value;
    if (!name) {
        alert("Please enter your name");
        return;
    }
    currentUser = { name: name, email: document.getElementById('reg-email').value };
    document.getElementById('auth-message').innerHTML = `<span style="color:green">✅ Account created! Welcome, ${name}.</span>`;
    
    setTimeout(() => {
        toggleAccountModal();
    }, 1300);
}

// Categories for category page
function renderCategories() {
    const cats = [
        { name: "Electronics", img: "https://picsum.photos/id/60/400/300", slug: "electronics" },
        { name: "Fashion", img: "https://picsum.photos/id/1015/400/300", slug: "fashion" },
        { name: "Home & Kitchen", img: "https://picsum.photos/id/106/400/300", slug: "home" },
        { name: "Beauty", img: "https://picsum.photos/id/1074/400/300", slug: "beauty" }
    ];
    
    const container = document.getElementById('categories-grid');
    container.innerHTML = '';
    
    cats.forEach(cat => {
        const card = document.createElement('div');
        card.className = 'category-card';
        card.innerHTML = `
            <img src="${cat.img}" alt="${cat.name}">
            <div class="category-overlay">
                <h3>${cat.name}</h3>
            </div>
        `;
        card.onclick = () => {
            showSection('shop');
            document.getElementById('category-select').value = cat.slug;
            filterProducts();
        };
        container.appendChild(card);
    });
}

// Show different sections
function showSection(section) {
    document.querySelectorAll('.shop-section, .categories-section, #home').forEach(s => {
        s.classList.add('hidden');
    });
    
    if (section === 'home') {
        document.getElementById('home').classList.remove('hidden');
    } else if (section === 'shop') {
        document.getElementById('shop').classList.remove('hidden');
        renderProducts(products);
    } else if (section === 'categories') {
        document.getElementById('categories').classList.remove('hidden');
    }
}

// Initialize
function init() {
    // Render initial products
    renderProducts(products);
    renderCategories();
    updateCartCount();
    
    // Show home by default
    showSection('home');
    
    // Keyboard shortcuts
    document.addEventListener('keydown', e => {
        if (e.key === "Escape") {
            const modals = document.querySelectorAll('.modal');
            for (let modal of modals) {
                if (!modal.classList.contains('hidden')) {
                    modal.classList.add('hidden');
                    return;
                }
            }
            const cartSidebar = document.getElementById('cart-sidebar');
            if (cartSidebar.classList.contains('open')) toggleCart();
        }
    });
    
    console.log('%cShopSphere initialized successfully!', 'color:#e74c3c; font-size:14px');
}

window.onload = init;