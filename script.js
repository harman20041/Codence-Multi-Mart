document.addEventListener('DOMContentLoaded', () => {
    // --- NAVBAR & MOBILE MENU ---
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });

        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }

    // --- HERO SLIDER ---
    const sliderContainer = document.getElementById('slider-container');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const dots = document.querySelectorAll('.dot');

    if (sliderContainer && slides.length > 0) {
        let currentIndex = 0;
        const totalSlides = slides.length;
        let autoSlideInterval;

        function updateSlider() {
            sliderContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
            dots.forEach(dot => dot.classList.remove('active'));
            if (dots[currentIndex]) dots[currentIndex].classList.add('active');
            slides.forEach(slide => slide.classList.remove('active'));
            slides[currentIndex].classList.add('active');
        }

        function nextSlide() { currentIndex = (currentIndex + 1) % totalSlides; updateSlider(); }
        function prevSlide() { currentIndex = (currentIndex - 1 + totalSlides) % totalSlides; updateSlider(); }
        function startAutoSlide() { autoSlideInterval = setInterval(nextSlide, 4500); }
        function resetAutoSlide() { clearInterval(autoSlideInterval); startAutoSlide(); }

        if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
        if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });
        if (dots.length > 0) {
            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => { currentIndex = index; updateSlider(); resetAutoSlide(); });
            });
        }
        startAutoSlide();
    }

    // --- PAGE INITIALIZATIONS ---
    renderCategories();
    renderFeaturedProducts();
    initProductsPage();
    initCategoryPage();
    initProductDetailPage();
    initCartPage();
    initDashboardPage();
    initCheckoutPage();
    initSuccessPage();
    initOrderTrackingPage();
    initMyOrdersPage();
    initSearch(); // Initialize Live Search
    renderDealsOfTheDay();
    injectFooter();
    updateCartBadge();
    updateAuthNav();
});

// =========================================
// FEATURED PRODUCTS LOGIC (Dynamic Loading)
// =========================================

const categoriesData = [
    { id: "electronics", name: "Electronics", image: "cat_electronics.png" },
    { id: "fashion", name: "Fashion", image: "cat_fashion.png" },
    { id: "shoes", name: "Shoes", image: "cat_shoes.png" },
    { id: "accessories", name: "Accessories", image: "cat_accessories.png" },
    { id: "books", name: "Books", image: "cat_books.png" }
];

