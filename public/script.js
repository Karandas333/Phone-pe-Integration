document.addEventListener('DOMContentLoaded', () => {
    const navAuthLinks = document.getElementById('nav-auth-links');
    const user = JSON.parse(localStorage.getItem('aura_user'));

    if (user) {
        let links = `<a href="#" id="logout-btn" style="margin-left: 1rem;color:#D4AF37;text-transform:uppercase;text-decoration:none;">Logout</a>`;
        if (user.role === 'admin') {
            links = `<a href="/admin.html" class="btn">Dashboard</a>` + links;
        }
        navAuthLinks.innerHTML = links;

        document.getElementById('logout-btn').addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('aura_token');
            localStorage.removeItem('aura_user');
            window.location.reload();
        });
    } else {
        navAuthLinks.innerHTML = `<a href="/login.html" style="margin-left: 1rem;color:#D4AF37;text-transform:uppercase;text-decoration:none;">Login</a>`;
    }

    const productGrid = document.getElementById('product-grid');

    // Fetch products from the backend
    fetch('/products')
        .then(response => response.json())
        .then(products => {
            if (!products || products.length === 0) {
                productGrid.innerHTML = '<p>No products available at the moment.</p>';
                return;
            }
            products.forEach(product => {
                const card = document.createElement('div');
                card.className = 'product-card';
                // Updated card HTML to include an image and a better structure
                card.innerHTML = `
                    <img src="${product.imageUrl}" alt="${product.name}" class="product-image">
                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <p class="price">₹${product.price.toFixed(2)}</p>
                        <button class="btn buy-btn" data-amount="${product.price}" data-id="${product.id}">Buy Now</button>
                    </div>
                `;
                productGrid.appendChild(card);
            });

            // Add event listeners to the new buttons
            document.querySelectorAll('.buy-btn').forEach(button => {
                button.addEventListener('click', initiatePayment);
            });
        })
        .catch(error => {
            console.error('Error fetching products:', error);
            productGrid.innerHTML = '<p>Failed to load products. Please try again later.</p>';
        });
});

async function initiatePayment(event) {
    const button = event.target;
    const amount = button.dataset.amount;
    const userId = 'CUST123'; 

    button.textContent = 'Processing...';
    button.disabled = true;

    try {
        const response = await fetch('/payment/initiate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                amount: parseFloat(amount),
                userId: userId,
            }),
        });

        if (!response.ok) {
            throw new Error('Payment initiation request failed');
        }

        const result = await response.json();

        if (result.success && result.checkoutUrl) {
            // Redirect to PhonePe payment page
            window.location.href = result.checkoutUrl;
        } else {
            throw new Error(result.details || 'Could not get payment URL');
        }

    } catch (error) {
        console.error('Payment Error:', error);
        alert(`Error: ${error.message}`);
        button.textContent = 'Buy Now';
        button.disabled = false;
    }
}