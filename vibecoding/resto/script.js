const menuData = [
    // South Indian
    {
        id: 1,
        category: 'south-indian',
        name: 'Masala Dosa',
        price: '₹120',
        detail: 'Crispy rice pancake filled with spiced potatoes, served with coconut chutney and sambar.',
        image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 2,
        category: 'south-indian',
        name: 'Paneer Ghee Roast',
        price: '₹280',
        detail: 'Soft paneer cubes sautéed in a rich, spicy ghee-based masala from Mangalore.',
        image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97eb4?q=80&w=2070&auto=format&fit=crop'
    },
    // Veg
    {
        id: 3,
        category: 'veg',
        name: 'Paneer Butter Masala',
        price: '₹220',
        detail: 'Creamy tomato-based curry with soft cottage cheese and aromatic spices.',
        image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 4,
        category: 'veg',
        name: 'Dal Makhani',
        price: '₹180',
        detail: 'Slow-cooked black lentils in creamy gravy, finished with butter and cream.',
        image: 'https://images.unsplash.com/photo-1546833999-b9f1816f994c?q=80&w=2070&auto=format&fit=crop'
    },
    // Non-Veg
    {
        id: 5,
        category: 'nonveg',
        name: 'Chicken Biryani',
        price: '₹350',
        detail: 'Aromatic basmati rice cooked with succulent chicken pieces and signature spices.',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 6,
        category: 'nonveg',
        name: 'Butter Chicken',
        price: '₹320',
        detail: 'Tandoori chicken simmered in a rich, buttery tomato sauce.',
        image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?q=80&w=2070&auto=format&fit=crop'
    },
    // Chinese
    {
        id: 7,
        category: 'chinese',
        name: 'Chilli Paneer',
        price: '₹240',
        detail: 'Indo-Chinese style cottage cheese tossed in a spicy and tangy chilli sauce.',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 8,
        category: 'chinese',
        name: 'Vegetable Noodles',
        price: '₹190',
        detail: 'Stir-fried noodles with crisp vegetables and traditional Chinese seasonings.',
        image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=2070&auto=format&fit=crop'
    }
];

function displayMenuItems(items) {
    const grid = document.getElementById('menu-grid');
    grid.innerHTML = items.map(item => `
        <div class="col-md-4 col-lg-3">
            <div class="menu-item-card" onclick="showDishDetails(${item.id})">
                <img src="${item.image}" class="menu-item-img" alt="${item.name}">
                <div class="menu-item-body">
                    <h4 class="mb-2">${item.name}</h4>
                    <p class="text-secondary small mb-3 text-truncate">${item.detail}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="price-tag">${item.price}</span>
                        <button class="btn btn-sm btn-outline-primary rounded-pill">View</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function filterMenu(category) {
    // Update category active state
    document.querySelectorAll('.category-card').forEach(card => {
        card.style.borderColor = 'transparent';
    });
    const activeCard = document.getElementById(`cat-${category}`);
    if (activeCard) {
        activeCard.style.border = '2px solid var(--primary-red)';
    }

    const filtered = menuData.filter(item => item.category === category);
    displayMenuItems(filtered);
    
    // Scroll to grid
    document.getElementById('menu-grid').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showDishDetails(id) {
    const item = menuData.find(i => i.id === id);
    if (!item) return;

    document.getElementById('modalTitle').innerText = item.name;
    document.getElementById('modalImg').src = item.image;
    document.getElementById('modalPrice').innerText = item.price;
    document.getElementById('modalDetail').innerText = item.detail;

    const modal = new bootstrap.Modal(document.getElementById('dishModal'));
    modal.show();
}

function placeOrder() {
    alert('Thank you for your order! Our chef has started preparing your delicious meal.');
    const modalElement = document.getElementById('dishModal');
    const modal = bootstrap.Modal.getInstance(modalElement);
    modal.hide();
}

// Initialize with all items or specific category
window.onload = () => {
    // Just show all by default or first category
    displayMenuItems(menuData);
};
