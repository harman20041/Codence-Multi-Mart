// Dashboard JavaScript - User Account Management
// Multi Mart Dashboard System

// Check auth status on load
document.addEventListener('DOMContentLoaded', () => {
    checkAuthStatus();
    initDashboard();
    updateNavbarProfile();
});

// Check if user is logged in
function checkAuthStatus() {
    const session = JSON.parse(localStorage.getItem('codenceSession') || 'null');
    if (!session) {
        // Not logged in, redirect to login
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// Initialize Dashboard
function initDashboard() {
    const session = JSON.parse(localStorage.getItem('codenceSession') || 'null');
    if (!session) return;

    // Set user info
    const avatarUrl = session.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(session.name)}&background=6C3BFF&color=fff`;
    
    // Update all avatar images
    const avatarEls = ['user-avatar', 'profile-photo-large'];
    avatarEls.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.src = avatarUrl;
    });

    // Update text fields
    if (document.getElementById('user-name')) {
        document.getElementById('user-name').textContent = session.name;
    }
    if (document.getElementById('user-email')) {
        document.getElementById('user-email').textContent = session.email;
    }
    if (document.getElementById('profile-name')) {
        document.getElementById('profile-name').value = session.name;
    }
    if (document.getElementById('profile-email')) {
        document.getElementById('profile-email').value = session.email;
    }
    if (document.getElementById('profile-phone')) {
        document.getElementById('profile-phone').value = session.phone || '';
    }

    // Load all sections
    loadOverviewStats();
    loadCart();
    loadOrders();
    loadWishlist();
    loadAddresses();
}

// Update Navbar to show Profile instead of Login
function updateNavbarProfile() {
    const session = JSON.parse(localStorage.getItem('codenceSession') || 'null');
    const navbarName = document.getElementById('navbar-user-name');
    
    if (navbarName && session) {
        navbarName.textContent = session.name.split(' ')[0]; // First name only
    }
}

// Section Navigation
function showSection(sectionId, element) {
    // Hide all sections
    document.querySelectorAll('.section-content').forEach(section => {
        section.classList.remove('active');
    });

    // Show selected section
    const targetSection = document.getElementById('section-' + sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Update sidebar active state
    if (element) {
        document.querySelectorAll('.sidebar-menu a').forEach(link => {
            link.classList.remove('active');
        });
        element.classList.add('active');
    }

    // Refresh section data
    if (sectionId === 'cart') loadCart();
    if (sectionId === 'orders') loadOrders();
    if (sectionId === 'wishlist') loadWishlist();
    if (sectionId === 'address') loadAddresses();
}

// ==================== OVERVIEW ====================
function loadOverviewStats() {
    const orders = JSON.parse(localStorage.getItem('codenceOrders') || '[]');
    const wishlist = JSON.parse(localStorage.getItem('codenceWishlist') || '[]');
    const cart = JSON.parse(localStorage.getItem('codenceCart') || '[]');

    // Calculate total spent
    const totalSpent = orders.reduce((sum, order) => sum + (order.total || 0), 0);

    // Update stats
    if (document.getElementById('stat-orders')) {
        document.getElementById('stat-orders').textContent = orders.length;
    }
    if (document.getElementById('stat-wishlist')) {
        document.getElementById('stat-wishlist').textContent = wishlist.length;
    }
    if (document.getElementById('stat-cart')) {
        const cartItems = cart.reduce((sum, item) => sum + item.qty, 0);
        document.getElementById('stat-cart').textContent = cartItems;
    }
    if (document.getElementById('stat-spent')) {
        document.getElementById('stat-spent').textContent = '₹' + totalSpent.toLocaleString('en-IN');
    }

    // Load recent orders
    loadRecentOrders();
}

function loadRecentOrders() {
    const orders = JSON.parse(localStorage.getItem('codenceOrders') || '[]');
    const container = document.getElementById('recent-orders-container');
    
    if (!container) return;

    if (orders.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-box-open"></i>
                <p>No orders yet. Start shopping!</p>
                <a href="products.html" class="save-btn" style="display:inline-block; margin-top:15px; text-decoration:none;">Browse Products</a>
            </div>`;
        return;
    }

    // Show last 3 orders
    const recentOrders = orders.slice(-3).reverse();
    const statusColors = {
        'Delivered': 'status-delivered',
        'Shipped': 'status-pending',
        'Pending': 'status-pending',
        'Cancelled': 'status-cancelled'
    };

    container.innerHTML = recentOrders.map(order => `
        <div class="order-card" style="margin-bottom: 15px;">
            <div class="order-header" style="flex-direction: row;">
                <div>
                    <span class="order-id">Order #${order.id}</span>
                    <span class="order-date" style="display: block; margin-top: 5px;">${order.date}</span>
                </div>
                <span class="order-status ${statusColors[order.status] || 'status-pending'}">${order.status || 'Pending'}</span>
            </div>
            <div class="order-footer">
                <span class="order-total">₹${(order.total || 0).toLocaleString('en-IN')}</span>
                <button class="track-btn" onclick="window.location.href='order-tracking.html?id=${order.id}'">Track Order</button>
            </div>
        </div>
    `).join('');
}

