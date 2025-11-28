// Sample product data
const products = [
    {
        id: 1,
        name: 'Computer',
        category: 'electronics',
        price: 99.99,
        image: 'image/mac-book.jpeg',
        description: 'High-quality wireless earbuds with noise cancellation',
        rating: 4.5,
        reviews: 128
    },
    {
        id: 2,
        name: 'Smart Watch',
        category: 'electronics',
        price: 199.99,
        image: 'image/watch_3.jpg',
        description: 'Feature-rich smartwatch with health tracking',
        rating: 4.2,
        reviews: 89
    },
    {
        id: 3,
        name: 'Cotton T-Shirt',
        category: 'clothing',
        price: 24.99,
        image: 'image/watch_6.jpg',
        description: 'Comfortable cotton t-shirt for everyday wear',
        rating: 4.0,
        reviews: 256
    },
    {
        id: 4,
        name: 'Running Shoes',
        category: 'footwear',
        price: 89.99,
        image: 'image/camera_6.jpg',
        description: 'Lightweight running shoes with cushioning',
        rating: 4.7,
        reviews: 342
    },
    {
        id: 5,
        name: 'Backpack',
        category: 'accessories',
        price: 49.99,
        image: 'image/mac-book.jpeg',
        description: 'Durable backpack with multiple compartments',
        rating: 4.4,
        reviews: 176
    },
    {
        id: 6,
        name: 'Router',
        category: 'electronics',
        price: 29.99,
        image: 'image/iphone_17.png',
        description: 'Ergonomic wireless mouse with long battery life',
        rating: 4.1,
        reviews: 203
    },
    {
        id: 7,
        name: 'Camera Lence 450inc',
        category: 'fitness',
        price: 34.99,
        image: 'image/camera_3.jpg',
        description: 'Non-slip yoga mat for all types of exercises',
        rating: 4.6,
        reviews: 98
    },
    {
        id: 8,
        name: 'Coffee ',
        category: 'accessories',
        price: 19.99,
        image: 'image/coffee_1.jpg',
        description: 'Insulated water bottle that keeps drinks cold for 24 hours',
        rating: 4.3,
        reviews: 312
    },
       {
        id: 9,
        name: 'Car new Version',
        category: 'footwear',
        price: 89.99,
        image: 'image/car_2.png',
        description: 'Lightweight running shoes with cushioning',
        rating: 4.7,
        reviews: 342
    },
    {
        id: 10,
        name: 'clothers',
        category: 'accessories',
        price: 49.99,
        image: 'image/clothers_1.jpg',
        description: 'Durable backpack with multiple compartments',
        rating: 4.4,
        reviews: 176
    },
    {
        id: 11,
        name: 'Camera Lence 1500inc.',
        category: 'electronics',
        price: 29.99,
        image: 'image/camera_1.jpg',
        description: 'Ergonomic wireless mouse with long battery life',
        rating: 4.1,
        reviews: 203
    },
    {
        id: 12,
        name: 'Camera Lence 500inc',
        category: 'fitness',
        price: 34.99,
        image: 'image/camera_5.jpg',
        description: 'Non-slip yoga mat for all types of exercises',
        rating: 4.6,
        reviews: 98
    },
   
];

// DOM Elements
const productsContainer = document.getElementById('products-container');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const voiceSearchBtn = document.getElementById('voice-search-btn');
const categoryFilter = document.getElementById('category-filter');
const sortBy = document.getElementById('sort-by');
const cartCount = document.querySelector('.cart-count');

// DARK MODE


// In main.js, add this code at the top with other global variables
let darkMode = localStorage.getItem('darkMode') === 'enabled';

// Function to enable dark mode
function enableDarkMode() {
    document.body.classList.add('dark-mode');
    localStorage.setItem('darkMode', 'enabled');
    darkMode = true;
}

// Function to disable dark mode
function disableDarkMode() {
    document.body.classList.remove('dark-mode');
    localStorage.setItem('darkMode', 'disabled');
    darkMode = false;
}

// Toggle dark mode
function toggleDarkMode() {
    if (darkMode) {
        disableDarkMode();
    } else {
        enableDarkMode();
    }
}

// Initialize dark mode on page load
document.addEventListener('DOMContentLoaded', () => {
    if (darkMode) {
        enableDarkMode();
    }
    
    // Add dark mode toggle button to the header
    const header = document.querySelector('header');
    if (header) {
        const darkModeToggle = document.createElement('button');
        darkModeToggle.id = 'dark-mode-toggle';
        darkModeToggle.innerHTML = darkMode ? '☀️' : '🌙';
        darkModeToggle.title = 'Toggle Dark Mode';
        darkModeToggle.addEventListener('click', () => {
            toggleDarkMode();
            darkModeToggle.innerHTML = darkMode ? '☀️' : '🌙';
        });
        header.appendChild(darkModeToggle);
    }
});
// ============================end of dark mode
// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    displayProducts(products);
    updateCartCount();
    
    // Add event listeners
    searchBtn.addEventListener('click', handleSearch);
    voiceSearchBtn.addEventListener('click', startVoiceSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    categoryFilter.addEventListener('change', filterProducts);
    sortBy.addEventListener('change', sortProducts);
});

