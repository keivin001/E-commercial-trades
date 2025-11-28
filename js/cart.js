// DOM Elements
const cartItemsList = document.getElementById('cart-items-list');
const emptyCart = document.getElementById('empty-cart');
const orderSummary = document.getElementById('order-summary');
const checkoutBtn = document.getElementById('checkout-btn');
const savedItemsList = document.getElementById('saved-items-list');
const emptySaved = document.getElementById('empty-saved');

// Initialize the cart page
document.addEventListener('DOMContentLoaded', () => {
    renderCart();
    updateCartCount();
    updateOrderSummary();
    
    // Enable/disable checkout button based on cart items
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    checkoutBtn.disabled = cart.length === 0;
});

// Render cart items
function renderCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const savedItems = JSON.parse(localStorage.getItem('savedForLater')) || [];
    
    // Render cart items
    if (cart.length > 0) {
        cartItemsList.innerHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h3>${item.name}</h3>
                    <p>$${item.price.toFixed(2)}</p>
                    <div class="item-actions">
                        <button class="btn-remove" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i> Remove
                        </button>
                        <button class="btn-save" onclick="saveForLater(${item.id})">
                            <i class="far fa-bookmark"></i> Save for later
                        </button>
                    </div>
                </div>
                <div class="item-quantity">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <div class="item-total">$${(item.price * item.quantity).toFixed(2)}</div>
            </div>
        `).join('');
        
        emptyCart.style.display = 'none';
    } else {
        cartItemsList.innerHTML = '';
        emptyCart.style.display = 'block';
    }
    
    // Render saved items
    if (savedItems.length > 0) {
        savedItemsList.innerHTML = savedItems.map(item => `
            <div class="saved-item" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)}</p>
                    <div class="item-actions">
                        <button class="btn-move" onclick="moveToCart('${item.id}')">
                            <i class="fas fa-shopping-cart"></i> Move to cart
                        </button>
                        <button class="btn-remove" onclick="removeFromSaved('${item.id}')">
                            <i class="fas fa-trash"></i> Remove
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
        
        emptySaved.style.display = 'none';
    } else {
        savedItemsList.innerHTML = '';
        emptySaved.style.display = 'block';
    }
}

// Update item quantity
function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) return;
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(item => item.id == productId);
    
    if (item) {
        item.quantity = newQuantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
        updateOrderSummary();
        updateCartCount();
    }
}

// Remove item from cart
function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(item => item.id == productId);
    
    if (item) {
        cart = cart.filter(item => item.id != productId);
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Update UI
        renderCart();
        updateOrderSummary();
        updateCartCount();
        
        // Show message
        showToast('Item removed from cart', 'info');
    }
    
    // Disable checkout button if cart is empty
    if (cart.length === 0) {
        checkoutBtn.disabled = true;
    }
}

// Save item for later
function saveForLater(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let savedItems = JSON.parse(localStorage.getItem('savedForLater')) || [];
    
    const itemIndex = cart.findIndex(item => item.id == productId);
    
    if (itemIndex > -1) {
        const [item] = cart.splice(itemIndex, 1);
        savedItems.push(item);
        
        // Save to localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        localStorage.setItem('savedForLater', JSON.stringify(savedItems));
        
        // Update UI
        renderCart();
        updateOrderSummary();
        updateCartCount();
        
        // Show message
        showToast('Item saved for later', 'info');
    }
    
    // Disable checkout button if cart is empty
    if (cart.length === 0) {
        checkoutBtn.disabled = true;
    }
}

// Move item to cart
function moveToCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let savedItems = JSON.parse(localStorage.getItem('savedForLater')) || [];
    
    const itemIndex = savedItems.findIndex(item => item.id == productId);
    
    if (itemIndex > -1) {
        const [item] = savedItems.splice(itemIndex, 1);
        
        // Check if item already in cart
        const existingItem = cart.find(cartItem => cartItem.id == item.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({...item, quantity: 1});
        }
        
        // Save to localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        localStorage.setItem('savedForLater', JSON.stringify(savedItems));
        
        // Update UI
        renderCart();
        updateOrderSummary();
        updateCartCount();
        
        // Enable checkout button
        checkoutBtn.disabled = false;
        
        // Show message
        showToast('Item moved to cart', 'success');
    }
}

// Remove item from saved
function removeFromSaved(productId) {
    let savedItems = JSON.parse(localStorage.getItem('savedForLater')) || [];
    
    savedItems = savedItems.filter(item => item.id != productId);
    localStorage.setItem('savedForLater', JSON.stringify(savedItems));
    
    // Update UI
    renderCart();
    
    // Show message
    showToast('Item removed', 'info');
}

// Update order summary
function updateOrderSummary() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1; // 10% tax
    const shipping = subtotal > 50 ? 0 : 5.99; // Free shipping over $50
    const total = subtotal + tax + shipping;
    
    orderSummary.innerHTML = `
        <div class="summary-row">
            <span>Subtotal (${cart.length} items)</span>
            <span>$${subtotal.toFixed(2)}</span>
        </div>
        <div class="summary-row">
            <span>Shipping</span>
            <span>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span>
        </div>
        <div class="summary-row">
            <span>Tax</span>
            <span>$${tax.toFixed(2)}</span>
        </div>
        <div class="summary-row total">
            <span>Total</span>
            <span>$${total.toFixed(2)}</span>
        </div>
    `;
}

// Proceed to checkout
function proceedToCheckout() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        showToast('Your cart is empty', 'error');
        return;
    }
    
    // In a real app, you would redirect to the checkout page
    // window.location.href = 'checkout.html';
    
    // For demo, show a message
    showToast('Proceeding to checkout...', 'info');
}

// Clear cart
function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        localStorage.removeItem('cart');
        renderCart();
        updateOrderSummary();
        updateCartCount();
        checkoutBtn.disabled = true;
        showToast('Cart cleared', 'info');
    }
}

// Show toast notification (redefined here in case it's not available)
function showToast(message, type = 'info') {
    let toastContainer = document.getElementById('toast-container');
    
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        document.body.appendChild(toastContainer);
    }
    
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

// Update cart count in header
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (!cartCount) return;
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
}