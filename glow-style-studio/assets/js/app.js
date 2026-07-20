// --- AUTH LOGIC ---
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Simulate login: Save to localStorage so we know user is logged in
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userEmail', email);
    
    alert("Logged in successfully!");
    window.location.href = 'index.html';
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    window.location.href = 'login.html';
}

// --- BOOKING LOGIC ---
function saveBooking(event) {
    event.preventDefault();
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value;

    const booking = { service, date };
    let bookings = JSON.parse(localStorage.getItem('myBookings') || '[]');
    bookings.push(booking);
    
    localStorage.setItem('myBookings', JSON.stringify(bookings));
    alert("Booking confirmed for " + service);
}

// --- NAVIGATION UI ---
function updateNavbar() {
    const authLink = document.getElementById('auth-link');
    if (localStorage.getItem('isLoggedIn') === 'true') {
        authLink.innerHTML = '<button onclick="logout()">Logout</button>';
    } else {
        authLink.innerHTML = '<a href="login.html">Login</a>';
    }
}

// --- AI RECOMMENDATION LOGIC ---
function getHairstyleRecommendation() {
    const face = document.getElementById('faceShape').value;
    const resultDiv = document.getElementById('aiResult');
    
    let advice = "";
    if (face === "round") advice = "Try a Long Layered cut to elongate your face.";
    else if (face === "oval") advice = "You can pull off almost any style! Try a Bob.";
    else advice = "A Textured Shag cut would look amazing on you.";
    
    resultDiv.innerHTML = `<strong>AI Suggestion:</strong> ${advice}`;
}

// --- ADMIN DASHBOARD LOGIC ---
function loadAdminDashboard() {
    const bookings = JSON.parse(localStorage.getItem('myBookings') || '[]');
    const tableBody = document.getElementById('adminTable');
    
    tableBody.innerHTML = bookings.map(b => `
        <tr>
            <td>${b.service}</td>
            <td>${b.date}</td>
            <td>Confirmed</td>
        </tr>
    `).join('');
}

// Add this to app.js
function saveBooking(event) {
    event.preventDefault();
    
    // 1. Check if user is logged in
    if (localStorage.getItem('isLoggedIn') !== 'true') {
        alert("Please login first!");
        window.location.href = 'login.html';
        return;
    }

    // 2. Capture booking data AND the user who booked it
    const booking = {
        service: document.getElementById('service').value,
        date: document.getElementById('date').value,
        time: document.getElementById('time').value,
        bookedBy: localStorage.getItem('userEmail') // Crucial: Who is this?
    };

    // 3. Save to LocalStorage
    let bookings = JSON.parse(localStorage.getItem('myBookings') || '[]');
    bookings.push(booking);
    localStorage.setItem('myBookings', JSON.stringify(bookings));
    
    alert("Booking confirmed for " + booking.service + "!");
    window.location.href = 'my-appointments.html'; // Redirect to view
}