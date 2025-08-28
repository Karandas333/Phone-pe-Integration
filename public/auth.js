document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const messageEl = document.getElementById('auth-message');

    const handleAuthResponse = async (response) => {
        const data = await response.json();
        if (!response.ok) {
            messageEl.textContent = data.message;
            messageEl.className = 'auth-message error';
            return;
        }

        if (data.token) { // Login successful
            localStorage.setItem('aura_token', data.token);
            localStorage.setItem('aura_user', JSON.stringify(data.user));
            // Redirect to admin page if admin, otherwise to home
            window.location.href = data.user.role === 'admin' ? '/admin.html' : '/';
        } else { // Registration successful
            messageEl.textContent = data.message + ' Please login.';
            messageEl.className = 'auth-message success';
            setTimeout(() => window.location.href = '/login.html', 2000);
        }
    };

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(loginForm);
            const data = Object.fromEntries(formData.entries());

            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            handleAuthResponse(response);
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(registerForm);
            const data = Object.fromEntries(formData.entries());

            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            handleAuthResponse(response);
        });
    }
});