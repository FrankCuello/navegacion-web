const loginForm = document.getElementById('loginForm');
const loginPage = document.getElementById('loginPage');
const dashboard = document.getElementById('dashboard');
const errorMessage = document.getElementById('errorMessage');

// Variables para almacenar el estado
let isLoggedIn = false;

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Validación simple (puedes personalizarla)
    if (username === 'admin' && password === '1234') {
        isLoggedIn = true;
        errorMessage.style.display = 'none';
        loginPage.classList.add('hidden');
        dashboard.classList.remove('hidden');
        dashboard.classList.add('show');
    } else {
        errorMessage.style.display = 'block';
        document.getElementById('password').value = '';
    }
});

function logout() {
    isLoggedIn = false;
    dashboard.classList.remove('show');
    dashboard.classList.add('hidden');
    loginPage.classList.remove('hidden');
    document.getElementById('loginForm').reset();
    errorMessage.style.display = 'none';
}