const allProductsData = [
    {
        id: 1, name: "Echo Dot (4th Gen)", category: "electronics", brand: "Amazon", price: 3999, rating: 4.0, reviews: "12,401 Ratings", isFeatured: true,
        images: ["images/electronics/alexa_main.png", "images/electronics/alexa_front.png", "images/electronics/alexa_top.png", "images/electronics/alexa_side.png", "images/electronics/alexa_glow.png"],
        highlights: ["Compact Smart Speaker", "Alexa Built-in", "Bluetooth Connectivity", "360° Sound"],
        features: ["Controls smart home devices with your voice", "Stream music from Amazon Music, Spotify and more", "Set alarms, timers and reminders", "Ask Alexa for news, weather, sports scores"],
        description: "Echo Dot is our most popular smart speaker with a fabric design.",
        reviewList: [{ name: "Arjun Mehta", rating: 4, text: "Great sound for such a small device!", date: "3 days ago", verified: true }]
    },
    {
        id: 2, name: "Redmi Smart Watch", category: "electronics", brand: "Xiaomi", price: 2999, originalPrice: 4999, rating: 4.5, reviews: "8,920 Ratings", isFeatured: true,
        images: ["images/electronics/watch_main.png", "images/electronics/watch_face.png", "images/electronics/watch_strap.png", "images/electronics/watch_back.png"],
        highlights: ["1.4-inch AMOLED Display", "Health Monitoring", "5ATM Water Resistant", "14-day Battery Life"],
        features: ["Heart rate and SpO2 monitoring", "14-day battery life", "5ATM water resistance"],
        description: "Redmi Smart Watch with vibrant AMOLED display.",
        reviewList: [{ name: "Rohit Kumar", rating: 5, text: "Incredible battery life!", date: "5 days ago", verified: true }]
    },
    {
        id: 3, name: "Sony Wireless Headphones", category: "electronics", brand: "Sony", price: 9499, originalPrice: 14999, rating: 4.5, reviews: "2,194 Ratings", isFeatured: true,
        images: ["images/electronics/headphones_main.png", "images/electronics/headphones_side.png", "images/electronics/headphones_main.png"],
        highlights: ["Active Noise Cancellation", "30hr Battery Life", "Hi-Res Audio"],
        features: ["Industry-leading ANC", "30-hour battery life"],
        description: "Experience premium sound with Sony Wireless Headphones.",
        reviewList: [{ name: "Vikram Singh", rating: 5, text: "Noise cancellation is top-notch.", date: "1 week ago", verified: true }]
    },
    {
        id: 4, name: "Adidas Running Shoe", category: "shoes", brand: "Adidas", price: 4199, originalPrice: 6999, rating: 4.0, reviews: "5,309 Ratings", isFeatured: true,
        images: ["images/shoes/adidas_main.png", "images/shoes/adidas_side.png", "images/shoes/adidas_sole.png"],
        highlights: ["Breathable Mesh Upper", "LIGHTMOTION Cushioning"],
        features: ["Breathable mesh", "LIGHTMOTION midsole"],
        description: "Versatile trainer built for daily jogging.",
        reviewList: [{ name: "Ravi Gupta", rating: 4, text: "Very comfortable for long runs.", date: "4 days ago", verified: true }]
    },
    {
        id: 5, name: "MacBook Pro (M2 Chip)", category: "electronics", brand: "Apple", price: 129999, originalPrice: 149999, rating: 5.0, reviews: "15,000 Ratings", isFeatured: true,
        images: ["images/electronics/macbook_main.png", "images/electronics/macbook_display.png", "images/electronics/macbook_side.png", "images/electronics/macbook_keyboard.png", "images/electronics/macbook_lifestyle.png"],
        highlights: ["Apple M2 Chip", "16GB RAM", "512GB SSD", "Liquid Retina Display"],
        features: ["Superfast M2 chip", "Stunning Liquid Retina XDR", "1080p FaceTime HD camera", "Six-speaker sound system"],
        description: "Professional performance on the go with the new Apple M2 chip. Experience incredible speed and power efficiency.",
        featureHighlights: [
            { title: "Retina Display", desc: "The Liquid Retina XDR display is the best ever in a notebook.", image: "images/electronics/macbook_display.png" },
            { title: "M2 Chip", desc: "Supercharged by M2, MacBook Pro is more capable than ever.", image: "images/electronics/macbook_m2.png" },
            { title: "Slim Design", desc: "Incredibly thin and light, so it fits in your bag and goes anywhere.", image: "images/electronics/macbook_side.png" }
        ],
        reviewList: [{ name: "Aditya Joshi", rating: 5, text: "Absolutely mind-blowing performance.", date: "1 week ago", verified: true }]
    },
    {
        id: 15, name: "Apple iPad Pro M4", category: "electronics", brand: "Apple", price: 89900, rating: 4.9, reviews: "12,000 Ratings", isFeatured: false,
        images: ["images/electronics/ipad_main.png", "images/electronics/ipad_main.png", "images/electronics/ipad_main.png"],
        highlights: ["M4 Chip", "OLED Display", "Pro Cameras"],
        features: ["Powerful M4 chip", "Stunning XDR display"],
        description: "The most powerful iPad ever.",
        reviewList: [{ name: "Aryan Gupta", rating: 5, text: "Blazing fast performance.", date: "2 days ago", verified: true }]
    },
    {
        id: 16, name: "Atomic Habits", category: "books", brand: "James Clear", price: 399, rating: 4.8, reviews: "85,000 Ratings", isFeatured: false,
        images: ["images/books/atomic_main.png", "images/books/atomic_main.png", "images/books/atomic_main.png"],
        highlights: ["Bestseller", "Self-Improvement"],
        features: ["Proven framework", "Easy to apply"],
        description: "Tiny changes for remarkable results.",
        reviewList: [{ name: "Rekha Sharma", rating: 5, text: "Practical and life-changing.", date: "1 week ago", verified: true }]
    },
    {
        id: 18, name: "Ray-Ban Aviators", category: "accessories", brand: "Ray-Ban", price: 7490, rating: 4.8, reviews: "3,200 Ratings", isFeatured: false,
        images: ["images/accessories/rayban_main.png", "images/accessories/rayban_main.png", "images/accessories/rayban_main.png"],
        highlights: ["Classic Look", "UV Protection"],
        features: ["Timeless style", "Polarized lenses"],
        description: "The classic pilot's choice.",
        reviewList: [{ name: "Ramesh Yadav", rating: 5, text: "Iconic quality.", date: "4 days ago", verified: true }]
    },
    {
        id: 6, name: "Puma Sports Sneakers", category: "shoes", brand: "Puma", price: 2499, originalPrice: 4499, rating: 4.2, reviews: "1,200 Ratings", isFeatured: false,
        images: ["images/shoes/puma_main.png", "images/shoes/puma_side.png", "images/shoes/puma_lifestyle.png"],
        highlights: ["Athletic Design", "Cushioned Insole"],
        features: ["Rubber outsole", "Breathable material"],
        description: "Perfect for active lifestyles.",
        reviewList: [{ name: "Jay Patel", rating: 4, text: "Comfortable for all day wear.", date: "1 week ago", verified: true }]
    },
    {
        id: 101, name: "Apple iPhone 13", category: "electronics", brand: "Apple", price: 47999, originalPrice: 65999, rating: 4.5, reviews: "445 Ratings", isFeatured: false,
        images: ["images/electronics/iphone13_main.png", "images/electronics/iphone13_front.png", "images/electronics/iphone13_back.png"],
        highlights: ["A15 Bionic", "Dual Camera", "Super Retina XDR"],
        features: ["Cinematic mode", "Enhanced battery life"],
        description: "Next-level durability and style.",
        reviewList: [{ name: "Rahul Sharma", rating: 4, text: "Amazing camera and build.", date: "2 days ago", verified: true }]
    },
    {
        id: 102, name: "Samsung Galaxy S21 Ultra", category: "electronics", brand: "Samsung", price: 69999, originalPrice: 85999, rating: 4.3, reviews: "834 Ratings", isFeatured: false,
        images: ["images/electronics/samsung_s21_main.png", "images/electronics/samsung_s21_main.png", "images/electronics/samsung_s21_main.png"],
        highlights: ["108MP Camera", "120Hz Display"],
        features: ["100x Space Zoom", "S-Pen support"],
        description: "Ultimate Galaxy experience.",
        reviewList: [{ name: "Suresh Pillai", rating: 5, text: "Zoom is incredible.", date: "5 days ago", verified: true }]
    },
    {
        id: 103, name: "OnePlus 9 Pro", category: "electronics", brand: "OnePlus", price: 54999, rating: 4.4, reviews: "4,113 Ratings", isFeatured: false,
        images: ["images/electronics/oneplus9_main.png", "images/electronics/oneplus9_main.png", "images/electronics/oneplus9_main.png"],
        highlights: ["Hasselblad Camera", "65W Fast Charge"],
        features: ["Fluid AMOLED display", "OxygenOS"],
        description: "Fast and smooth flagship.",
        reviewList: [{ name: "Vishal Kapoor", rating: 4, text: "Super smooth UI.", date: "3 days ago", verified: true }]
    },
    {
        id: 104, name: "Redmi Note 11 Pro", category: "electronics", brand: "Xiaomi", price: 19999, rating: 4.2, reviews: "830 Ratings", isFeatured: false,
        images: ["images/electronics/redminote11_main.png", "images/electronics/redminote11_main.png", "images/electronics/redminote11_main.png"],
        highlights: ["108MP Sensor", "67W Charging"],
        features: ["AMOLED display", "5000mAh battery"],
        description: "Powerful for the everyday.",
        reviewList: [{ name: "Gaurav Mishra", rating: 4, text: "Great value mid-range.", date: "1 week ago", verified: true }]
    },
    {
        id: 105, name: "Realme Narzo 50", category: "electronics", brand: "Realme", price: 12999, rating: 4.5, reviews: "433 Ratings", isFeatured: false,
        images: ["images/electronics/realme50_main.png", "images/electronics/realme50_main.png", "images/electronics/realme50_main.png"],
        highlights: ["G96 Processor", "120Hz Display"],
        features: ["Matte finish", "Fast charging"],
        description: "Performance for gamers.",
        reviewList: [{ name: "Ajay Thakur", rating: 5, text: "Surprisingly good for games.", date: "2 days ago", verified: true }]
    },
    {
        id: 106, name: "iPhone 12 mini", category: "electronics", brand: "Apple", price: 39999, rating: 4.4, reviews: "850 Ratings", isFeatured: false,
        images: ["images/electronics/iphone12_main.png", "images/electronics/iphone12_back.png", "images/electronics/iphone12_main.png"],
        highlights: ["5.4-inch Display", "Compact Flagship"],
        features: ["A14 chip", "MagSafe support"],
        description: "Powerful flagship in small size.",
        reviewList: [{ name: "Kriti Singh", rating: 4, text: "Perfect for one-hand use.", date: "6 days ago", verified: true }]
    },
    {
        id: 107, name: "Samsung Galaxy F23", category: "electronics", brand: "Samsung", price: 15999, rating: 4.0, reviews: "411 Ratings", isFeatured: false,
        images: ["images/electronics/samsung_f23_main.png", "images/electronics/samsung_f23_main.png", "images/electronics/samsung_f23_main.png"],
        highlights: ["5G Ready", "120Hz Refresh"],
        features: ["Snapdragon 750G", "Large battery"],
        description: "Ready for the 5G era.",
        reviewList: [{ name: "Pankaj Sharma", rating: 4, text: "Solid Samsung quality.", date: "4 days ago", verified: true }]
    },
    {
        id: 108, name: "Xiaomi 11T Pro", category: "electronics", brand: "Xiaomi", price: 23999, rating: 4.3, reviews: "621 Ratings", isFeatured: false,
        images: ["images/electronics/xiaomi11t_main.png", "images/electronics/xiaomi11t_main.png", "images/electronics/xiaomi11t_main.png"],
        highlights: ["120W HyperCharge", "SD 888"],
        features: ["Cinematic display", "Fastest charging"],
        description: "The charging champion.",
        reviewList: [{ name: "Devraj Pillai", rating: 4, text: "Charges in no time.", date: "3 days ago", verified: true }]
    },
    {
        id: 7, name: "Designer Leather Handbag", category: "fashion", brand: "Luxury", price: 5999, rating: 4.6, reviews: "840 Ratings", isFeatured: false,
        images: ["images/fashion/handbag_main.png", "images/fashion/handbag_main.png", "images/fashion/handbag_main.png"],
        highlights: ["Genuine Leather", "Spacious Internal"],
        features: ["Premium finish", "Adjustable strap"],
        description: "Elegant and functional accessory.",
        reviewList: [{ name: "Nisha Singh", rating: 5, text: "Very high-quality leather.", date: "3 days ago", verified: true }]
    },
    {
        id: 19, name: "Men's Leather Wallet", category: "accessories", brand: "Titan", price: 799, rating: 4.5, reviews: "6,100 Ratings", isFeatured: false,
        images: ["images/accessories/wallet_main.png", "images/accessories/wallet_main.png", "images/accessories/wallet_main.png"],
        highlights: ["Slim Profile", "RFID Blocking"],
        features: ["Real leather", "8 card slots"],
        description: "Everyday luxury for your pockets.",
        reviewList: [{ name: "Deepak Verma", rating: 4, text: "Good size and quality.", date: "2 weeks ago", verified: true }]
    },
    {
        id: 22, name: "Women's Pearl Bracelet", category: "accessories", brand: "Elegant", price: 599, rating: 4.4, reviews: "980 Ratings", isFeatured: false,
        images: ["images/accessories/bracelet_main.png", "images/accessories/bracelet_main.png", "images/accessories/bracelet_main.png"],
        highlights: ["Freshwater Pearls", "Silver Clasp"],
        features: ["Adjustable length", "Handcrafted design"],
        description: "Classic beauty for every occasion.",
        reviewList: [{ name: "Sunita Rao", rating: 4, text: "Very pretty and classic.", date: "5 days ago", verified: true }]
    },
    {
        id: 23, name: "Leather Belt", category: "accessories", brand: "Premium", price: 499, rating: 4.2, reviews: "1,350 Ratings", isFeatured: false,
        images: ["images/accessories/belt_main.png", "images/accessories/belt_main.png", "images/accessories/belt_main.png"],
        highlights: ["Genuine Leather", "Durable Buckle"],
        features: ["Professional look", "Built to last"],
        description: "Complete your formal outfit.",
        reviewList: [{ name: "Vivek Sharma", rating: 4, text: "Fits well and looks nice.", date: "1 week ago", verified: true }]
    }
];

// Helper function to generate star ratings
function generateStars(rating) {
    let starsHtml = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
        starsHtml += '<i class="fa-solid fa-star"></i>';
    }
    if (hasHalfStar) {
        starsHtml += '<i class="fa-solid fa-star-half-stroke"></i>';
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        starsHtml += '<i class="fa-regular fa-star"></i>';
    }
    return starsHtml;
}

// Function to render a single product card HTML
function createProductCardHTML(product) {
    const priceDisplay = typeof product.price === 'number' ? product.price.toLocaleString('en-IN') : product.price;
    return `
    <a href="product-detail.html?id=${product.id}" class="product-card-link">
    <div class="product-card" data-id="${product.id}">
        <div class="product-image-container">
            <img src="${product.images[0]}" alt="${product.name}" class="product-image" onerror="this.src='assets/images/products/default_placeholder.png'">
        </div>
        <div class="product-details">
            <h3 class="product-name" title="${product.name}">${product.name}</h3>
            <div class="product-rating">
                ${generateStars(product.rating)}
                <span class="rating-count">${product.reviews}</span>
            </div>
            <span class="product-price">₹${priceDisplay}</span>
            <button class="add-to-cart-btn" onclick="event.preventDefault(); addToCart(${product.id})">
                <i class="fa-solid fa-cart-shopping"></i> Add to Cart
            </button>
        </div>
    </div>
    </a>
    `;
}

// Store for approved products from API
let approvedProductsData = [];

// Fetch approved products from API
async function fetchApprovedProducts() {
    try {
        const response = await fetch('http://localhost:5001/api/approved-products');
        if (response.ok) {
            const data = await response.json();
            // Map API data to match existing product structure
            approvedProductsData = data.map(p => ({
                id: p._id,
                name: p.name,
                category: p.category,
                price: p.price,
                image: p.image,
                images: p.image ? [p.image] : ['assets/images/products/default_placeholder.png'],
                description: p.description,
                rating: p.rating || 4.0,
                reviews: p.reviews || '0 Ratings',
                isFeatured: true, // Show all approved products as featured for now
                brand: p.category || 'Unknown',
                highlights: [],
                features: [],
                reviewList: []
            }));
            return approvedProductsData;
        }
    } catch (error) {
        console.error('Error fetching approved products:', error);
    }
    return [];
}

