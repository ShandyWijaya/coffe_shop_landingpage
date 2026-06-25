// ===== LOADING SCREEN =====
window.addEventListener('load', function() {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 800);
});

// ===== STICKY HEADER =====
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (window.scrollY > 100) {
        header.classList.add('sticky');
    } else {
        header.classList.remove('sticky');
    }
});

// ===== MOBILE MENU =====
const menuIcon = document.getElementById('menu-icon');
const navlist = document.getElementById('navlist');

menuIcon.addEventListener('click', function() {
    navlist.classList.toggle('open');
    this.classList.toggle('bx-x');
});

// Close menu when clicking a link
document.querySelectorAll('.navlist a').forEach(link => {
    link.addEventListener('click', () => {
        navlist.classList.remove('open');
        menuIcon.classList.remove('bx-x');
    });
});

// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
const icon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', function() {
    document.body.classList.toggle('light-mode');
    
    if (document.body.classList.contains('light-mode')) {
        icon.className = 'ri-moon-line';
    } else {
        icon.className = 'ri-sun-line';
    }
});

// ===== TESTIMONIAL SLIDER =====
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');

function showTestimonial(index) {
    testimonials.forEach((card, i) => {
        card.classList.toggle('active', i === index);
    });
}

document.getElementById('nextTestimonial').addEventListener('click', () => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
});

document.getElementById('prevTestimonial').addEventListener('click', () => {
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentTestimonial);
});

// Auto slide testimonials every 5 seconds
setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}, 5000);

// ===== BACK TO TOP BUTTON =====
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', function() {
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== CONTACT FORM =====
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Terima kasih! Pesan Anda telah terkirim. Kami akan menghubungi Anda segera. ☕');
    this.reset();
});

// ===== NEWSLETTER FORM =====
document.getElementById('newsletterForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Terima kasih telah berlangganan! Dapatkan penawaran menarik dari kami. 📧');
    this.reset();
});

// ===== ORDER BUTTONS =====
document.querySelectorAll('.order-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const menuCard = this.closest('.menu-card');
        const menuName = menuCard.querySelector('h3').textContent;
        const menuPrice = menuCard.querySelector('.menu-price').textContent.trim();
        
        // WhatsApp link
        const phone = '6281234567890'; // Ganti dengan nomor Anda
        const message = `Halo! Saya ingin memesan ${menuName} dengan harga ${menuPrice}. Apakah tersedia? ☕`;
        const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
        
        window.open(url, '_blank');
    });
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== COUNTER ANIMATION (Optional) =====
// You can add counter animation for stats if you have them
console.log('☕ Coffee Shop Landing Page is ready!');