// ==================== PROFILE ====================
function handlePhotoUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        const photoUrl = e.target.result;
        document.getElementById('profile-photo-large').src = photoUrl;
        document.getElementById('user-avatar').src = photoUrl;
        
        // Save to session
        const session = JSON.parse(localStorage.getItem('codenceSession') || 'null');
        if (session) {
            session.avatar = photoUrl;
            localStorage.setItem('codenceSession', JSON.stringify(session));
        }
    };
    reader.readAsDataURL(file);
}

function saveProfile(event) {
    event.preventDefault();
    
    const name = document.getElementById('profile-name').value;
    const phone = document.getElementById('profile-phone').value;
    const bio = document.getElementById('profile-bio')?.value || '';

    // Update session
    const session = JSON.parse(localStorage.getItem('codenceSession') || 'null');
    if (session) {
        session.name = name;
        session.phone = phone;
        session.bio = bio;
        localStorage.setItem('codenceSession', JSON.stringify(session));

        // Update UI
        document.getElementById('user-name').textContent = name;
        updateNavbarProfile();

        alert('Profile updated successfully!');
    }
}

// ==================== CART ====================
function loadCart() {
    const cart = JSON.parse(localStorage.getItem('codenceCart') || '[]');
    const container = document.getElementById('cart-items-list');
    const summary = document.getElementById('cart-summary');

    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-cart-shopping"></i>
                <p>Your cart is empty</p>
                <a href="products.html" class="save-btn" style="display:inline-block; margin-top:15px; text-decoration:none;">Continue Shopping</a>
            </div>`;
        if (summary) summary.style.display = 'none';
        return;
    }

    // Get product data from allProductsData if available
    const products = window.allProductsData || [];
    
    let subtotal = 0;
    
    container.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id) || { 
            name: 'Product', 
            price: item.price || 0, 
            images: ['hero.png'] 
        };
        const itemSubtotal = product.price * item.qty;
        subtotal += itemSubtotal;
        
        return `
            <div class="cart-item-card">
                <img src="${product.images[0]}" alt="${product.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-name">${product.name}</div>
                    <div class="cart-item-price">₹${product.price.toLocaleString('en-IN')}</div>
                </div>
                <div class="cart-item-actions">
                    <div class="qty-control">
                        <button class="qty-btn" onclick="updateCartQty(${item.id}, -1)">−</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="updateCartQty(${item.id}, 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');

    // Update summary
    if (summary) {
        summary.style.display = 'block';
        const shipping = subtotal > 500 ? 0 : 100;
        const discount = subtotal > 1000 ? 100 : 0;
        const total = subtotal + shipping - discount;

        document.getElementById('cart-subtotal').textContent = '₹' + subtotal.toLocaleString('en-IN');
        document.getElementById('cart-shipping').textContent = shipping === 0 ? 'FREE' : '₹' + shipping;
        document.getElementById('cart-discount').textContent = discount > 0 ? '-₹' + discount : '₹0';
        document.getElementById('cart-total').textContent = '₹' + total.toLocaleString('en-IN');
    }
}

function updateCartQty(productId, delta) {
    let cart = JSON.parse(localStorage.getItem('codenceCart') || '[]');
    const item = cart.find(i => i.id === productId);
    
    if (item) {
        item.qty = Math.max(1, item.qty + delta);
        localStorage.setItem('codenceCart', JSON.stringify(cart));
        loadCart();
        updateCartBadge();
    }
}

