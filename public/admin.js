document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('aura_token');
    const user = JSON.parse(localStorage.getItem('aura_user'));

    // Protect the page on the client-side
    if (!token || !user || user.role !== 'admin') {
        window.location.href = '/login.html';
        return;
    }

    // Handle logout
    document.getElementById('logout-btn').addEventListener('click', () => {
        localStorage.removeItem('aura_token');
        localStorage.removeItem('aura_user');
        window.location.href = '/';
    });

    // Fetch dashboard data
    try {
        const response = await fetch('/api/admin/dashboard', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            if (response.status === 401 || response.status === 403) {
                // Token is invalid or expired
                localStorage.removeItem('aura_token');
                localStorage.removeItem('aura_user');
                window.location.href = '/login.html';
            }
            throw new Error('Failed to fetch dashboard data.');
        }

        const stats = await response.json();
        document.getElementById('total-users').textContent = stats.totalUsers;
        document.getElementById('total-orders').textContent = stats.totalOrders;
        document.getElementById('total-revenue').textContent = `₹${stats.totalRevenue.toLocaleString()}`;

        const usersTableBody = document.querySelector('#users-table tbody');
        stats.recentUsers.forEach(u => {
            const row = `<tr>
                <td>${u.id.substring(0, 8)}...</td>
                <td>${u.email}</td>
                <td>${u.role}</td>
            </tr>`;
            usersTableBody.innerHTML += row;
        });

    } catch (error) {
        console.error('Error:', error);
        alert(error.message);
    }
});