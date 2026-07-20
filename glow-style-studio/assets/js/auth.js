/** 
 * GLOW & STYLE STUDIO - ALL-IN-ONE LOGIC
 */

// --- 1. AUTHENTICATION LOGIC ---
function handleSignUp(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    localStorage.setItem('userAccount', JSON.stringify({ name, email, password }));
    alert("Account created successfully!");
    window.location.href = 'login.html';
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const storedUser = JSON.parse(localStorage.getItem('userAccount'));

    if (storedUser && storedUser.email === email && storedUser.password === password) {
        localStorage.setItem('isLoggedIn', 'true');
        window.location.href = 'index.html';
    } else {
        alert("Invalid email or password!");
    }
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    window.location.href = 'login.html';
}

function checkAuth() {
    if (!localStorage.getItem('isLoggedIn') && window.location.pathname.includes('bookings.html')) {
        window.location.href = 'login.html';
    }
}

// --- 2. AI RECOMMENDATION LOGIC (Quiz) ---
function getRecommendation(type, criteria) {
    // Example: criteria = { faceShape: 'oval', hairLength: 'short' }
    if (type === 'hairstyle') {
        if (criteria.faceShape === 'oval') return "You look great with a Bob cut!";
        return "Try a layered cut!";
    }
    return "Consult with our specialist for personalized care.";
}

// --- 3. BOOKING LOGIC ---
function saveBooking(event) {
    event.preventDefault();
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;

    const booking = { service, date, time, status: 'Confirmed' };
    let bookings = JSON.parse(localStorage.getItem('myBookings') || '[]');
    bookings.push(booking);
    
    localStorage.setItem('myBookings', JSON.stringify(bookings));
    alert("Booking confirmed!");
}

// --- 4. GLOBAL UI UPDATES ---
// Run this on every page load to fix the Navbar
function updateNavbar() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const authLink = document.getElementById('auth-link');
    if (isLoggedIn && authLink) {
        authLink.innerHTML = '<a href="#" onclick="logout()">Logout</a>';
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', updateNavbar);