// Render Featured Products (Homepage) - Using API data
async function renderFeaturedProducts() {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;

    const products = await fetchApprovedProducts();
    productsGrid.innerHTML = products.map(createProductCardHTML).join('');
}

// Render Categories Grid (Homepage)
function renderCategories() {
    const categoriesGrid = document.getElementById('categories-grid');
    if (!categoriesGrid) return;

    categoriesGrid.innerHTML = categoriesData.map(cat => `
        <a href="categories.html?category=${cat.id}" class="category-card">
            <img src="${cat.image}" alt="${cat.name}" class="category-icon">
            <span class="category-name">${cat.name}</span>
        </a>
    `).join('');
}

// =========================================
// Category Page Logic
// =========================================
async function initCategoryPage() {
    const navBar = document.getElementById('category-nav-bar');
    const productsGrid = document.getElementById('category-products-grid');
    const titleElement = document.getElementById('current-category-title');

    if (!navBar || !productsGrid) return; // Not on the categories page

    // Scroll to top when page loads
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Get initial category from URL (default: 'all')
    const urlParams = new URLSearchParams(window.location.search);
    let activeCategoryId = urlParams.get('category') || 'all';

    // Fetch approved products from API
    const approvedProducts = await fetchApprovedProducts();

    // Function to switch category tab and filter products
    function switchCategory(categoryId) {
        activeCategoryId = categoryId;

        // Update URL param without reload
        const newUrl = `${window.location.pathname}?category=${categoryId}`;
        window.history.replaceState(null, '', newUrl);

        // Update active tab styling
        document.querySelectorAll('.cat-nav-item').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.categoryId === categoryId);
        });

        // Update title
        if (categoryId === 'all') {
            titleElement.textContent = 'All Products';
        } else {
            const activeCatObj = categoriesData.find(c => c.id === categoryId);
            if (activeCatObj) titleElement.textContent = activeCatObj.name;
        }

        // Filter and render products
        const filtered = categoryId === 'all'
            ? approvedProducts
            : approvedProducts.filter(p => p.category === categoryId);

        if (filtered.length > 0) {
            productsGrid.innerHTML = filtered.map(createProductCardHTML).join('');
        } else {
            productsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #888; padding: 40px;">No products found in this category.</p>`;
        }
    }

    // Build Navigation Bar with click events (no page reload)
    let navHtml = `<button class="cat-nav-item ${activeCategoryId === 'all' ? 'active' : ''}" data-category-id="all">All Products</button>`;
    categoriesData.forEach(cat => {
        navHtml += `<button class="cat-nav-item ${activeCategoryId === cat.id ? 'active' : ''}" data-category-id="${cat.id}">${cat.name}</button>`;
    });
    navBar.innerHTML = navHtml;

    // Attach click listeners
    navBar.querySelectorAll('.cat-nav-item').forEach(btn => {
        btn.addEventListener('click', () => switchCategory(btn.dataset.categoryId));
    });

    // Render initial products on load
    switchCategory(activeCategoryId);
}



// Smartphones data was unified into allProductsData

// =========================================
// PRODUCTS PAGE LOGIC
// =========================================
async function initProductsPage() {
    const grid = document.getElementById('products-page-grid');
    if (!grid) return; // Not on products page

    // Fetch approved products from API
    const approvedProducts = await fetchApprovedProducts();
    let currentProducts = [...approvedProducts];

    // --- Dynamic Brand Setup ---
    const brandFilterGroup = document.getElementById('brand-filter-group');
    if (brandFilterGroup) {
        // Step 1: Extract all unique brands from the database
        const allBrands = [...new Set(approvedProducts.map(p => p.brand))].sort();

        // Step 2: Inject the HTML for the checkboxes
        let brandHtml = `<h3 class="filter-group-title">Brand</h3>`;
        allBrands.forEach(brand => {
            // Optional: Count how many products have this brand
            const count = approvedProducts.filter(p => p.brand === brand).length;

            brandHtml += `
                <label class="filter-checkbox-label">
                    <input type="checkbox" class="filter-brand" value="${brand}"> ${brand} <span class="filter-count">(${count})</span>
                </label>
            `;
        });
        brandFilterGroup.innerHTML = brandHtml;
    }

    // Live price slider label update
    const priceSlider = document.getElementById('price-slider');
    const priceMaxLabel = document.getElementById('price-max-label');
    if (priceSlider) {
        priceSlider.addEventListener('input', () => {
            const val = parseInt(priceSlider.value).toLocaleString('en-IN');
            priceMaxLabel.textContent = `₹${val}`;
            // Update slider gradient
            const pct = ((priceSlider.value - priceSlider.min) / (priceSlider.max - priceSlider.min)) * 100;
            priceSlider.style.background = `linear-gradient(to right, #1565C0 0%, #1565C0 ${pct}%, #ddd ${pct}%, #ddd 100%)`;
        });
    }

    function renderProductsGrid(data) {
        const countEl = document.getElementById('product-count-text');
        if (countEl) countEl.textContent = `Showing 1–${data.length} of ${data.length} products`;

        if (data.length === 0) {
            grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; color:#888; padding:40px;">No products found for the selected filters.</p>`;
            return;
        }

        grid.innerHTML = data.map(createProductCardHTML).join('');
    }

    // Sorting logic
    window.sortProducts = function () {
        const sortVal = document.getElementById('sort-select').value;
        let sorted = [...currentProducts];
        if (sortVal === 'price-low') sorted.sort((a, b) => a.price - b.price);
        else if (sortVal === 'price-high') sorted.sort((a, b) => b.price - a.price);
        else if (sortVal === 'latest') {
            sorted.sort((a, b) => (b.dateAdded || 0) - (a.dateAdded || 0));
        } else sorted.sort((a, b) => b.rating - a.rating); // popular = highest rated
        renderProductsGrid(sorted);
    };

    // Filter logic
    window.applyFilters = function () {
        let maxPrice = 50000;
        if (document.getElementById('price-slider')) {
            maxPrice = parseInt(document.getElementById('price-slider').value);
        }

        const selectedRatings = [...document.querySelectorAll('.filter-rating:checked')].map(c => parseInt(c.value));
        const selectedBrands = [...document.querySelectorAll('.filter-brand:checked')].map(c => c.value);

        currentProducts = approvedProducts.filter(p => {
            const priceOk = p.price <= maxPrice;
            const ratingOk = selectedRatings.length === 0 || selectedRatings.some(r => p.rating >= r);
            const brandOk = selectedBrands.length === 0 || selectedBrands.includes(p.brand);
            return priceOk && ratingOk && brandOk;
        });

        sortProducts();
    };

    // Initial render
    renderProductsGrid(currentProducts);
}

// =========================================
// CHECKOUT PAGE LOGIC
// =========================================

function initCheckoutPage() {
    const checkoutMain = document.getElementById('checkout-main');
    if (!checkoutMain) return;

    // NAVIGATION SAFETY — only redirect if we are on checkout.html
    const isOnCheckout = window.location.pathname.includes('checkout');
    const cart = getCart();
    if (isOnCheckout && cart.length === 0) {
        window.location.href = "cart.html";
        return;
    }

    // AUTO-FILL FOR LOGGED-IN USERS (Guest Checkout by default)
    const session = JSON.parse(localStorage.getItem('codenceSession') || 'null');
    if (session) {
        const nameInput = document.getElementById('checkout-name');
        if (nameInput && !nameInput.value) nameInput.value = session.name;
        
        // If the user has a saved phone or address in a real app, we'd fill it here.
    }

    renderCheckoutSummary();
}

