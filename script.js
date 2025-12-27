// Cart Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Get or create user ID for cart
function getUserId() {
    let userId = localStorage.getItem('userId');
    if (!userId) {
        userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('userId', userId);
    }
    return userId;
}

// Load cart from MongoDB
async function loadCartFromDB() {
    try {
        const userId = getUserId();
        const response = await fetch(`/api/cart/${userId}`);
        if (response.ok) {
            const dbCart = await response.json();
            if (Array.isArray(dbCart) && dbCart.length > 0) {
                cart = dbCart;
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartCount();
            }
        }
    } catch (error) {
        console.error('Error loading cart from database:', error);
        // Fallback to localStorage
    }
}

// Save cart to MongoDB
async function saveCartToDB() {
    try {
        const userId = getUserId();
        await fetch(`/api/cart/${userId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ items: cart })
        });
    } catch (error) {
        console.error('Error saving cart to database:', error);
        // Continue with localStorage as fallback
    }
}

// Initialize cart count
updateCartCount();
// Load cart from database on page load
loadCartFromDB();

// Add to cart function
async function addToCart(productId, productName, productPrice, productImage) {
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: parseFloat(productPrice),
            image: productImage,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    await saveCartToDB();
    updateCartCount();
    showNotification(`${productName} added to cart!`);
}

// Update cart count display
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = count;
        cartCountElement.style.display = count > 0 ? 'flex' : 'none';
    }
}

// Open cart modal
function openCart() {
    const modal = document.getElementById('cart-modal');
    if (modal) {
        modal.style.display = 'block';
        renderCart();
    }
}

// Close cart modal
function closeCart() {
    const modal = document.getElementById('cart-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('cart-modal');
    if (event.target === modal) {
        closeCart();
    }
}

// Render cart items
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        if (cartTotal) cartTotal.textContent = 'Total: Rs. 0';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">Rs. ${item.price.toLocaleString('en-IN')}</div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart('${item.id}')">Remove</button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (cartTotal) {
        cartTotal.textContent = `Total: Rs. ${total.toLocaleString('en-IN')}`;
    }
}

// Update quantity
async function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            await removeFromCart(productId);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            await saveCartToDB();
            updateCartCount();
            renderCart();
        }
    }
}

// Remove from cart
async function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    await saveCartToDB();
    updateCartCount();
    renderCart();
    showNotification('Item removed from cart');
}

// Checkout function
async function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // Show checkout form
    const checkoutForm = document.getElementById('checkout-form-container');
    if (checkoutForm) {
        checkoutForm.style.display = 'block';
        document.getElementById('cart-items').style.display = 'none';
        document.getElementById('checkout-btn').style.display = 'none';
    }
}

// Submit order
async function submitOrder(event) {
    event.preventDefault();
    
    const formData = {
        name: document.getElementById('checkout-name').value,
        email: document.getElementById('checkout-email').value,
        phone: document.getElementById('checkout-phone').value,
        address: document.getElementById('checkout-address').value,
        city: document.getElementById('checkout-city').value,
        zip: document.getElementById('checkout-zip').value,
        paymentMethod: document.getElementById('payment-method').value,
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    };
    
    try {
        // Validate cart is not empty
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        
        const response = await fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });
        
        let result;
        try {
            result = await response.json();
        } catch (parseError) {
            console.error('JSON parse error:', parseError);
            throw new Error('Server returned invalid response. Please check if MongoDB is running.');
        }
        
        if (!response.ok) {
            throw new Error(result.error || `Server error (${response.status})`);
        }
        
        if (result.success) {
            // Clear cart
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            await saveCartToDB();
            updateCartCount();
            
            // Show success message
            document.getElementById('checkout-form-container').innerHTML = `
                <div class="success-message">
                    <h2>Order Placed Successfully! 🎉</h2>
                    <p>Thank you for your order. Your order ID is: <strong>${result.orderId}</strong></p>
                    <p>We'll send you a confirmation email shortly.</p>
                    <button onclick="closeCart(); window.location.reload();" class="submit-btn">Continue Shopping</button>
                </div>
            `;
        } else {
            throw new Error(result.error || 'Order failed');
        }
    } catch (error) {
        console.error('Order submission error:', error);
        alert('Error placing order: ' + error.message);
    }
}

// Submit review
async function submitReview(event) {
    event.preventDefault();
    
    // Get active star rating
    let rating = 5;
    document.querySelectorAll('.star').forEach((star, index) => {
        if (star.classList.contains('active')) {
            rating = Math.max(rating, index + 1);
        }
    });
    
    const formData = {
        name: document.getElementById('reviewer-name').value.trim(),
        email: document.getElementById('reviewer-email').value.trim(),
        rating: rating,
        comment: document.getElementById('review-comment').value.trim()
    };
    
    // Validate form
    if (!formData.name || !formData.comment) {
        alert('Please fill in your name and review comment.');
        return;
    }
    
    try {
        const response = await fetch('/api/reviews', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });
        
        let result;
        try {
            result = await response.json();
        } catch (parseError) {
            console.error('JSON parse error:', parseError);
            throw new Error('Server returned invalid response. Please check if MongoDB is running.');
        }
        
        if (!response.ok) {
            throw new Error(result.error || `Server error (${response.status})`);
        }
        
        if (result.success) {
            document.getElementById('review-form').reset();
            // Reset stars to default (3 stars)
            setRating(3);
            await loadReviews();
            showNotification('Thank you for your review!');
        } else {
            throw new Error(result.error || 'Failed to submit review');
        }
    } catch (error) {
        console.error('Review submission error:', error);
        alert('Error submitting review: ' + error.message);
    }
}

// Star rating
function setRating(rating) {
    const stars = document.querySelectorAll('.star');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

// Load reviews
async function loadReviews() {
    try {
        const response = await fetch('/api/reviews');
        const reviews = await response.json();
        
        const reviewsList = document.getElementById('reviews-list');
        if (reviewsList) {
            if (reviews.length === 0) {
                reviewsList.innerHTML = '<p style="text-align:center; color:#999;">No reviews yet. Be the first to review!</p>';
                return;
            }
            
            reviewsList.innerHTML = reviews.map(review => `
                <div class="review-card">
                    <div class="review-header">
                        <div>
                            <div class="reviewer-name">${review.name}</div>
                            <div class="review-date">${new Date(review.date).toLocaleDateString()}</div>
                        </div>
                        <div class="review-rating">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
                    </div>
                    <div class="review-text">${review.comment}</div>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Error loading reviews:', error);
    }
}

// Show blog detail function (global)
window.showBlogDetail = async function(postId) {
    if (!postId) {
        console.error('No post ID provided');
        return;
    }
    try {
        const response = await fetch(`/api/blog/${postId}`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const post = await response.json();
        
        // Hide blog list, show detail
        const section = document.querySelector('.section');
        const blogDetail = document.getElementById('blog-detail');
        
        if (section) section.style.display = 'none';
        if (blogDetail) {
            blogDetail.style.display = 'block';
            const titleEl = document.getElementById('blog-title');
            const metaEl = document.getElementById('blog-meta');
            const imageEl = document.getElementById('blog-image');
            const contentEl = document.getElementById('blog-content');
            
            if (titleEl) titleEl.textContent = post.title || 'Untitled';
            if (metaEl) metaEl.textContent = `Published on ${post.date ? new Date(post.date).toLocaleDateString() : 'Recent'}`;
            if (imageEl) {
                imageEl.src = post.image || 'images/banner.jpeg';
                imageEl.alt = post.title || 'Blog post image';
            }
            if (contentEl) {
                // If content is HTML, use innerHTML, otherwise use textContent and format
                const content = post.content || post.excerpt || 'No content available';
                contentEl.innerHTML = content.replace(/\n/g, '<br>');
            }
            
            // Update URL without reloading
            if (window.location.pathname.includes('blog.html')) {
                window.history.pushState({ postId }, '', `blog.html?id=${postId}`);
            }
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    } catch (err) {
        console.error('Error loading blog post:', err);
        alert('Error loading blog post: ' + err.message);
    }
};

// Load blog posts
async function loadBlogPosts() {
    try {
        const response = await fetch('/api/blog');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const posts = await response.json();
        
        if (!Array.isArray(posts)) {
            console.error('Invalid response format:', posts);
            return [];
        }
        
        const blogGrid = document.getElementById('blog-grid');
        if (blogGrid) {
            if (posts.length === 0) {
                blogGrid.innerHTML = '<p style="text-align:center; color:#999; padding:40px;">No blog posts available yet. Check back soon!</p>';
                return [];
            }
            
            blogGrid.innerHTML = posts.map(post => {
                // Get post ID - should already be a string from server
                let postId = '';
                if (post._id) {
                    postId = typeof post._id === 'string' ? post._id : 
                             (typeof post._id === 'object' && post._id.toString ? post._id.toString() : 
                             String(post._id));
                } else if (post.id) {
                    postId = typeof post.id === 'string' ? post.id : String(post.id);
                }
                
                if (!postId) {
                    console.warn('Post missing ID:', post);
                    return '';
                }
                
                // Escape the postId to prevent XSS and ensure proper URL encoding
                const escapedPostId = postId.replace(/'/g, "\\'");
                
                const postDate = post.date ? new Date(post.date).toLocaleDateString() : 'Recent';
                const excerpt = post.excerpt || (post.content ? 
                    (typeof post.content === 'string' ? post.content.substring(0, 150) : 'No excerpt available') + '...' : 
                    'No excerpt available');
                
                return `
                <div class="blog-card" onclick="showBlogDetail('${escapedPostId}')" style="cursor: pointer;">
                    <img src="${post.image || 'images/banner.jpeg'}" alt="${post.title || 'Blog post'}" class="blog-image" onerror="this.src='images/banner.jpeg'">
                    <div class="blog-content">
                        <div class="blog-title">${post.title || 'Untitled'}</div>
                        <div class="blog-date">${postDate}</div>
                        <div class="blog-excerpt">${excerpt}</div>
                        <a href="#" class="read-more" onclick="event.stopPropagation(); event.preventDefault(); showBlogDetail('${escapedPostId}'); return false;">Read More →</a>
                    </div>
                </div>
            `;
            }).filter(html => html !== '').join('');
        }
        return posts;
    } catch (error) {
        console.error('Error loading blog posts:', error);
        const blogGrid = document.getElementById('blog-grid');
        if (blogGrid) {
            blogGrid.innerHTML = '<p style="text-align:center; color:#d63384; padding:40px;">Error loading blog posts. Please refresh the page.</p>';
        }
        return [];
    }
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #d63384;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Load reviews if review section exists
    if (document.getElementById('reviews-list')) {
        loadReviews();
    }
    // Load blog posts if blog grid exists
    if (document.getElementById('blog-grid')) {
        loadBlogPosts().then(posts => {
            console.log('Blog posts loaded:', posts.length);
        }).catch(err => {
            console.error('Failed to load blog posts:', err);
        });
    }
});

