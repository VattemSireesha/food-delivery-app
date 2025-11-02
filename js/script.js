// Sample restaurant and menu data
const restaurants = [
    {
        id: 1,
        name: "Pizza Palace",
        cuisine: "Italian",
        rating: 4.5,
        deliveryTime: "30-45",
        image: "images/restaurants/pizza-palace.jpg",
        priceRange: "$$",
        isOpen: true,
        reviews: [
            { user: "John D.", rating: 5, comment: "Best pizza in town!" },
            { user: "Sarah M.", rating: 4, comment: "Great service, quick delivery" }
        ],
        specialOffers: ["20% off on first order", "Free delivery on orders above $30"]
    },
    {
        id: 2,
        name: "Burger Bistro",
        cuisine: "American",
        rating: 4.3,
        deliveryTime: "25-40",
        image: "images/restaurants/burger-bistro.jpg",
        priceRange: "$$",
        isOpen: true,
        reviews: [
            { user: "Mike R.", rating: 4, comment: "Juicy burgers, loved it!" },
            { user: "Emma S.", rating: 5, comment: "Best fries ever!" }
        ],
        specialOffers: ["Buy 1 Get 1 Free on Wednesdays"]
    },
    {
        id: 3,
        name: "Sushi Supreme",
        cuisine: "Japanese",
        rating: 4.7,
        deliveryTime: "35-50",
        image: "images/restaurants/sushi-supreme.jpg",
        priceRange: "$$$",
        isOpen: true,
        reviews: [
            { user: "Lisa K.", rating: 5, comment: "Fresh and delicious!" },
            { user: "David W.", rating: 4, comment: "Authentic taste" }
        ],
        specialOffers: ["10% off on sushi platters"]
    },
    {
        id: 4,
        name: "Spice Garden",
        cuisine: "Indian",
        rating: 4.6,
        deliveryTime: "40-55",
        image: "images/restaurants/spice-garden.jpg",
        priceRange: "$$",
        isOpen: true,
        reviews: [
            { user: "Raj P.", rating: 5, comment: "Authentic Indian flavors!" },
            { user: "Anna L.", rating: 4, comment: "Great variety of dishes" }
        ],
        specialOffers: ["Free naan with every curry"]
    }
];

const popularDishes = [
    {
        id: 1,
        name: "Margherita Pizza",
        restaurant: "Pizza Palace",
        price: 12.99,
        rating: 4.6,
        image: "images/dishes/margherita.jpg",
        category: "Pizza",
        description: "Fresh tomatoes, mozzarella, basil",
        dietary: ["vegetarian"],
        spicyLevel: 0,
        preparationTime: 20
    },
    {
        id: 2,
        name: "Classic Burger",
        restaurant: "Burger Bistro",
        price: 9.99,
        rating: 4.4,
        image: "images/dishes/burger.jpg",
        category: "Burgers",
        description: "Beef patty, lettuce, tomato, cheese",
        dietary: [],
        spicyLevel: 1,
        preparationTime: 15
    },
    {
        id: 3,
        name: "California Roll",
        restaurant: "Sushi Supreme",
        price: 14.99,
        rating: 4.8,
        image: "images/dishes/sushi.jpg",
        category: "Sushi",
        description: "Crab, avocado, cucumber",
        dietary: ["seafood"],
        spicyLevel: 0,
        preparationTime: 25
    },
    {
        id: 4,
        name: "Butter Chicken",
        restaurant: "Spice Garden",
        price: 15.99,
        rating: 4.7,
        image: "images/dishes/butter-chicken.jpg",
        category: "Curry",
        description: "Creamy tomato sauce with tender chicken",
        dietary: [],
        spicyLevel: 2,
        preparationTime: 30
    }
];

// Cart functionality
let cart = [];
const cartModal = document.getElementById('cartModal');
const cartCount = document.querySelector('.cart-count');

function updateCart() {
    cartCount.textContent = cart.length;
}

function toggleCart() {
    cartModal.style.display = cartModal.style.display === 'none' ? 'block' : 'none';
}

// Add restaurant cards
function createRestaurantCards() {
    const restaurantGrid = document.querySelector('.restaurant-grid');
    restaurants.forEach(restaurant => {
        const card = document.createElement('div');
        card.className = 'restaurant-card';
        card.innerHTML = `
            <img src="${restaurant.image}" alt="${restaurant.name}" onerror="this.src='images/placeholder.jpg'">
            <h3>${restaurant.name}</h3>
            <p>${restaurant.cuisine}</p>
            <div class="restaurant-info">
                <span>⭐ ${restaurant.rating}</span>
                <span>🕒 ${restaurant.deliveryTime} min</span>
            </div>
        `;
        restaurantGrid.appendChild(card);
    });
}

// Add dish cards
function createDishCards() {
    const dishesGrid = document.querySelector('.dishes-grid');
    popularDishes.forEach(dish => {
        const card = document.createElement('div');
        card.className = 'dish-card';
        card.innerHTML = `
            <img src="${dish.image}" alt="${dish.name}" onerror="this.src='images/placeholder.jpg'">
            <h3>${dish.name}</h3>
            <p>${dish.restaurant}</p>
            <div class="dish-info">
                <span>$${dish.price}</span>
                <span>⭐ ${dish.rating}</span>
            </div>
            <button onclick="addToCart(${dish.id})" class="add-to-cart">Add to Cart</button>
        `;
        dishesGrid.appendChild(card);
    });
}

// Add to cart functionality
function addToCart(dishId) {
    const dish = popularDishes.find(d => d.id === dishId);
    if (dish) {
        cart.push(dish);
        updateCart();
        showNotification(`Added ${dish.name} to cart!`);
    }
}