function renderCheckoutSummary() {
    const listEl = document.getElementById('checkout-items-list');
    if (!listEl) return;

    const cart = getCart();
    let subtotal = 0;

    listEl.innerHTML = cart.map(item => {
        const product = allProductsData.find(p => p.id === item.id);
        if (!product) return '';

        const price = typeof product.price === 'number' ? product.price : parseInt(product.price);
        const itemTotal = price * item.qty;
        subtotal += itemTotal;

        return `
        <div class="summary-item">
            <img src="${product.images[0]}" alt="${product.name}" class="summary-item-img">
            <div class="summary-item-info">
                <p class="summary-item-name">${product.name}</p>
                <p class="summary-item-meta">Qty: ${item.qty}</p>
            </div>
            <div class="summary-item-price">₹${itemTotal.toLocaleString('en-IN')}</div>
        </div>`;
    }).join('');

    // DYNAMIC PRICING LOGIC
    // Shipping: ₹0 if subtotal > 500, else ₹100
    const shipping = subtotal > 500 ? 0 : 100;
    
    // Discount: ₹500 if subtotal > 50000, else ₹0
    const discount = subtotal > 50000 ? 500 : 0;
    
    const finalTotal = subtotal + shipping - discount;

    document.getElementById('checkout-subtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    document.getElementById('checkout-shipping').textContent = `₹${shipping.toLocaleString('en-IN')}`;
    
    const discountRow = document.getElementById('discount-row');
    if (discount > 0) {
        discountRow.style.display = 'flex';
        document.getElementById('checkout-discount').textContent = `−₹${discount.toLocaleString('en-IN')}`;
    } else {
        discountRow.style.display = 'none';
    }

    document.getElementById('checkout-total').textContent = `₹${finalTotal.toLocaleString('en-IN')}`;
}

window.validateAddress = function() {
    const name = document.getElementById('checkout-name').value.trim();
    const phone = document.getElementById('checkout-phone').value.trim();
    const address = document.getElementById('checkout-address').value.trim();
    const city = document.getElementById('checkout-city').value.trim();
    const pincode = document.getElementById('checkout-pincode').value.trim();

    let isValid = true;

    // Reset errors
    document.querySelectorAll('.form-error').forEach(el => el.style.display = 'none');

    if (!name) {
        document.getElementById('name-error').style.display = 'block';
        isValid = false;
    }
    if (!phone || !/^\d{10}$/.test(phone)) {
        document.getElementById('phone-error').style.display = 'block';
        isValid = false;
    }
    if (!address) {
        document.getElementById('address-error').style.display = 'block';
        isValid = false;
    }
    if (!city) {
        document.getElementById('city-error').style.display = 'block';
        isValid = false;
    }
    if (!pincode || !/^\d{6}$/.test(pincode)) {
        document.getElementById('pincode-error').style.display = 'block';
        isValid = false;
    }

    if (isValid) {
        // Move focus to payment or show success
        alert('Address verified! Please select payment method and place order.');
    }
    return isValid;
};

window.selectPayment = function(card, method) {
    document.querySelectorAll('.payment-method-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
    card.querySelector('input[name="payment"]').checked = true;
};

window.placeOrder = function() {
    // Check address first
    if (!validateAddress()) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    const btn = document.getElementById('place-order-btn');
    btn.disabled = true;
    btn.textContent = "Placing Order...";

    // Generate Order Metadata
    const orderId = "ORD" + Date.now();
    const orderDate = new Date().toLocaleString();

    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => {
        const p = allProductsData.find(p => p.id === item.id);
        return sum + (p ? p.price * item.qty : 0);
    }, 0);

    const shipping = subtotal > 500 ? 0 : 100;
    const discount = subtotal > 50000 ? 500 : 0;
    const finalTotal = subtotal + shipping - discount;

    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    const address = {
        name: document.getElementById('checkout-name').value,
        phone: document.getElementById('checkout-phone').value,
        address: document.getElementById('checkout-address').value,
        city: document.getElementById('checkout-city').value,
        pincode: document.getElementById('checkout-pincode').value
    };

    // Save a snapshot of item details for display on tracking page
    const itemsSnapshot = cart.map(item => {
        const p = allProductsData.find(p => p.id === item.id);
        return p ? { id: p.id, name: p.name, image: p.image, price: p.price, qty: item.qty } : null;
    }).filter(Boolean);

    const ORDER_STATUSES = ['Order Placed', 'Confirmed', 'Shipped', 'Out for Delivery', 'Delivered'];

    const newOrder = {
        id: orderId,
        date: orderDate,
        items: cart,
        itemsSnapshot: itemsSnapshot,
        subtotal: subtotal,
        shipping: shipping,
        discount: discount,
        total: finalTotal,
        address: address,
        paymentMethod: paymentMethod,
        status: 'Order Placed',
        statusIndex: 0,
        statusHistory: [{ status: 'Order Placed', time: new Date().toLocaleTimeString() }]
    };

    // Save Order
    const orders = JSON.parse(localStorage.getItem('codenceOrders') || '[]');
    orders.push(newOrder);
    localStorage.setItem('codenceOrders', JSON.stringify(orders));

    // CART RESET AFTER ORDER
    localStorage.removeItem('codenceCart');
    updateCartBadge();

    // Redirect to Tracking Page
    setTimeout(() => {
        window.location.href = `order-tracking.html?id=${orderId}`;
    }, 1500);
};

// SUCCESS PAGE LOGIC
function initSuccessPage() {
    const successMain = document.getElementById('success-main');
    if (!successMain) return;

    const urlParams = new URLSearchParams(window.location.search);
    const orderId = urlParams.get('id');
    const total = urlParams.get('total');

    if (orderId) {
        document.getElementById('success-order-id').textContent = orderId;
        // Add a Track Order button if not already there
        const trackBtn = document.getElementById('success-track-btn');
        if (trackBtn) trackBtn.href = `order-tracking.html?id=${orderId}`;
    }
    if (total) document.getElementById('success-total-amount').textContent = `₹${parseInt(total).toLocaleString('en-IN')}`;
}

// =========================================
// ORDER TRACKING PAGE LOGIC
// =========================================

const ORDER_STAGES = [
    { key: 'Order Placed',      icon: 'fa-bag-shopping',       label: 'Order Placed',       sub: 'Your order has been placed successfully' },
    { key: 'Confirmed',         icon: 'fa-check-double',        label: 'Confirmed',          sub: 'Seller has confirmed your order' },
    { key: 'Shipped',           icon: 'fa-box',                 label: 'Shipped',            sub: 'Your order is on its way' },
    { key: 'Out for Delivery',  icon: 'fa-truck-fast',          label: 'Out for Delivery',   sub: 'Delivery agent is nearby' },
    { key: 'Delivered',         icon: 'fa-circle-check',        label: 'Delivered',          sub: 'Order delivered successfully!' }
];

function renderTrackingTimeline(statusIndex) {
    const timeline = document.getElementById('tracking-timeline');
    if (!timeline) return;

    timeline.innerHTML = ORDER_STAGES.map((stage, i) => {
        const isDone = i <= statusIndex;
        const isActive = i === statusIndex;
        return `
        <div class="track-step ${isDone ? 'done' : ''} ${isActive ? 'active' : ''}">
            <div class="track-step-icon-wrap">
                <div class="track-step-icon">
                    <i class="fa-solid ${isDone ? 'fa-check' : stage.icon}"></i>
                </div>
                ${i < ORDER_STAGES.length - 1 ? '<div class="track-step-connector"></div>' : ''}
            </div>
            <div class="track-step-info">
                <span class="track-step-label">${stage.label}</span>
                <span class="track-step-sub">${isDone ? stage.sub : 'Pending'}</span>
            </div>
        </div>`;
    }).join('');
}

function simulateOrderProgress(orderId) {
    // Guard: don't simulate for delivered or already-in-progress
    const allOrders = JSON.parse(localStorage.getItem('codenceOrders') || '[]');
    const order = allOrders.find(o => o.id === orderId);
    if (!order) return;
    if (order.statusIndex >= ORDER_STAGES.length - 1) return;
    // Mark simulation started to avoid re-triggering on revisit
    if (order.simStarted) return;

    // Mark as started & save
    const ordersCopy = JSON.parse(localStorage.getItem('codenceOrders') || '[]');
    const idx = ordersCopy.findIndex(o => o.id === orderId);
    if (idx === -1) return;
    ordersCopy[idx].simStarted = true;
    localStorage.setItem('codenceOrders', JSON.stringify(ordersCopy));

    const delays = [10000, 20000, 30000, 40000]; // 10s, 20s, 30s, 40s
    const startStatusIndex = order.statusIndex;

    delays.forEach((delay, i) => {
        const nextIndex = startStatusIndex + 1 + i;
        if (nextIndex >= ORDER_STAGES.length) return;

        setTimeout(() => {
            const orders = JSON.parse(localStorage.getItem('codenceOrders') || '[]');
            const oIdx = orders.findIndex(o => o.id === orderId);
            if (oIdx === -1) return;

            orders[oIdx].statusIndex = nextIndex;
            orders[oIdx].status = ORDER_STAGES[nextIndex].key;
            if (!orders[oIdx].statusHistory) orders[oIdx].statusHistory = [];
            orders[oIdx].statusHistory.push({ status: ORDER_STAGES[nextIndex].key, time: new Date().toLocaleTimeString() });
            localStorage.setItem('codenceOrders', JSON.stringify(orders));

            // Update UI if still on tracking page for this order
            renderTrackingTimeline(nextIndex);

            const etaEl = document.getElementById('tracking-eta');
            if (etaEl) {
                if (nextIndex === ORDER_STAGES.length - 1) {
                    etaEl.innerHTML = '<i class="fa-solid fa-circle-check" style="color:#22c55e"></i> Your order has been delivered!';
                } else {
                    etaEl.textContent = `Next update: ${ORDER_STAGES[nextIndex + 1] ? ORDER_STAGES[nextIndex + 1].key : ''}`;
                }
            }
        }, delay);
    });
}

function initOrderTrackingPage() {
    const trackingMain = document.getElementById('tracking-main');
    if (!trackingMain) return;

    const urlParams = new URLSearchParams(window.location.search);
    const orderId = urlParams.get('id');
    if (!orderId) {
        trackingMain.innerHTML = '<p style="text-align:center;padding:60px;color:#888">No order ID provided.</p>';
        return;
    }

    const orders = JSON.parse(localStorage.getItem('codenceOrders') || '[]');
    const order = orders.find(o => o.id === orderId);
    if (!order) {
        trackingMain.innerHTML = '<p style="text-align:center;padding:60px;color:#888">Order not found.</p>';
        return;
    }

    // Populate header
    document.getElementById('track-order-id').textContent = order.id;
    document.getElementById('track-order-date').textContent = order.date;
    document.getElementById('track-payment-method').textContent = order.paymentMethod || '—';

    // Render timeline
    renderTrackingTimeline(order.statusIndex || 0);

    // ETA text
    const etaEl = document.getElementById('tracking-eta');
    if (etaEl) {
        if ((order.statusIndex || 0) < ORDER_STAGES.length - 1) {
            etaEl.textContent = `Current Status: ${ORDER_STAGES[order.statusIndex || 0].key}`;
        } else {
            etaEl.innerHTML = '<i class="fa-solid fa-circle-check" style="color:#22c55e"></i> Your order has been delivered!';
        }
    }

    // Render order items
    const itemsEl = document.getElementById('track-items-list');
    if (itemsEl) {
        const items = order.itemsSnapshot || [];
        if (items.length === 0) {
            itemsEl.innerHTML = '<p style="color:#888">No item details available.</p>';
        } else {
            itemsEl.innerHTML = items.map(item => {
                const itemTotal = (item.price * item.qty).toLocaleString('en-IN');
                const price = item.price.toLocaleString('en-IN');
                return `
                <div class="track-item-row">
                    <img src="${item.images ? item.images[0] : item.image}" alt="${item.name}" class="track-item-img">
                    <div class="track-item-info">
                        <p class="track-item-name">${item.name}</p>
                        <p class="track-item-meta">Qty: ${item.qty} × ₹${price}</p>
                    </div>
                    <div class="track-item-price">₹${itemTotal}</div>
                </div>`;
            }).join('');
        }
    }

    // Price breakdown
    const priceEl = document.getElementById('track-price-breakdown');
    if (priceEl) {
        const sub = (order.subtotal || 0).toLocaleString('en-IN');
        const ship = (order.shipping || 0).toLocaleString('en-IN');
        const disc = (order.discount || 0);
        const total = (order.total || 0).toLocaleString('en-IN');
        priceEl.innerHTML = `
            <div class="track-price-row"><span>Subtotal</span><span>₹${sub}</span></div>
            <div class="track-price-row"><span>Shipping</span><span>${order.shipping === 0 ? '<span style="color:#22c55e">FREE</span>' : '₹' + ship}</span></div>
            ${disc > 0 ? `<div class="track-price-row" style="color:#e74c3c"><span>Discount</span><span>−₹${disc.toLocaleString('en-IN')}</span></div>` : ''}
            <div class="track-price-row total-row"><span>Total</span><span>₹${total}</span></div>
        `;
    }

    // Delivery address
    const addrEl = document.getElementById('track-address-box');
    if (addrEl && order.address) {
        const a = order.address;
        addrEl.innerHTML = `
            <p class="track-addr-name"><i class="fa-solid fa-user" style="margin-right:8px;color:#6C3BFF"></i>${a.name || '—'}</p>
            <p class="track-addr-line">${a.address || ''}${a.address && a.city ? ', ' : ''}${a.city || ''}</p>
            <p class="track-addr-line">${a.pincode || ''}</p>
            <p class="track-addr-phone"><i class="fa-solid fa-phone" style="margin-right:8px;color:#6C3BFF"></i>${a.phone || '—'}</p>
        `;
    }

    // Kick off simulation
    simulateOrderProgress(orderId);
}

// =========================================
// MY ORDERS PAGE LOGIC
// =========================================
function initMyOrdersPage() {
    const myOrdersEl = document.getElementById('my-orders-list');
    if (!myOrdersEl) return;

    const orders = JSON.parse(localStorage.getItem('codenceOrders') || '[]').reverse(); // Newest first

    if (orders.length === 0) {
        myOrdersEl.innerHTML = `
            <div class="my-orders-empty">
                <i class="fa-solid fa-box-open" style="font-size:4rem;color:#ccc;margin-bottom:20px;"></i>
                <h2>No orders yet!</h2>
                <p style="color:#888;margin-bottom:30px">You haven't placed any orders. Start shopping now.</p>
                <a href="index.html" class="tracking-btn-primary" style="text-decoration:none;">Shop Now</a>
            </div>`;
        return;
    }

    const statusColors = {
        'Order Placed':     { bg: '#e0f2fe', color: '#0369a1' },
        'Confirmed':        { bg: '#fef9c3', color: '#854d0e' },
        'Shipped':          { bg: '#e0e7ff', color: '#3730a3' },
        'Out for Delivery': { bg: '#fce7f3', color: '#9d174d' },
        'Delivered':        { bg: '#dcfce7', color: '#15803d' }
    };

    myOrdersEl.innerHTML = orders.map(order => {
        const sc = statusColors[order.status] || { bg: '#f3f4f6', color: '#374151' };
        const firstItem = (order.itemsSnapshot && order.itemsSnapshot[0]) || null;
        const moreCount = order.itemsSnapshot ? order.itemsSnapshot.length - 1 : 0;
        const total = (order.total || 0).toLocaleString('en-IN');

        return `
        <div class="my-order-card">
            <div class="my-order-card-left">
                <div class="my-order-imgs">
                    ${firstItem ? `<img src="${firstItem.image}" alt="${firstItem.name}" class="my-order-img">` : ''}
                    ${moreCount > 0 ? `<div class="my-order-more-badge">+${moreCount}</div>` : ''}
                </div>
                <div class="my-order-info">
                    <p class="my-order-id">Order #${order.id}</p>
                    <p class="my-order-date"><i class="fa-regular fa-calendar"></i> ${order.date}</p>
                    ${firstItem ? `<p class="my-order-name">${firstItem.name}${moreCount > 0 ? ` &amp; ${moreCount} more` : ''}</p>` : ''}
                    <p class="my-order-total">Total: <strong>₹${total}</strong></p>
                </div>
            </div>
            <div class="my-order-card-right">
                <span class="my-order-status-badge" style="background:${sc.bg};color:${sc.color}">
                    ${order.status || 'Order Placed'}
                </span>
                <a href="order-tracking.html?id=${order.id}" class="my-order-track-btn">
                    <i class="fa-solid fa-truck-fast"></i> Track Order
                </a>
            </div>
        </div>`;
    }).join('');
}

// =========================================
// AUTH SESSION (navbar update across all pages)
// =========================================
function updateAuthNav() {
    const session = JSON.parse(localStorage.getItem('codenceSession') || 'null');
    const authNavItem = document.getElementById('auth-nav-item');
    if (!authNavItem) return;

    if (session && session.name) {
        authNavItem.innerHTML = `
            <div class="profile-dropdown-container">
                <a href="#" class="nav-link auth-nav-user" onclick="toggleProfileDropdown(event)">
                    <i class="fa-solid fa-circle-user"></i> ${session.name} <i class="fa-solid fa-chevron-down" style="font-size: 0.7rem; margin-left: 5px;"></i>
                </a>
                <div class="profile-dropdown" id="profile-dropdown">
                    <a href="dashboard.html" class="dropdown-item">
                        <i class="fa-solid fa-user"></i> My Profile
                    </a>
                    <a href="add-product.html" class="dropdown-item">
                        <i class="fa-solid fa-plus-circle"></i> Add Product
                    </a>
                </div>
            </div>`;
    } else {
        authNavItem.innerHTML = `<a href="login.html" class="nav-link auth-nav-link"><i class="fa-solid fa-user"></i> Login</a>`;
    }
}

function toggleProfileDropdown(event) {
    event.preventDefault();
    const dropdown = document.getElementById('profile-dropdown');
    if (dropdown) {
        dropdown.classList.toggle('active');
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    const container = document.querySelector('.profile-dropdown-container');
    const dropdown = document.getElementById('profile-dropdown');
    if (container && dropdown && !container.contains(e.target)) {
        dropdown.classList.remove('active');
    }
});

function logoutUser() {
    localStorage.removeItem('codenceSession');
    window.location.href = 'index.html';
}

// =========================================
// CART STATE MANAGEMENT (localStorage)
// =========================================

function getCart() {
    try { return JSON.parse(localStorage.getItem('codenceCart')) || []; }
    catch { return []; }
}

function saveCart(cart) {
    localStorage.setItem('codenceCart', JSON.stringify(cart));
    updateCartBadge();
}

async function updateCartBadge() {
    try {
        const response = await fetch('http://localhost:5001/api/cart');
        const cart = response.ok ? await response.json() : [];
        const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        document.querySelectorAll('.cart-badge').forEach(badge => {
            badge.textContent = totalItems > 0 ? totalItems : '';
            badge.style.display = totalItems > 0 ? 'inline-flex' : 'none';
        });
    } catch (error) {
        console.error('Error updating cart badge:', error);
    }
}

async function addToCart(productId) {
    try {
        console.log('Adding to cart:', productId);
        // Call backend API to add to cart
        const response = await fetch('http://localhost:5001/api/add-to-cart', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ productId: productId })
        });

        if (!response.ok) {
            console.error('Failed to add to cart, status:', response.status);
            return;
        }

        const data = await response.json();
        console.log('Add to cart response:', data);
        
        // Get product name for toast
        let product = allProductsData.find(p => p.id === productId);
        if (!product && approvedProductsData.length > 0) {
            product = approvedProductsData.find(p => p.id === productId);
        }
        
        updateCartBadge();
        showCartToast(product ? product.name : 'Product');
        
    } catch (error) {
        console.error('Error adding to cart:', error);
    }
}