// Display products
function displayProducts(productsToDisplay) {
    if (!productsContainer) return;
    
    if (productsToDisplay.length === 0) {
        productsContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No products found</h3>
                <p>Try adjusting your search or filter to find what you're looking for.</p>
            </div>
        `;
        return;
    }
    
    productsContainer.innerHTML = productsToDisplay.map(product => `
        <div class="product-card" data-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-category">${formatCategory(product.category)}</p>
                <div class="product-rating">
                    ${getStarRating(product.rating)}
                    <span>(${product.reviews})</span>
                </div>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <div class="product-actions">
                    <button class="btn btn-outline btn-wishlist" data-id="${product.id}">
                        <i class="far fa-heart"></i> Wishlist
                    </button>
                    <button class="btn btn-primary btn-add-to-cart" data-id="${product.id}">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add event listeners to the new elements
    addProductEventListeners();
}

// Format category name
function formatCategory(category) {
    return category
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

// Generate star rating HTML
function getStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === fullStars + 1 && hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    
    return stars;
}

// Add event listeners to product cards and buttons
function addProductEventListeners() {
    // Product card click
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
            // Don't navigate if a button was clicked
            if (e.target.closest('button')) return;
            
            const productId = card.dataset.id;
            // In a real app, you would navigate to the product detail page
            // window.location.href = `product.html?id=${productId}`;
            showToast('Product detail page would open here', 'info');
        });
    });
    
    // Add to cart button
    document.querySelectorAll('.btn-add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = button.dataset.id;
            addToCart(productId);
        });
    });
    
    // Wishlist button
    document.querySelectorAll('.btn-wishlist').forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = button.dataset.id;
            toggleWishlist(productId, button);
        });
    });
}

// Add to cart function
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id == productId);
    if (!product) return;

    // Get or initialize cart from localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.id == productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity,
            image: product.image,
            category: product.category
        });
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update UI
    updateCartCount();
    
    // Show success message
    showToast(`${product.name} added to cart`, 'success');
    
    // If on cart page, update the cart display
    if (typeof renderCart === 'function') {
        renderCart();
    }
}

// Toggle wishlist
function toggleWishlist(productId, button) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const index = wishlist.indexOf(productId);
    
    if (index === -1) {
        // Add to wishlist
        wishlist.push(productId);
        button.innerHTML = '<i class="fas fa-heart"></i> In Wishlist';
        button.classList.add('active');
        showToast('Added to wishlist', 'success');
    } else {
        // Remove from wishlist
        wishlist.splice(index, 1);
        button.innerHTML = '<i class="far fa-heart"></i> Wishlist';
        button.classList.remove('active');
        showToast('Removed from wishlist', 'info');
    }
    
    // Save to localStorage
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Update cart count in header
function updateCartCount() {
    if (!cartCount) return;
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
}

// Handle search
function handleSearch() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    
    if (!searchTerm) {
        displayProducts(products);
        return;
    }
    
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    
    displayProducts(filteredProducts);
}

// Voice search
function startVoiceSearch() {
    if ('webkitSpeechRecognition' in window) {
        const recognition = new webkitSpeechRecognition();
        recognition.lang = 'en-US';
        
        recognition.onstart = () => {
            searchInput.placeholder = 'Listening...';
            showToast('Listening... Speak now.', 'info');
        };
        
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            searchInput.value = transcript;
            handleSearch();
        };
        
        recognition.onerror = (event) => {
            console.error('Speech recognition error', event.error);
            showToast('Error: ' + event.error, 'error');
        };
        
        recognition.onend = () => {
            searchInput.placeholder = 'Search products...';
        };
        
        recognition.start();
    } else {
        showToast('Voice search is not supported in your browser', 'error');
    }
}

// Filter products by category
function filterProducts() {
    const category = categoryFilter.value;
    
    if (!category) {
        displayProducts(products);
        return;
    }
    
    const filteredProducts = products.filter(product => 
        product.category === category
    );
    
    displayProducts(filteredProducts);
}

// Sort products
function sortProducts() {
    const sortByValue = sortBy.value;
    let sortedProducts = [...products];
    
    switch (sortByValue) {
        case 'price-low':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'rating':
            sortedProducts.sort((a, b) => b.rating - a.rating);
            break;
        default:
            // Default sorting (featured)
            break;
    }
    
    displayProducts(sortedProducts);
}

// Show toast notification
function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toast-container') || document.body;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    toastContainer.appendChild(toast);
    
    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }, 10);
}
