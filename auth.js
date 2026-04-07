const API_BASE_URL = 'http://localhost:5001/api/auth';

// ── UTILITIES ──────────────────────────────────────────────────
const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const togglePass = (id, btn) => {
    const input = document.getElementById(id);
    const icon = btn.querySelector('i');
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.replace('fa-regular', 'fa-solid');
        icon.classList.replace('fa-eye', 'fa-eye');
    } else {
        input.type = 'password';
        icon.classList.replace('fa-solid', 'fa-regular');
        icon.classList.replace('fa-eye', 'fa-eye-slash');
    }
};

// ── SIGNUP FORM SUBMISSION ──────────────────────────────────────
const signupForm = document.getElementById('signup-form');
if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const fullName = `${firstName} ${lastName}`;
        const email = document.getElementById('signup-email').value.trim().toLowerCase();
        const phone = document.getElementById('signup-phone').value.trim();
        const password = document.getElementById('signup-password').value;
        
        const btn = document.getElementById('signup-btn');
        const loader = document.getElementById('signup-loader');
        const btnText = document.getElementById('signup-btn-text');

        btn.disabled = true;
        loader.style.display = 'inline-block';
        btnText.textContent = 'Creating...';

        try {
            const signupData = { fullName, email, phone, password };
            const res = await fetch(`${API_BASE_URL}/signup`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(signupData)
            });

            const data = await res.json();
            if (data.token) {
                // Store user session
                localStorage.setItem('codenceSession', JSON.stringify({
                    name: data.user?.name || data.fullName || 'User',
                    email: data.user?.email || email,
                    token: data.token,
                    avatar: data.user?.avatar || data.image || ''
                }));
                window.location.href = 'dashboard.html';
            } else if (data.success) {
                localStorage.setItem('signupEmail', email);
                localStorage.setItem('tempSignupData', JSON.stringify(signupData));
                window.location.href = 'otp.html';
            } else {
                alert(data.message || 'Signup failed');
                btn.disabled = false;
                loader.style.display = 'none';
                btnText.textContent = 'Create Account';
            }
        } catch (err) {
            console.error('Signup error:', err);
            alert('Server error. Please try again.');
            btn.disabled = false;
            loader.style.display = 'none';
            btnText.textContent = 'Create Account';
        }
    });
}

// ── LOGIN FORM SUBMISSION ───────────────────────────────────────
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value.trim().toLowerCase();
        const password = document.getElementById('login-password').value;
        
        const btn = document.getElementById('login-btn');
        const loader = document.getElementById('login-loader');
        const btnText = document.getElementById('login-btn-text');

        btn.disabled = true;
        loader.style.display = 'inline-block';
        btnText.textContent = 'Logging in...';

        try {
            const res = await fetch(`${API_BASE_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await res.json();
            if (data.token) {
                localStorage.setItem('codenceSession', JSON.stringify({
                    name: data.fullName,
                    email: data.email,
                    token: data.token,
                    avatar: data.image
                }));
                window.location.href = 'dashboard.html';
            } else {
                alert(data.error || 'Invalid credentials');
                btn.disabled = false;
                loader.style.display = 'none';
                btnText.textContent = 'Log in';
            }
        } catch (err) {
            console.error('Login error:', err);
            alert('Server error. Please try again.');
            btn.disabled = false;
            loader.style.display = 'none';
            btnText.textContent = 'Log in';
        }
    });
}