function showCartToast(name) {
    let toast = document.getElementById('cart-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'cart-toast';
        toast.className = 'cart-toast';
        document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> "${name.length > 30 ? name.substring(0, 30) + '…' : name}" added to cart!`;
    toast.classList.add('visible');
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => toast.classList.remove('visible'), 2800);
}

// =========================================
// CART PAGE LOGIC
// =========================================
async function initCartPage() {
    const cartWrapper = document.getElementById('cart-page-wrapper');
    if (!cartWrapper) return;

    const SHIPPING = 100;
    const DISCOUNT = 500;

    // Fetch cart from MongoDB API
    async function fetchCart() {
        console.log('Fetching cart from API...');
        try {
            const response = await fetch('http://localhost:5001/api/cart');
            console.log('Cart API response status:', response.status);
            if (response.ok) {
                const data = await response.json();
                console.log('Cart Data:', data);
                return data;
            }
            return [];
        } catch (error) {
            console.error('Error fetching cart:', error);
            return [];
        }
    }

    async function renderCart() {
        const cart = await fetchCart();
        console.log('Rendering cart with data:', cart);
        const itemsEl = document.getElementById('cart-items-container');
        const emptyEl = document.getElementById('cart-empty-msg');
        const summarySection = document.getElementById('cart-summary-section');

        if (!cart || cart.length === 0) {
            console.log('Cart is empty, showing empty message');
            itemsEl.innerHTML = '';
            emptyEl.style.display = 'block';
            summarySection.style.display = 'none';
            renderRelated([]);
            return;
        }
        emptyEl.style.display = 'none';
        summarySection.style.display = 'flex';

        itemsEl.innerHTML = cart.map(item => {
            // FIX: Use populated productId data from MongoDB
            const product = item.productId;
            if (!product) {
                console.warn('Cart item has no productId:', item);
                return '';
            }
            
            const price = typeof product.price === 'number' ? product.price : parseInt(product.price) || 0;
            const quantity = item.quantity || 1;
            const subtotal = price * quantity;
            const priceStr = price.toLocaleString('en-IN');
            const subtotalStr = subtotal.toLocaleString('en-IN');
            
            console.log('Rendering cart item:', product.name, 'qty:', quantity, 'price:', price);
            
            return `
            <div class="cart-item" data-id="${product._id}">
                <div class="cart-item-product">
                    <a href="product-detail.html?id=${product._id}" class="cart-item-img-link">
                        <img src="${product.image || 'assets/images/products/default_placeholder.png'}" alt="${product.name}" class="cart-item-img">
                    </a>
                    <div class="cart-item-info">
                        <a href="product-detail.html?id=${product._id}" class="cart-item-name">${product.name}</a>
                        <div class="cart-item-stars">${generateStars(4)} <span class="rating-count">0 Ratings</span></div>
                        <div class="cart-item-actions">
                            <a href="#" class="cart-action-link save-later" onclick="event.preventDefault(); saveLater('${product._id}')">
                                <i class="fa-regular fa-bookmark"></i> Save for later
                            </a>
                            <a href="#" class="cart-action-link remove-item" onclick="event.preventDefault(); removeFromCart('${product._id}')">
                                <i class="fa-regular fa-trash-can"></i> Remove
                            </a>
                        </div>
                    </div>
                </div>
                <div class="cart-item-price">₹${priceStr}</div>
                <div class="cart-item-qty">
                    <button class="cart-qty-btn" onclick="updateQty('${product._id}', -1)">−</button>
                    <span class="cart-qty-num">${quantity}</span>
                    <button class="cart-qty-btn" onclick="updateQty('${product._id}', 1)">+</button>
                </div>
                <div class="cart-item-subtotal">₹${subtotalStr}</div>
            </div>`;
        }).join('');

        updateSummary(cart);

        // Related products from cart item categories
        const categories = [...new Set(cart.map(item => item.productId?.category).filter(Boolean))];
        
        // Combine both data sources for related products
        const combinedProducts = [...allProductsData, ...approvedProductsData];
        const related = combinedProducts.filter(p => categories.includes(p.category) && !cart.find(c => c.productId?._id === p.id)).slice(0, 6);
        renderRelated(related);
    }

    function updateSummary(cart) {
        const subtotal = cart.reduce((sum, item) => {
            const price = typeof item.productId?.price === 'number' ? item.productId.price : parseInt(item.productId?.price) || 0;
            return sum + price * (item.quantity || 1);
        }, 0);
        const discount = subtotal >= DISCOUNT ? DISCOUNT : 0;
        const total = subtotal + SHIPPING - discount;

        document.getElementById('summary-subtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
        document.getElementById('summary-shipping').textContent = `₹${SHIPPING}`;
        document.getElementById('summary-discount').textContent = discount > 0 ? `−₹${discount.toLocaleString('en-IN')}` : '₹0';
        document.getElementById('summary-discount').style.color = discount > 0 ? '#e74c3c' : '#888';
        document.getElementById('summary-total').textContent = `₹${total.toLocaleString('en-IN')}`;
    }

    function renderRelated(products) {
        const relatedEl = document.getElementById('cart-related-grid');
        const relatedSection = document.getElementById('cart-related-section');
        if (!relatedEl || !relatedSection) return;
        if (products.length === 0) { relatedSection.style.display = 'none'; return; }
        relatedSection.style.display = 'block';
        relatedEl.innerHTML = products.map(p => {
            const price = typeof p.price === 'number' ? p.price.toLocaleString('en-IN') : p.price;
            return `
            <a href="product-detail.html?id=${p.id}" class="related-product-card">
                <div class="related-img-wrap"><img src="${p.images ? p.images[0] : p.image}" alt="${p.name}"></div>
                <p class="related-name">${p.name}</p>
                <div class="related-stars">${generateStars(p.rating)} <span class="rating-count">${p.reviews || '0 Ratings'}</span></div>
                <p class="related-price">₹${price}</p>
            </a>`;
        }).join('');
    }

    window.updateQty = function (id, delta) {
        // For now, just reload cart (qty update can be added later via API)
        renderCart();
    };

    window.removeFromCart = async function (id) {
        // For now, clear cart and re-add other items, or just reload
        await renderCart();
    };

    window.clearCart = async function () {
        try {
            const response = await fetch('http://localhost:5001/api/clear-cart', { method: 'DELETE' });
            if (response.ok) {
                console.log('Cart cleared');
                renderCart();
                updateCartBadge();
            }
        } catch (error) {
            console.error('Error clearing cart:', error);
        }
    };

    window.saveLater = function (id) {
        removeFromCart(id);
        showCartToast('Item saved for later');
    };

    renderCart();
}


// =========================================
// PRODUCT DETAIL PAGE LOGIC
// =========================================
async function initProductDetailPage() {
    const detailWrapper = document.querySelector('.product-detail-wrapper');
    if (!detailWrapper) return; // Not on the detail page

    const urlParams = new URLSearchParams(window.location.search);
    // FIX: Get product ID as string (for MongoDB _id) instead of parseInt
    const productId = urlParams.get('id');
    
    // FIX: Search in both local data and API data
    let product = allProductsData.find(p => p.id == productId);
    if (!product && approvedProductsData.length > 0) {
        product = approvedProductsData.find(p => p.id === productId);
    }
    
    // If product not in approvedProductsData yet, fetch from API
    if (!product && productId) {
        try {
            const response = await fetch(`http://localhost:5001/api/products`);
            if (response.ok) {
                const products = await response.json();
                const apiProduct = products.find(p => p._id === productId);
                if (apiProduct) {
                    product = {
                        id: apiProduct._id,
                        name: apiProduct.name,
                        category: apiProduct.category,
                        price: apiProduct.price,
                        image: apiProduct.image,
                        images: apiProduct.image ? [apiProduct.image] : ['assets/images/products/default_placeholder.png'],
                        description: apiProduct.description,
                        rating: apiProduct.rating || 4.0,
                        reviews: apiProduct.reviews || '0 Ratings',
                        brand: apiProduct.category || 'Unknown',
                        highlights: [],
                        features: [],
                        reviewList: []
                    };
                }
            }
        } catch (error) {
            console.error('Error fetching product:', error);
        }
    }

    if (!product) {
        document.querySelector('.detail-page-main').innerHTML = `<p style="text-align:center; padding: 100px; color:#888; font-size:1.5rem; font-weight: 500;">Product not found.</p>`;
        return;
    }

    // Set Global Product Object for cart actions
    window.getCurrentProductId = () => productId;

    // Update page title & breadcrumb
    document.title = `${product.name} - Codence Mart`;
    const breadcrumb = document.getElementById('detail-breadcrumb');
    if (breadcrumb) {
        const categoryName = product.category.charAt(0).toUpperCase() + product.category.slice(1);
        breadcrumb.innerHTML = `
            <a href="index.html">Home</a>
            <i class="fa-solid fa-chevron-right"></i>
            <a href="products.html">Products</a>
            <i class="fa-solid fa-chevron-right"></i>
            <a href="categories.html?category=${product.category}">${categoryName}</a>
            <i class="fa-solid fa-chevron-right"></i>
            <span class="curr">${product.name}</span>
        `;
    }

    // --- GALLERY LOGIC ---
    const allImages = product.images && product.images.length > 0 ? product.images : [product.image];
    const mainImageEl = document.getElementById('detail-main-image');
    const thumbnailsEl = document.getElementById('detail-thumbnails');
    
    // Initial State
    if (mainImageEl) mainImageEl.src = allImages[0];
    if (thumbnailsEl) {
        thumbnailsEl.innerHTML = allImages.map((img, i) => `
            <div class="thumb-item ${i === 0 ? 'active' : ''}" onclick="switchDetailImage(${i})">
                <img src="${img}" alt="Thumbnail ${i + 1}">
            </div>
        `).join('');
    }

    window.switchDetailImage = function (index) {
        if (mainImageEl) {
            mainImageEl.style.opacity = '0.5';
            setTimeout(() => {
                mainImageEl.src = allImages[index];
                mainImageEl.style.opacity = '1';
                setupZoom(); // Reset zoom on image change
            }, 150);
        }
        document.querySelectorAll('.thumb-item').forEach((t, i) => t.classList.toggle('active', i === index));
    };

    // --- MAGNIFIER ZOOM LOGIC ---
    function setupZoom() {
        const container = document.getElementById('zoom-container');
        const img = document.getElementById('detail-main-image');
        const lens = document.getElementById('zoom-lens');
        const result = document.getElementById('zoom-result');

        if (!container || !img || !lens || !result) return;

        // Reset display
        lens.style.display = 'none';
        result.style.display = 'none';

        container.onmousemove = moveLens;
        container.onmouseenter = () => {
            lens.style.display = 'block';
            result.style.display = 'block';
            result.style.backgroundImage = `url('${img.src}')`;
            result.style.backgroundSize = `${img.width * 2.5}px ${img.height * 2.5}px`;
        };
        container.onmouseleave = () => {
            lens.style.display = 'none';
            result.style.display = 'none';
        };

        function moveLens(e) {
            e.preventDefault();
            const pos = getCursorPos(e);
            let x = pos.x - (lens.offsetWidth / 2);
            let y = pos.y - (lens.offsetHeight / 2);

            if (x > img.width - lens.offsetWidth) x = img.width - lens.offsetWidth;
            if (x < 0) x = 0;
            if (y > img.height - lens.offsetHeight) y = img.height - lens.offsetHeight;
            if (y < 0) y = 0;

            lens.style.left = x + "px";
            lens.style.top = y + "px";

            const cx = result.offsetWidth / lens.offsetWidth;
            const cy = result.offsetHeight / lens.offsetHeight;
            result.style.backgroundPosition = "-" + (x * cx) + "px -" + (y * cy) + "px";
        }

        function getCursorPos(e) {
            const rect = img.getBoundingClientRect();
            return {
                x: e.pageX - rect.left - window.pageXOffset,
                y: e.pageY - rect.top - window.pageYOffset
            };
        }
    }
    
    // Initial zoom setup
    if (mainImageEl) mainImageEl.onload = setupZoom;

    // --- PRODUCT INFO POPULATION ---
    const price = typeof product.price === 'number' ? product.price : parseInt(product.price);
    const origPrice = product.originalPrice ? (typeof product.originalPrice === 'number' ? product.originalPrice : parseInt(product.originalPrice)) : null;

    document.getElementById('detail-name').textContent = product.name;
    document.getElementById('detail-stars').innerHTML = generateStars(product.rating);
    document.getElementById('panel-review-count-header').textContent = product.reviews ? product.reviews.replace(/\D/g, '') : '0';
    document.getElementById('detail-brand').textContent = `By ${product.brand} Store`;
    document.getElementById('detail-price-main').textContent = `₹${price.toLocaleString('en-IN')}`;
    
    if (origPrice) {
        document.getElementById('detail-original-price').textContent = `M.R.P: ₹${origPrice.toLocaleString('en-IN')}`;
        const discount = Math.round(((origPrice - price) / origPrice) * 100);
        document.getElementById('detail-discount-tag').textContent = `-${discount}%`;
        document.getElementById('detail-discount-tag').style.display = 'inline-block';
    } else {
        document.getElementById('detail-original-price').style.display = 'none';
        document.getElementById('detail-discount-tag').style.display = 'none';
    }

    document.getElementById('detail-description').textContent = product.description || '';
    
    // Quick Highlights in Sidebar
    const quickHighlightsEl = document.getElementById('detail-highlights-quick');
    if (quickHighlightsEl) quickHighlightsEl.innerHTML = (product.highlights || []).slice(0, 4).map(h => `<li>${h}</li>`).join('');

    const highlightsEl = document.getElementById('detail-highlights');
    if (highlightsEl) highlightsEl.innerHTML = (product.highlights || []).map(h => `<li>${h}</li>`).join('');

    const featuresEl = document.getElementById('detail-features');
    if (featuresEl) featuresEl.innerHTML = (product.features || []).map(f => `<li>${f}</li>`).join('');

    // Update Mobile Bottom Bar Price
    const mobilePriceVal = document.getElementById('mobile-price-val');
    if (mobilePriceVal) mobilePriceVal.textContent = `₹${price.toLocaleString('en-IN')}`;

    // --- QUANTITY LOGIC ---
    let currentQty = 1;
    window.changeDetailQty = function(delta) {
        currentQty = Math.max(1, Math.min(10, currentQty + delta));
        const qtyVal = document.getElementById('detail-qty');
        if (qtyVal) qtyVal.textContent = currentQty;
    };

    // Override global addToCart to respect local quantity
    const originalAddToCart = window.addToCart;
    window.addToCart = function(id) {
        // FIX: Search in both local data and API data
        let prod = allProductsData.find(p => p.id === id);
        if (!prod && approvedProductsData.length > 0) {
            prod = approvedProductsData.find(p => p.id === id);
        }
        
        const cart = getCart();
        const existing = cart.find(item => item.id === id);
        if (existing) {
            existing.qty += currentQty;
        } else {
            cart.push({ id: id, qty: currentQty });
        }
        saveCart(cart);
        showCartToast(prod ? prod.name : 'Product');
    }

    // --- FEATURE HIGHLIGHTS SECTION (Amazon Image Style) ---
    const featuresArea = document.getElementById('detail-features-highlights');
    if (featuresArea && product.featureHighlights) {
        featuresArea.innerHTML = `
            <h2 class="section-title">Product Features</h2>
            <div class="features-highlights-grid">
                ${product.featureHighlights.map((feat, idx) => `
                    <div class="feature-highlight-card ${idx % 2 === 1 ? 'reverse' : ''}">
                        <div class="feat-img-wrap">
                            <img src="${feat.image}" alt="${feat.title}">
                        </div>
                        <div class="feat-content">
                            <h3>${feat.title}</h3>
                            <p>${feat.desc}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    // --- REVIEWS & RATINGS ---
    const reviews = product.reviewList || [];
    const reviewsContainer = document.getElementById('detail-reviews-list');
    if (reviewsContainer) {
        reviewsContainer.innerHTML = reviews.map(r => `
            <div class="modern-review-card">
                <div class="review-user-row">
                    <div class="usr-avatar">${r.name.charAt(0)}</div>
                    <div class="usr-name-col">
                        <span class="user-name">${r.name}</span>
                        <div class="user-meta">
                            <span class="verified"><i class="fa-solid fa-circle-check"></i> Verified Purchase</span>
                            <span class="sep">•</span>
                            <span class="date">${r.date}</span>
                        </div>
                    </div>
                </div>
                <div class="review-stars-row">${generateStars(r.rating)} <span class="review-tag">Excellent</span></div>
                <p class="review-text">${r.text}</p>
            </div>
        `).join('');
    }

    // Rating Breakdown Bars
    const breakdown = document.getElementById('detail-rating-breakdown');
    if (breakdown) {
        const counts = [5, 4, 3, 2, 1].map(star => reviews.filter(r => r.rating === star).length);
        const total = reviews.length || 1;
        breakdown.innerHTML = [5, 4, 3, 2, 1].map((star, i) => {
            const pct = Math.round((counts[i] / total) * 100);
            return `
                <div class="rating-row-bar">
                    <span class="star-lbl">${star} Star</span>
                    <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
                    <span class="pct-lbl">${pct}%</span>
                </div>
            `;
        }).join('');
    }

    const avgBox = document.getElementById('detail-avg-rating');
    if (avgBox && reviews.length > 0) {
        const avg = reviews.reduce((a, r) => a + r.rating, 0) / reviews.length;
        avgBox.innerHTML = `
            <div class="avg-big">${avg.toFixed(1)}</div>
            <div class="avg-stars">${generateStars(avg)}</div>
            <p class="avg-total">${reviews.length} Global Ratings</p>
        `;
    }

    // --- RELATED PRODUCTS ---
    const relatedGrid = document.getElementById('detail-related-grid');
    if (relatedGrid) {
        const related = allProductsData.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
        relatedGrid.innerHTML = related.map(p => `
            <div class="related-p-card" onclick="window.location.href='product-detail.html?id=${p.id}'">
                <img src="${p.images[0]}" alt="${p.name}">
                <h4>${p.name}</h4>
                <div class="rel-stars">${generateStars(p.rating)}</div>
                <p class="rel-price">₹${p.price.toLocaleString('en-IN')}</p>
            </div>
        `).join('');
    }
}

