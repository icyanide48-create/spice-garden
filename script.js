// Sticky Navbar
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('sticky');
    } else {
        navbar.classList.remove('sticky');
    }
});

// Menu Tabs logic
const tabBtns = document.querySelectorAll('.tab-btn');
const menuItems = document.querySelectorAll('.menu-item');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.getAttribute('data-category');

        // Show/Hide items
        menuItems.forEach(item => {
            if (item.classList.contains(category)) {
                item.classList.remove('hidden');
                // Simple animation
                item.style.opacity = '0';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transition = 'opacity 0.5s ease';
                }, 50);
            } else {
                item.classList.add('hidden');
            }
        });
    });
});

// Reservation Form Submission (Simulation)
const reservationForm = document.getElementById('reservation-form');
if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = reservationForm.querySelector('button');
        const originalText = btn.innerText;
        
        btn.innerText = 'Booking...';
        btn.disabled = true;

        setTimeout(() => {
            alert('Thank you! Your table at Spice Garden has been reserved. We will contact you shortly to confirm.');
            reservationForm.reset();
            btn.innerText = originalText;
            btn.disabled = false;
        }, 1500);
    });
}

// Mobile Menu Toggle (Basic)
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
        // In a real app, I'd implement a full mobile drawer
        // For this demo, let's just toggle visibility if hidden
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = '#fff';
            navLinks.style.padding = '20px';
            navLinks.style.boxShadow = '0 5px 10px rgba(0,0,0,0.1)';
            navLinks.querySelectorAll('a').forEach(a => a.style.color = '#333');
        }
    });
}

// Reveal animations on scroll
const reveals = document.querySelectorAll('.reveal-left, .reveal-right');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    reveals.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 150) {
            el.style.opacity = '1';
            el.style.transform = 'translateX(0)';
            el.style.transition = 'all 1s ease';
        }
    });
};

// Initial state for reveal elements
reveals.forEach(el => {
    el.style.opacity = '0';
    if (el.classList.contains('reveal-left')) {
        el.style.transform = 'translateX(-50px)';
    } else {
        el.style.transform = 'translateX(50px)';
    }
});

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Theme Toggle Logic
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        body.removeAttribute('data-theme');
        themeIcon.setAttribute('data-lucide', 'moon');
    } else {
        body.setAttribute('data-theme', 'dark');
        themeIcon.setAttribute('data-lucide', 'sun');
    }
    lucide.createIcons(); // Refresh icons
});

// Modal Logic
const signinBtn = document.getElementById('signin-btn');
const signinModal = document.getElementById('signin-modal');
const closeModal = document.querySelector('.close-modal');

signinBtn.addEventListener('click', () => {
    signinModal.style.display = 'block';
});

closeModal.addEventListener('click', () => {
    signinModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === signinModal) {
        signinModal.style.display = 'none';
    }
});
