document.addEventListener('DOMContentLoaded', () => {
    const loginPage = document.getElementById('login-page');
    const signupPage = document.getElementById('signup-page');
    const homePage = document.getElementById('home-page');

    const authContainer = document.querySelector('.auth-container'); 

    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    const showSignupLink = document.getElementById('show-signup');
    const showLoginLink = document.getElementById('show-login');
    const logoutButton = document.getElementById('logoutButton');

    const loginEmailInput = document.getElementById('loginEmail');
    const loginPasswordInput = document.getElementById('loginPassword');
    const loginMessage = document.getElementById('loginMessage');

    const signupNameInput = document.getElementById('signupName');
    const signupEmailInput = document.getElementById('signupEmail');
    const signupPhoneInput = document.getElementById('signupPhone');
    const signupPasswordInput = document.getElementById('signupPassword');
    const signupConfirmPasswordInput = document.getElementById('signupConfirmPassword');
    const signupMessage = document.getElementById('signupMessage');

    const welcomeMessage = document.getElementById('welcomeMessage');

    const productSearchInput = document.getElementById('productSearch');
    const productItems = document.querySelectorAll('.product-item');

    const users = JSON.parse(localStorage.getItem('users')) || [];

    const showPage = (pageToShow) => {
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        pageToShow.classList.add('active');
        
        // Perubahan 2: Tambahkan logika ini di dalam fungsi showPage.
        if (pageToShow.id === 'home-page') {
            authContainer.style.display = 'none';
        } else {
            authContainer.style.display = 'flex';
        }
    };

    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
        showPage(homePage);
        welcomeMessage.textContent = `Selamat Datang, ${loggedInUser}!`;
    } else {
        showPage(loginPage);
    }
    
    showSignupLink.addEventListener('click', (e) => {
        e.preventDefault();
        showPage(signupPage);
    });

    showLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        showPage(loginPage);
    });

    logoutButton.addEventListener('click', () => {
        localStorage.removeItem('loggedInUser');
        showPage(loginPage);
    });

    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = signupNameInput.value;
        const email = signupEmailInput.value;
        const phone = signupPhoneInput.value;
        const password = signupPasswordInput.value;
        const confirmPassword = signupConfirmPasswordInput.value;

        if (password !== confirmPassword) {
            signupMessage.textContent = 'Kata sandi tidak cocok.';
            signupMessage.className = 'message error';
            return;
        }

        const isEmailExist = users.find(user => user.email === email);
        if (isEmailExist) {
            signupMessage.textContent = 'Email sudah terdaftar. Silakan gunakan email lain.';
            signupMessage.className = 'message error';
            return;
        }

        const newUser = { name, email, phone, password };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        signupMessage.textContent = 'Pendaftaran berhasil! Silakan login.';
        signupMessage.className = 'message success';
        setTimeout(() => showPage(loginPage), 1500);
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = loginEmailInput.value;
        const password = loginPasswordInput.value;

        if (!email || !password) {
            loginMessage.textContent = 'Email dan kata sandi harus diisi.';
            loginMessage.className = 'message error';
            return;
        }

        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            localStorage.setItem('loggedInUser', user.name);
            welcomeMessage.textContent = `Selamat Datang, ${user.name}!`;
            loginMessage.textContent = 'Login berhasil!';
            loginMessage.className = 'message success';
            setTimeout(() => showPage(homePage), 1500);
        } else {
            loginMessage.textContent = 'Email atau kata sandi salah.';
            loginMessage.className = 'message error';
        }
    });

    productSearchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();

        productItems.forEach(item => {
            const title = item.querySelector('.product-title').textContent.toLowerCase();
            const description = item.querySelector('.product-description').textContent.toLowerCase();

            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});