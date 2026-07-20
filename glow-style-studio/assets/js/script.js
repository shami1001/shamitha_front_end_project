// js/script.js

// --- AUTH ---
function handleSignUp(event) {
    event.preventDefault();
    const user = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        password: document.getElementById('password').value
    };
    DB.save('userAccount', user);
    alert("Account created!");
    window.location.href = 'login.html';
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const user = JSON.parse(localStorage.getItem('userAccount'));

    if (user && user.email === email && user.password === password) {
        localStorage.setItem('isLoggedIn', 'true');
        window.location.href = 'index.html';
    } else {
        alert("Invalid credentials!");
    }
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    window.location.href = 'login.html';
}

// --- BOOKING ---
function saveBooking(event) {
    event.preventDefault();
    if (!DB.isLoggedIn()) return alert("Please log in first!");

    const booking = {
        service: document.getElementById('service').value,
        date: document.getElementById('date').value,
        time: document.getElementById('time').value
    };

    let bookings = DB.get('myBookings');
    bookings.push(booking);
    DB.save('myBookings', bookings);
    alert("Booking confirmed!");
}

// --- UI UPDATES ---
function updateNavbar() {
    const nav = document.getElementById('auth-link');
    if (DB.isLoggedIn()) {
        nav.innerHTML = '<button onclick="logout()">Logout</button>';
    } else {
        nav.innerHTML = '<a href="login.html">Login</a>';
    }
}

// Run on every page
document.addEventListener('DOMContentLoaded', updateNavbar);