// Notification system
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Search functionality
const searchInput = document.querySelector('.search-bar input');
const searchButton = document.querySelector('.search-bar button');

searchButton.addEventListener('click', () => {
    const searchTerm = searchInput.value.toLowerCase();
    if (searchTerm) {
        const filteredRestaurants = restaurants.filter(restaurant => 
            restaurant.name.toLowerCase().includes(searchTerm) ||
            restaurant.cuisine.toLowerCase().includes(searchTerm)
        );
        // Update UI with filtered results
        updateSearchResults(filteredRestaurants);
    }
});

function updateSearchResults(results) {
    const restaurantGrid = document.querySelector('.restaurant-grid');
    restaurantGrid.innerHTML = '';
    
    if (results.length === 0) {
        restaurantGrid.innerHTML = '<p class="no-results">No restaurants found. Try a different search.</p>';
        return;
    }
    
    results.forEach(restaurant => {
        const card = document.createElement('div');
        card.className = 'restaurant-card';
        card.innerHTML = `
            <img src="${restaurant.image}" alt="${restaurant.name}" onerror="this.src='images/placeholder.jpg'">
            <h3>${restaurant.name}</h3>
            <p>${restaurant.cuisine}</p>
            <div class="restaurant-info">
                <span>⭐ ${restaurant.rating}</span>
                <span>🕒 ${restaurant.deliveryTime} min</span>
            </div>
        `;
        restaurantGrid.appendChild(card);
    });
}

// Filter functionality
function filterDishes(category = '', dietary = '', spicyLevel = -1) {
    const filteredDishes = popularDishes.filter(dish => {
        const categoryMatch = !category || dish.category === category;
        const dietaryMatch = !dietary || dish.dietary.includes(dietary);
        const spicyMatch = spicyLevel === -1 || dish.spicyLevel === spicyLevel;
        return categoryMatch && dietaryMatch && spicyMatch;
    });
    return filteredDishes;
}

// Order tracking system
const orders = [];
let orderCounter = 1;

function placeOrder(cartItems) {
    const order = {
        orderId: `ORD${orderCounter++}`,
        items: [...cartItems],
        status: 'preparing',
        placedAt: new Date(),
        estimatedDelivery: new Date(Date.now() + 45 * 60000), // 45 minutes from now
        trackingStages: [
            { name: 'Order Placed', completed: true, timestamp: new Date() },
            { name: 'Preparing', completed: false },
            { name: 'On the Way', completed: false },
            { name: 'Delivered', completed: false }
        ]
    };
    orders.push(order);
    return order.orderId;
}

function updateOrderStatus(orderId, newStatus) {
    const order = orders.find(o => o.orderId === orderId);
    if (order) {
        order.status = newStatus;
        const stageIndex = order.trackingStages.findIndex(stage => 
            stage.name.toLowerCase() === newStatus.toLowerCase()
        );
        if (stageIndex !== -1) {
            order.trackingStages[stageIndex].completed = true;
            order.trackingStages[stageIndex].timestamp = new Date();
        }
        updateOrderUI(order);
    }
}

// Review system
function addReview(restaurantId, review) {
    const restaurant = restaurants.find(r => r.id === restaurantId);
    if (restaurant) {
        restaurant.reviews.push(review);
        // Update restaurant rating
        const avgRating = restaurant.reviews.reduce((sum, r) => sum + r.rating, 0) / restaurant.reviews.length;
        restaurant.rating = Math.round(avgRating * 10) / 10;
        updateRestaurantUI(restaurant);
    }
}

// Special offers system
function getRestaurantOffers(restaurantId) {
    const restaurant = restaurants.find(r => r.id === restaurantId);
    return restaurant ? restaurant.specialOffers : [];
}

// Enhanced cart functionality
function updateCartUI() {
    const cartContent = document.createElement('div');
    cartContent.className = 'cart-content';
    
    let total = 0;
    cart.forEach(item => {
        total += item.price;
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>${item.restaurant}</p>
                <p>$${item.price.toFixed(2)}</p>
            </div>
            <button onclick="removeFromCart(${item.id})" class="remove-item">×</button>
        `;
        cartContent.appendChild(itemElement);
    });
    
    const totalElement = document.createElement('div');
    totalElement.className = 'cart-total';
    totalElement.innerHTML = `
        <h3>Total: $${total.toFixed(2)}</h3>
        <button onclick="checkout()" class="checkout-btn">Checkout</button>
    `;
    cartContent.appendChild(totalElement);
    
    cartModal.innerHTML = '';
    cartModal.appendChild(cartContent);
}

function removeFromCart(itemId) {
    const index = cart.findIndex(item => item.id === itemId);
    if (index !== -1) {
        cart.splice(index, 1);
        updateCart();
        updateCartUI();
    }
}

function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    const orderId = placeOrder(cart);
    showNotification(`Order placed successfully! Order ID: ${orderId}`);
    cart = [];
    updateCart();
    updateCartUI();
    cartModal.style.display = 'none';
    
    // Simulate order progress
    simulateOrderProgress(orderId);
}

function simulateOrderProgress(orderId) {
    setTimeout(() => updateOrderStatus(orderId, 'preparing'), 2000);
    setTimeout(() => updateOrderStatus(orderId, 'on the way'), 5000);
    setTimeout(() => updateOrderStatus(orderId, 'delivered'), 8000);
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    createRestaurantCards();
    createDishCards();
    updateCart();
    
    // Add cart button event listener
    document.querySelector('.cart-btn').addEventListener('click', toggleCart);
    
    // Close cart when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });

    // Initialize filters
    const categories = [...new Set(popularDishes.map(dish => dish.category))];
    const dietary = [...new Set(popularDishes.flatMap(dish => dish.dietary))];
    
    // Create filter UI
    createFilterUI(categories, dietary);
});