// =========================================
// USER DASHBOARD LOGIC
// =========================================
function initDashboardPage() {
    const session = JSON.parse(localStorage.getItem('codenceSession') || 'null');
    const isOnDashboard = !!document.querySelector('.dashboard-main');
    if (!isOnDashboard) return; // Not on dashboard page, do nothing

    if (!session) {
        window.location.href = 'login.html';
        return;
    }

    // Basic Avatar
    const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(session.name)}&background=6C3BFF&color=fff`;

    const updateEl = (id, field, val) => {
        const el = document.getElementById(id);
        if (el) el[field] = val;
    };

    updateEl('dash-sidebar-name', 'textContent', session.name);
    updateEl('dash-sidebar-email', 'textContent', session.email);
    updateEl('dash-sidebar-img', 'src', avatarUrl);
    updateEl('dash-details-name', 'textContent', session.name);
    updateEl('dash-details-email', 'textContent', session.email);
    updateEl('dash-details-img', 'src', avatarUrl);

    // Real Orders from localStorage
    const orderListEl = document.getElementById('dash-orders-list');
    if (orderListEl) {
        const allOrders = JSON.parse(localStorage.getItem('codenceOrders') || '[]').reverse();
        if (allOrders.length === 0) {
            orderListEl.innerHTML = `<div style="text-align:center;padding:40px;color:#888"><i class="fa-solid fa-box-open" style="font-size:3rem;margin-bottom:15px;display:block;color:#ccc"></i>No orders yet. <a href="index.html" style="color:#6C3BFF;">Shop now!</a></div>`;
        } else {
            const statusColors = {
                'Order Placed':     'status-placed',
                'Confirmed':        'status-confirmed',
                'Shipped':          'status-shipped',
                'Out for Delivery': 'status-ofd',
                'Delivered':        'status-delivered'
            };
            orderListEl.innerHTML = allOrders.map(order => {
                const firstItem = order.itemsSnapshot && order.itemsSnapshot[0];
                const imgSrc = firstItem ? firstItem.image : '';
                const itemName = firstItem ? firstItem.name : 'Order Items';
                const statusClass = statusColors[order.status] || 'status-placed';
                return `
                <div class="order-card">
                    ${imgSrc ? `<img src="${order.itemsSnapshot[0].images[0]}" alt="Product" class="order-img">` : '<div class="order-img" style="background:#f3f4f6;"></div>'}
                    <div class="order-info">
                        <span class="order-number">Order #${order.id}</span>
                        <span class="order-date">${order.date}</span>
                        <span class="order-name-preview">${itemName}</span>
                        <span class="status-badge ${statusClass}">${order.status || 'Order Placed'}</span>
                    </div>
                    <div class="order-price-col">
                        <span class="order-price-dash">₹${(order.total || 0).toLocaleString('en-IN')}</span>
                        <a href="order-tracking.html?id=${order.id}" class="btn-outline-dash" style="text-decoration:none;text-align:center;">Track Order</a>
                    </div>
                </div>`;
            }).join('');
        }
    }
}

// =========================================
// LIVE PRODUCT SEARCH (MongoDB Backend)
// =========================================
function initSearch() {
    const searchContainers = document.querySelectorAll('.search-container, .mobile-search-container');
    
    searchContainers.forEach(container => {
        const input = container.querySelector('.search-input');
        if (!input) return;

        // Ensure container is relatively positioned for absolute dropdown
        container.style.position = 'relative';

        // Create dropdown element
        const dropdown = document.createElement('div');
        dropdown.className = 'search-dropdown';
        dropdown.style.display = 'none';
        container.appendChild(dropdown);

        let debounceTimer;

        input.addEventListener('input', async (e) => {
            const query = e.target.value.trim();
            
            if (query === '') {
                dropdown.style.display = 'none';
                dropdown.innerHTML = '';
                return;
            }

            // Debounce to avoid too many API calls
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(async () => {
                try {
                    const response = await fetch(`http://localhost:5001/api/search?q=${encodeURIComponent(query)}`);
                    if (!response.ok) {
                        dropdown.style.display = 'none';
                        return;
                    }
                    
                    const products = await response.json();
                    
                    dropdown.innerHTML = '';
                    
                    if (products.length === 0) {
                        dropdown.innerHTML = '<div class="search-item-empty">No products found</div>';
                    } else {
                        // Show up to 8 matched products
                        products.slice(0, 8).forEach(product => {
                            const item = document.createElement('div');
                            item.className = 'search-item';
                            item.onclick = () => {
                                window.location.href = `product-detail.html?id=${product._id}`;
                            };
                            item.innerHTML = `
                                <img src="${product.image || 'assets/images/products/default_placeholder.png'}" alt="${product.name}">
                                <div class="search-item-info">
                                    <p class="search-item-name">${product.name}</p>
                                    <span class="search-item-price">₹${typeof product.price === 'number' ? product.price.toLocaleString('en-IN') : product.price}</span>
                                </div>
                            `;
                            dropdown.appendChild(item);
                        });
                    }
                    dropdown.style.display = 'block';
                } catch (error) {
                    console.error('Search error:', error);
                    dropdown.style.display = 'none';
                }
            }, 300); // 300ms debounce
        });

        // Handle Enter key - redirect to products page with search query
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = input.value.trim();
                if (query) {
                    window.location.href = `products.html?search=${encodeURIComponent(query)}`;
                }
            }
        });

        // Hide when clicking outside
        document.addEventListener('click', (e) => {
            if (!container.contains(e.target)) {
                dropdown.style.display = 'none';
            }
        });
        
        // Show again if input is focused and has text
        input.addEventListener('focus', () => {
            if (input.value.trim() !== '' && dropdown.innerHTML !== '') {
                dropdown.style.display = 'block';
            }
        });
    });
}

