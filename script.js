document.addEventListener('DOMContentLoaded', () => {
    let cart = JSON.parse(localStorage.getItem('lelosCart')) || [];
    let activeItem = null;

    // Elements
    const menuCards = document.querySelectorAll('.menu-card');
    const modal = document.getElementById('item-modal');
    const closeModal = document.querySelector('.close-modal');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalPrice = document.getElementById('modal-price');
    const modalDesc = document.getElementById('modal-desc');
    const modalAddBtn = document.getElementById('modal-add-btn');

    const cartBtn = document.getElementById('cart-btn');
    const cartDrawer = document.getElementById('cart-drawer');
    const closeCart = document.getElementById('close-cart');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');

    // 1. Tap/Click Menu Card to Open Large Image Modal
    menuCards.forEach(card => {
        card.addEventListener('click', () => {
            const name = card.dataset.name;
            const price = parseFloat(card.dataset.price);
            const img = card.querySelector('img').src;
            const desc = card.dataset.desc;

            activeItem = { name, price };

            if (modal) {
                modalImg.src = img;
                modalImg.alt = name;
                modalTitle.textContent = name;
                modalPrice.textContent = `N$${price.toFixed(2)}`;
                modalDesc.textContent = desc;
                modal.classList.add('open');
            }
        });
    });

    if (closeModal) {
        closeModal.addEventListener('click', () => modal.classList.remove('open'));
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('open');
        });
    }

    // 2. Category Filtering on Menu Page
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;

            menuCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 3. Interactive Cart / Order Drawer
    function updateCartUI() {
        localStorage.setItem('lelosCart', JSON.stringify(cart));
        if (cartCount) cartCount.textContent = cart.length;

        if (cartItemsContainer && cartTotal) {
            cartItemsContainer.innerHTML = '';
            let total = 0;

            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<p style="color:#777;">Your order is empty. Tap any menu item to add it!</p>';
            } else {
                cart.forEach((item, index) => {
                    total += item.price;
                    const row = document.createElement('div');
                    row.className = 'cart-item-row';
                    row.innerHTML = `
                        <span>${item.name} - N$${item.price.toFixed(2)}</span>
                        <button class="remove-item" data-index="${index}">Remove</button>
                    `;
                    cartItemsContainer.appendChild(row);
                });
            }

            cartTotal.textContent = total.toFixed(2);

            document.querySelectorAll('.remove-item').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const idx = parseInt(e.target.dataset.index);
                    cart.splice(idx, 1);
                    updateCartUI();
                });
            });
        }
    }

    if (modalAddBtn) {
        modalAddBtn.addEventListener('click', () => {
            if (activeItem) {
                cart.push(activeItem);
                updateCartUI();
                modal.classList.remove('open');
                cartDrawer.classList.add('open');
            }
        });
    }

    if (cartBtn) {
        cartBtn.addEventListener('click', () => cartDrawer.classList.add('open'));
    }

    if (closeCart) {
        closeCart.addEventListener('click', () => cartDrawer.classList.remove('open'));
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Please add at least one item before placing an order.');
                return;
            }
            alert('Thank you! Your order has been sent to Lelo\'s Cafe. Call +264 0612345 if you need anything!');
            cart = [];
            updateCartUI();
            cartDrawer.classList.remove('open');
        });
    }

    // 4. Interactive Contact Form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('sender-name').value;
            const feedback = document.getElementById('form-feedback');
            feedback.textContent = `Thanks, ${name}! Your message has been received. We'll reply shortly or you can reach us at +264 0612345.`;
            contactForm.reset();
        });
    }

    updateCartUI();
});