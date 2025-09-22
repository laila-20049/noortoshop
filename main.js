// ===== Scroll to Products =====
function scrollToProducts() {
    const productsSection = document.getElementById('products');
    productsSection.scrollIntoView({ behavior: 'smooth' });
}

// ===== Modal functionality =====
const modal = document.createElement('div');
modal.className = 'modal';
document.body.appendChild(modal);

function openModal(name, description, price, image) {
    modal.innerHTML = `
        <div class="modal-content">
            <span class="modal-close">&times;</span>
            <div class="modal-body">
                <img src="${image}" alt="${name}" class="modal-image">
                <div class="modal-info">
                    <h3>${name}</h3>
                    <p>${description}</p>
                    <div class="modal-price">${price}DH</div>
                    <button class="modal-add-btn">Ajouter au panier</button>
                </div>
            </div>
        </div>
    `;
    modal.classList.add('active');

    // Close modal
    modal.querySelector('.modal-close').onclick = () => modal.classList.remove('active');

    // Add to cart from modal
    modal.querySelector('.modal-add-btn').onclick = () => {
        addToCart(name, price, image);
        modal.classList.remove('active');
    };
}

// ===== Cart functionality =====
let cart = [];

const cartSidebar = document.createElement('div');
cartSidebar.className = 'cart-sidebar';
cartSidebar.innerHTML = `
    <div class="cart-header">
        <h3>Panier</h3>
        <button class="cart-close">&times;</button>
    </div>
    <div class="cart-items"></div>
    <div class="cart-footer">
        <div class="cart-total">Total: 0DH</div>
        <button class="checkout-btn">Checkout</button>
    </div>
`;
document.body.appendChild(cartSidebar);

const cartOverlay = document.createElement('div');
cartOverlay.className = 'cart-overlay';
document.body.appendChild(cartOverlay);

// Toggle cart sidebar
function toggleCart() {
    cartSidebar.classList.toggle('active');
    cartOverlay.classList.toggle('active');
}

cartSidebar.querySelector('.cart-close').onclick = toggleCart;
cartOverlay.onclick = toggleCart;

// Add item to cart
function addToCart(name, price, image) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ name, price, image, quantity: 1 });
    }
    updateCartUI();
}

// Remove item from cart
function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    updateCartUI();
}

// Update cart UI
function updateCartUI() {
    const cartItemsContainer = cartSidebar.querySelector('.cart-items');
    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${item.price}DH</div>
                <div class="cart-item-controls">
                    <button class="quantity-btn minus">-</button>
                    <span class="quantity-display">${item.quantity}</span>
                    <button class="quantity-btn plus">+</button>
                    <button class="remove-btn">Supprimer</button>
                </div>
            </div>
        `;
        cartItem.querySelector('.minus').onclick = () => {
            if(item.quantity > 1) item.quantity--;
            updateCartUI();
        };
        cartItem.querySelector('.plus').onclick = () => {
            item.quantity++;
            updateCartUI();
        };
        cartItem.querySelector('.remove-btn').onclick = () => removeFromCart(item.name);

        cartItemsContainer.appendChild(cartItem);
    });

    cartSidebar.querySelector('.cart-total').textContent = `Total: ${total}DH`;
    document.getElementById('cart-count').textContent = cart.reduce((acc, item) => acc + item.quantity, 0);
}

// ===== Initialize "Ajouter au panier" buttons =====
document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const parent = btn.closest('.product-card');
        const name = parent.querySelector('.product-title').textContent;
        const description = parent.querySelector('.product-description').textContent;
        const price = parseInt(parent.querySelector('.product-price').textContent.replace('DH',''));
        const image = parent.querySelector('.product-image').src;
        addToCart(name, price, image);
    });
});

// ===== Checkout button - WhatsApp =====
cartSidebar.querySelector('.checkout-btn').onclick = () => {
    if(cart.length === 0){
        alert("Votre panier est vide !");
        return;
    }

    let message = "Bonjour, je souhaite commander ces produits :%0A";
    cart.forEach(item => {
        message += `${item.name} - ${item.quantity} x ${item.price}DH%0A`;
    });

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    message += `Total: ${total}DH`;

    const phoneNumber = "212619646265"; // <-- Remplace par ton numéro WhatsApp
    const url = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(url, "_blank");
};