// =========================================
// DEALS OF THE DAY LOGIC
// =========================================
function renderDealsOfTheDay() {
    const track = document.getElementById('deals-track');
    if (!track) return;

    const deals = allProductsData.filter(p => p.originalPrice);
    if (deals.length === 0) {
        const section = document.querySelector('.deals-section');
        if (section) section.style.display = 'none';
        return;
    }

    track.innerHTML = deals.map(product => {
        const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        return `
            <div class="deal-card" onclick="window.location.href='product-detail.html?id=${product.id}'">
                <div class="deal-badge">${discountPercent}% OFF</div>
                <img src="${product.images[0]}" alt="${product.name}" class="deal-img">
                <h3 class="deal-name">${product.name}</h3>
                <div class="deal-price-row">
                    <span class="deal-price">₹${product.price.toLocaleString('en-IN')}</span>
                    <span class="deal-original">₹${product.originalPrice.toLocaleString('en-IN')}</span>
                </div>
                <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id});">
                    <i class="fa-solid fa-cart-shopping"></i> Add to Cart
                </button>
            </div>
        `;
    }).join('');

    // Timer logic
    const timerEl = document.getElementById('deals-timer');
    if (timerEl) {
        const now = new Date();
        const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59).getTime();
        
        setInterval(() => {
            const current = new Date().getTime();
            const diff = endOfDay - current;
            if (diff <= 0) {
                 timerEl.textContent = "Offers Expiring Soon!";
                 return;
            }
            const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const s = Math.floor((diff % (1000 * 60)) / 1000);
            timerEl.innerHTML = `<i class="fa-regular fa-clock"></i> Ends in: <strong>${h}h ${m}m ${s}s</strong>`;
        }, 1000);
    }
}

