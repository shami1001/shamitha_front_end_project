// ==============================
// Glow Style Studio - MAIN.JS
// ==============================

// 1. Welcome Message
window.addEventListener("load", function () {
    if (!localStorage.getItem("welcomeShown")) {
        alert("✨ Welcome to Glow Style Studio!\n\nDiscover Beauty, Book Appointments & Get Personalized Recommendations.");
        localStorage.setItem("welcomeShown", "true");
    }
    updateNavbar(); // Run on load
});

// 2. Smooth Scroll & Navbar Logic
const navLinks = document.querySelectorAll(".nav-links a");
navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
        const href = this.getAttribute("href");
        if (href.startsWith("#")) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({ behavior: "smooth" });
        }
    });
});

// 3. Navbar Dynamic Update (Combined Logic)
function updateNavbar() {
    const user = localStorage.getItem("loggedInUser");
    const isAdmin = localStorage.getItem("isAdmin");
    const navLinks = document.querySelector('.nav-links');
    
    if (navLinks) {
        if (user) {
            let adminLink = isAdmin === "true" ? '<li><a href="admin.html">Admin Panel</a></li>' : '';
            navLinks.innerHTML = `
                <li><a href="index.html">Home</a></li>
                <li><a href="#services">Services</a></li>
                ${adminLink}
                <li><a href="#" onclick="logout()">Logout</a></li>
            `;
        }
    }
}

// 4. Login Logic
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Admin Check
    if (email === "admin@glowstyle.com" && password === "admin123") {
        localStorage.setItem("loggedInUser", "Admin");
        localStorage.setItem("isAdmin", "true");
        alert("Welcome, Admin!");
        window.location.href = "admin.html";
    } else {
        // Normal User
        localStorage.setItem("loggedInUser", email);
        localStorage.removeItem("isAdmin"); // Ensure not admin
        alert("Login successful!");
        window.location.href = "index.html";
    }
}

// 5. Logout Logic
function logout() {
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("isAdmin");
    window.location.href = "index.html";
}

// 6. UI Helpers (Scroll, Footer, etc)
window.addEventListener("scroll", () => {
    // Sticky Shadow
    const navbar = document.querySelector("header");
    navbar.style.boxShadow = window.scrollY > 50 ? "0 5px 15px rgba(0,0,0,0.2)" : "0 2px 8px rgba(0,0,0,0.1)";
    
    // Top Button
    const topButton = document.getElementById("topBtn");
    if(topButton) topButton.style.display = window.scrollY > 300 ? "block" : "none";
});

// Footer Year
const footer = document.querySelector("footer p");
if(footer) footer.innerHTML = `© ${new Date().getFullYear()} Glow Style Studio. All Rights Reserved.`;

console.log("Glow Style Studio System Ready!");