// DOM Elements
const checkoutForm = document.getElementById('checkout-form');
const checkoutItems = document.getElementById('checkout-items');
const subtotalElement = document.getElementById('subtotal');
const shippingElement = document.getElementById('shipping');
const taxElement = document.getElementById('tax');
const totalElement = document.getElementById('total');
const couponInput = document.getElementById('coupon-input');
const applyCouponBtn = document.getElementById('apply-coupon');
const orderNumberElement = document.getElementById('order-number');
const orderDateElement = document.getElementById('order-date');
const orderTotalElement = document.getElementById('order-total');
const confirmationModal = document.getElementById('confirmation-modal');
const closeModal = document.querySelector('.close-modal');

// Coupon codes (in a real app, this would be handled by the server)
const COUPONS = {
    'SAVE10': { discount: 0.1, type: 'percentage' },
    'FREESHIP': { discount: 0, type: 'free_shipping' },
    '20OFF': { discount: 0.2, type: 'percentage' }
};

let appliedCoupon = null;

// Initialize the checkout page
document.addEventListener('DOMContentLoaded', () => {
    renderCheckoutItems();
    updateOrderSummary();
    updateCartCount();
    
    // Add event listeners
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckout);
    }
    
    if (applyCouponBtn) {
        applyCouponBtn.addEventListener('click', applyCoupon);
    }
    
    if (couponInput) {
        couponInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                applyCoupon();
            }
        });
    }
    
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            confirmationModal.classList.remove('active');
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === confirmationModal) {
            confirmationModal.classList.remove('active');
        }
    });
});

// Render checkout items
function renderCheckoutItems() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        // Redirect to cart if empty
        window.location.href = 'cart.html';
        return;
    }
    
    checkoutItems.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="checkout-item-details">
                <h4 class="checkout-item-title">${item.name}</h4>
                <p class="checkout-item-price">$${item.price.toFixed(2)}</p>
                <p class="checkout-item-quantity">Qty: ${item.quantity}</p>
            </div>
        </div>
    `).join('');
}

// Update order summary
function updateOrderSummary() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let shipping = subtotal > 50 ? 0 : 5.99; // Free shipping over $50
    const tax = subtotal * 0.1; // 10% tax
    
    // Apply coupon if valid
    let discount = 0;
    if (appliedCoupon) {
        if (appliedCoupon.type === 'percentage') {
            discount = subtotal * appliedCoupon.discount;
        } else if (appliedCoupon.type === 'free_shipping') {
            shipping = 0;
        }
    }
    
    const total = subtotal + tax + shipping - discount;
    
    // Update the UI
    subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    shippingElement.textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    taxElement.textContent = `$${tax.toFixed(2)}`;
    totalElement.textContent = `$${total.toFixed(2)}`;
    
    // Update order confirmation details
    if (orderNumberElement && orderDateElement && orderTotalElement) {
        orderNumberElement.textContent = `#${Math.floor(100000 + Math.random() * 900000)}`;
        orderDateElement.textContent = new Date().toLocaleDateString();
        orderTotalElement.textContent = `$${total.toFixed(2)}`;
    }
    
    return { subtotal, shipping, tax, discount, total };
}

// Apply coupon
function applyCoupon() {
    const code = couponInput.value.trim().toUpperCase();
    
    if (!code) {
        showToast('Please enter a coupon code', 'error');
        return;
    }
    
    if (COUPONS[code]) {
        appliedCoupon = COUPONS[code];
        showToast('Coupon applied successfully!', 'success');
        updateOrderSummary();
    } else {
        showToast('Invalid coupon code', 'error');
    }
}

// Handle checkout form submission
function handleCheckout(e) {
    e.preventDefault();
    
    // In a real app, you would validate the form and process the payment
    // For this demo, we'll just show the order confirmation
    
    // Get form values
    const formData = new FormData(checkoutForm);
    const formValues = Object.fromEntries(formData.entries());
    
    // Validate required fields
    const requiredFields = ['email', 'first-name', 'last-name', 'address', 'city', 'country', 'postal-code', 'phone'];
    const missingFields = requiredFields.filter(field => !formValues[field]);
    
    if (missingFields.length > 0) {
        showToast(`Please fill in all required fields: ${missingFields.join(', ')}`, 'error');
        return;
    }
    
    // Validate payment method
    const paymentMethod = document.querySelector('input[name="payment"]:checked');
    if (!paymentMethod) {
        showToast('Please select a payment method', 'error');
        return;
    }
    
    // If credit card is selected, validate card details
    if (paymentMethod.value === 'credit-card') {
        const cardNumber = document.getElementById('card-number').value;
        const cardName = document.getElementById('card-name').value;
        const expiry = document.getElementById('expiry').value;
        const cvv = document.getElementById('cvv').value;
        
        if (!cardNumber || !cardName || !expiry || !cvv) {
            showToast('Please fill in all credit card details', 'error');
            return;
        }
        
        // Simple card validation
        if (!/^\d{16}$/.test(cardNumber.replace(/\s/g, ''))) {
            showToast('Please enter a valid 16-digit card number', 'error');
            return;
        }
        
        if (!/^\d{3,4}$/.test(cvv)) {
            showToast('Please enter a valid CVV', 'error');
            return;
        }
        
        if (!/^\d{2}\/\d{2}$/.test(expiry)) {
            showToast('Please enter a valid expiry date (MM/YY)', 'error');
            return;
        }
    }
    
    // Process the order
    processOrder(formValues);
}

// Process the order
function processOrder(orderData) {
    // In a real app, you would send this data to your server
    // For this demo, we'll just show the confirmation
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const orderSummary = updateOrderSummary();
    
    // Create order object
    const order = {
        id: `ORD-${Date.now()}`,
        date: new Date().toISOString(),
        items: [...cart],
        shippingAddress: {
            name: `${orderData['first-name']} ${orderData['last-name']}`,
            street: orderData.address,
            apartment: orderData.apartment || '',
            city: orderData.city,
            country: orderData.country,
            postalCode: orderData['postal-code'],
            phone: orderData.phone
        },
        payment: {
            method: document.querySelector('input[name="payment"]:checked').value,
            // In a real app, you would never store card details like this
            // This is just for demo purposes
            cardLast4: document.getElementById('card-number')?.value.slice(-4) || '****'
        },
        subtotal: orderSummary.subtotal,
        shipping: orderSummary.shipping,
        tax: orderSummary.tax,
        discount: orderSummary.discount,
        total: orderSummary.total,
        status: 'processing'
    };
    
    // Save order to localStorage (in a real app, this would be saved to a database)
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Clear cart
    localStorage.removeItem('cart');
    updateCartCount();
    
    // Show confirmation
    showOrderConfirmation(order);
}

// Show order confirmation
function showOrderConfirmation(order) {
    // Update order details in the modal
    orderNumberElement.textContent = order.id;
    orderDateElement.textContent = new Date(order.date).toLocaleDateString();
    orderTotalElement.textContent = `$${order.total.toFixed(2)}`;
    
    // Show the modal
    confirmationModal.classList.add('active');
    
    // In a real app, you might want to redirect to a thank you page
    // setTimeout(() => {
    //     window.location.href = 'thank-you.html';
    // }, 5000);
}

// Show toast notification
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