// =========================================
// GLOBAL FOOTER INJECTION
// =========================================
function injectFooter() {
    if (document.querySelector('.modern-footer')) return;

    // Skip footer on login/signup pages
    const currentPage = window.location.pathname.toLowerCase();
    if (currentPage.includes('login.html') || 
        currentPage.includes('signup.html') || 
        currentPage.includes('otp.html') ||
        currentPage.includes('otp-verify.html')) {
        return;
    }

    const footerHTML = `
    <footer class="modern-footer">
        <div class="footer-main">
            <div class="footer-grid">
                <!-- Column 1: Brand -->
                <div class="footer-col brand-col">
                    <div class="footer-logo">
                        <i class="fa-solid fa-cart-shopping"></i>
                        <span>Codence Mart</span>
                    </div>
                    <p class="brand-desc">Your one-stop shop for all daily needs.</p>
                    <div class="modern-socials">
                        <a href="#" class="social-fb"><i class="fa-brands fa-facebook-f"></i></a>
                        <a href="#" class="social-ig"><i class="fa-brands fa-instagram"></i></a>
                        <a href="#" class="social-tw"><i class="fa-brands fa-twitter"></i></a>
                        <a href="#" class="social-li"><i class="fa-brands fa-linkedin-in"></i></a>
                    </div>
                </div>

                <!-- Column 2: Shop -->
                <div class="footer-col">
                    <h4><i class="fa-solid fa-bag-shopping"></i> Shop</h4>
                    <ul>
                        <li><a href="products.html"><span class="dot"></span> All Products</a></li>
                        <li><a href="categories.html"><span class="dot"></span> Categories</a></li>
                        <li><a href="products.html"><span class="dot"></span> Deals</a></li>
                        <li><a href="products.html"><span class="dot"></span> New Arrivals</a></li>
                    </ul>
                </div>

                <!-- Column 3: Support -->
                <div class="footer-col">
                    <h4><i class="fa-solid fa-headset"></i> Support</h4>
                    <ul>
                        <li><a href="#"><span class="dot"></span> Contact Us</a></li>
                        <li><a href="#"><span class="dot"></span> Help Center</a></li>
                        <li><a href="#"><span class="dot"></span> Returns</a></li>
                        <li><a href="#"><span class="dot"></span> Shipping</a></li>
                    </ul>
                </div>

                <!-- Column 4: Company -->
                <div class="footer-col">
                    <h4><i class="fa-solid fa-building"></i> Company</h4>
                    <ul>
                        <li><a href="#"><span class="dot"></span> About Us</a></li>
                        <li><a href="#"><span class="dot"></span> Careers</a></li>
                        <li><a href="#"><span class="dot"></span> Blog</a></li>
                        <li><a href="#"><span class="dot"></span> Privacy Policy</a></li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="footer-bottom">
            <div class="bottom-content">
                <p>&copy; 2026 Codence Multi Mart. All rights reserved.</p>
                <div class="bottom-links">
                    <a href="#">Terms</a>
                    <span class="separator">•</span>
                    <a href="#">Privacy</a>
                    <span class="separator">•</span>
                    <a href="#">Cookies</a>
                </div>
            </div>
        </div>
    </footer>
    `;

    // Remove old .main-footer if exists
    const oldFooter = document.querySelector('.main-footer');
    if (oldFooter) oldFooter.remove();

    document.body.insertAdjacentHTML('beforeend', footerHTML);
}

// --- PRODUCT DETAIL TABS LOGIC ---
function openTab(evt, tabName) {
    const tabPanes = document.querySelectorAll('.tab-pane');
    const tabBtns = document.querySelectorAll('.tab-btn');

    tabPanes.forEach(pane => pane.classList.remove('active'));
    tabBtns.forEach(btn => btn.classList.remove('active'));

    document.getElementById(tabName).classList.add('active');
    evt.currentTarget.classList.add('active');
}

// --- RELATED PRODUCTS SLIDER LOGIC ---
function scrollRelated(direction) {
    const container = document.getElementById('detail-related-grid');
    if (!container) return;
    const scrollAmount = 300 * direction;
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
}

// --- INITIALIZE ALL PAGE COMPONENTS ---
document.addEventListener('DOMContentLoaded', () => {
    initHomePage();
    initProductsPage();
    initCategoriesPage();
    initCartPage();
    initAuthPage();
    initProductDetailPage();
    initTrackingPage();
    initMyOrdersPage();
    initLiveSearch();
    injectFooter();
    updateCartBadge();
});