function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('codenceCart') || '[]');
    cart = cart.filter(i => i.id !== productId);
    localStorage.setItem('codenceCart', JSON.stringify(cart));
    loadCart();
    updateCartBadge();
}

// Update cart badge on navbar
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('codenceCart') || '[]');
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll('.cart-badge').forEach(badge => {
        badge.textContent = totalItems > 0 ? totalItems : '';
        badge.style.display = totalItems > 0 ? 'inline-flex' : 'none';
    });
}

// ==================== ORDERS ====================
function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('codenceOrders') || '[]');
    const container = document.getElementById('orders-list');

    if (!container) return;

    if (orders.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-box-open"></i>
                <p>No orders found</p>
                <a href="products.html" class="save-btn" style="display:inline-block; margin-top:15px; text-decoration:none;">Start Shopping</a>
            </div>`;
        return;
    }

    const statusColors = {
        'Delivered': 'status-delivered',
        'Shipped': 'status-pending',
        'Pending': 'status-pending',
        'Cancelled': 'status-cancelled'
    };

    container.innerHTML = orders.reverse().map(order => `
        <div class="order-card">
            <div class="order-header">
                <div>
                    <span class="order-id">Order #${order.id}</span>
                    <span class="order-date" style="display: block; margin-top: 5px;">${order.date}</span>
                </div>
                <span class="order-status ${statusColors[order.status] || 'status-pending'}">${order.status || 'Pending'}</span>
            </div>
            <div class="order-items">
                ${(order.itemsSnapshot || []).slice(0, 3).map(item => `
                    <div class="order-item-mini">
                        <img src="${item.images ? item.images[0] : 'hero.png'}" alt="${item.name}">
                        <span>${item.name}</span>
                    </div>
                `).join('')}
                ${(order.itemsSnapshot || []).length > 3 ? `<div style="display:flex;align-items:center;padding:10px;color:#888;">+${order.itemsSnapshot.length - 3} more</div>` : ''}
            </div>
            <div class="order-footer">
                <span class="order-total">₹${(order.total || 0).toLocaleString('en-IN')}</span>
                <button class="track-btn" onclick="window.location.href='order-tracking.html?id=${order.id}'">Track Order</button>
            </div>
        </div>
    `).join('');
}

// ==================== WISHLIST ====================
function loadWishlist() {
    const wishlist = JSON.parse(localStorage.getItem('codenceWishlist') || '[]');
    const container = document.getElementById('wishlist-grid');

    if (!container) return;

    if (wishlist.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1/-1;">
                <i class="fa-regular fa-heart"></i>
                <p>Your wishlist is empty</p>
                <a href="products.html" class="save-btn" style="display:inline-block; margin-top:15px; text-decoration:none;">Explore Products</a>
            </div>`;
        return;
    }

    const products = window.allProductsData || [];

    container.innerHTML = wishlist.map(item => {
        const product = products.find(p => p.id === item.id) || item;
        return `
            <div class="wishlist-item">
                <img src="${product.images ? product.images[0] : 'hero.png'}" alt="${product.name}">
                <div class="wishlist-info">
                    <h4>${product.name}</h4>
                    <div class="price">₹${(product.price || 0).toLocaleString('en-IN')}</div>
                </div>
                <div class="wishlist-actions">
                    <button class="add-cart-btn-small" onclick="addToCartFromWishlist(${product.id})">
                        <i class="fa-solid fa-cart-plus"></i> Add to Cart
                    </button>
                    <button class="remove-wishlist-btn" onclick="removeFromWishlist(${product.id})">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function addToCartFromWishlist(productId) {
    let cart = JSON.parse(localStorage.getItem('codenceCart') || '[]');
    const existing = cart.find(item => item.id === productId);
    
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id: productId, qty: 1 });
    }
    
    localStorage.setItem('codenceCart', JSON.stringify(cart));
    updateCartBadge();
    alert('Item added to cart!');
}

function removeFromWishlist(productId) {
    let wishlist = JSON.parse(localStorage.getItem('codenceWishlist') || '[]');
    wishlist = wishlist.filter(item => item.id !== productId);
    localStorage.setItem('codenceWishlist', JSON.stringify(wishlist));
    loadWishlist();
    loadOverviewStats();
}

// ==================== ADDRESS ====================
function loadAddresses() {
    const addresses = JSON.parse(localStorage.getItem('codenceAddresses') || '[]');
    const container = document.getElementById('address-grid');

    if (!container) return;

    // Keep the add button
    let html = `
        <div class="add-address-btn" onclick="openAddressModal()">
            <i class="fa-solid fa-plus"></i>
            <span>Add New Address</span>
        </div>
    `;

    if (addresses.length > 0) {
        html += addresses.map((addr, index) => `
            <div class="address-card ${addr.isDefault ? 'default' : ''}">
                ${addr.isDefault ? '<span class="default-badge">Default</span>' : ''}
                <div class="address-type">${addr.type}</div>
                <p class="address-text">
                    ${addr.address}<br>
                    ${addr.city}, ${addr.pincode}
                </p>
                <p class="address-phone">${addr.phone}</p>
                <div class="address-actions">
                    <button class="edit-btn" onclick="editAddress(${index})">
                        <i class="fa-solid fa-pen"></i> Edit
                    </button>
                    <button class="delete-btn" onclick="deleteAddress(${index})">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    container.innerHTML = html;
}

function openAddressModal() {
    document.getElementById('address-modal').classList.add('active');
}

function closeAddressModal() {
    document.getElementById('address-modal').classList.remove('active');
    // Reset form
    document.querySelector('#address-modal form').reset();
}

function saveAddress(event) {
    event.preventDefault();

    const newAddress = {
        type: document.getElementById('address-type').value,
        phone: document.getElementById('address-phone').value,
        address: document.getElementById('address-text').value,
        city: document.getElementById('address-city').value,
        pincode: document.getElementById('address-pincode').value,
        isDefault: document.getElementById('address-default').checked
    };

    let addresses = JSON.parse(localStorage.getItem('codenceAddresses') || '[]');

    // If setting as default, remove default from others
    if (newAddress.isDefault) {
        addresses.forEach(addr => addr.isDefault = false);
    }

    addresses.push(newAddress);
    localStorage.setItem('codenceAddresses', JSON.stringify(addresses));

    closeAddressModal();
    loadAddresses();
    alert('Address saved successfully!');
}

function deleteAddress(index) {
    if (!confirm('Are you sure you want to delete this address?')) return;

    let addresses = JSON.parse(localStorage.getItem('codenceAddresses') || '[]');
    addresses.splice(index, 1);
    localStorage.setItem('codenceAddresses', JSON.stringify(addresses));
    loadAddresses();
}

function editAddress(index) {
    // For simplicity, just delete and re-add
    let addresses = JSON.parse(localStorage.getItem('codenceAddresses') || '[]');
    const addr = addresses[index];
    
    document.getElementById('address-type').value = addr.type;
    document.getElementById('address-phone').value = addr.phone;
    document.getElementById('address-text').value = addr.address;
    document.getElementById('address-city').value = addr.city;
    document.getElementById('address-pincode').value = addr.pincode;
    document.getElementById('address-default').checked = addr.isDefault;

    // Remove old address
    addresses.splice(index, 1);
    localStorage.setItem('codenceAddresses', JSON.stringify(addresses));

    openAddressModal();
}

// ==================== SETTINGS ====================
function openPasswordModal() {
    document.getElementById('password-modal').classList.add('active');
}

function closePasswordModal() {
    document.getElementById('password-modal').classList.remove('active');
    document.querySelector('#password-modal form').reset();
}

function changePassword(event) {
    event.preventDefault();

    const current = document.getElementById('current-password').value;
    const newPass = document.getElementById('new-password').value;
    const confirm = document.getElementById('confirm-password').value;

    if (newPass !== confirm) {
        alert('New passwords do not match!');
        return;
    }

    // In a real app, verify current password with backend
    // For now, just show success
    alert('Password updated successfully!');
    closePasswordModal();
}

// ==================== LOGOUT ====================
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('codenceSession');
        window.location.href = 'index.html';
    }
}

// Close modals on overlay click
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('active');
    }
});
