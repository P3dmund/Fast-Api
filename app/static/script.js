document.addEventListener('DOMContentLoaded', () => {
    const itemForm = document.getElementById('itemForm');
    const itemList = document.getElementById('itemList');

    // Fetch and display all items
    async function fetchItems() {
        const response = await fetch('/items/');
        const items = await response.json();
        itemList.innerHTML = '';
        items.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'item';
            itemElement.innerHTML = `
                <h3>${item.name}</h3>
                <p>${item.description || 'No description'}</p>
                <p>Price: $${item.price || 0}</p>
                <p>Quantity: ${item.quantity || 0}</p>
                <button onclick="deleteItem('${item.id}')">Delete</button>
            `;
            itemList.appendChild(itemElement);
        });
    }

    // Create new item
    itemForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const newItem = {
            name: document.getElementById('name').value,
            description: document.getElementById('description').value,
            price: parseFloat(document.getElementById('price').value) || 0,
            quantity: parseInt(document.getElementById('quantity').value) || 0
        };

        await fetch('/items/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newItem)
        });

        itemForm.reset();
        fetchItems();
    });

    // Delete item
    window.deleteItem = async (itemId) => {
        await fetch(`/items/${itemId}`, { method: 'DELETE' });
        fetchItems();
    };

    // Initial load
    fetchItems();
});