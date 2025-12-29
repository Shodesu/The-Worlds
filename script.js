/* ================================================================
   STELLAR EDITORIAL - FULLY INTEGRATED MASTER SCRIPT
   ================================================================ */

// 1. Global Intersection Observer (Enhanced for Masonry & Reveal)
const observerOptions = { threshold: 0.15 };

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal-section, .masonry-section, .overlap-container').forEach(section => {
    observer.observe(section);
});

// 2. MASTER CAROUSEL SYSTEM (Fixed & Integrated)
const carouselSlide = document.querySelector('.carousel-slide');
const carouselImages = document.querySelectorAll('.slide');
const carouselLabel = document.querySelector('.carousel-label');
const prevBtn = document.querySelector('#prevBtn');
const nextBtn = document.querySelector('#nextBtn');

if (carouselSlide && carouselImages.length > 0) {
    let counter = 0;
    const size = 100; // 100% width

    // Function to update position and the numerical label
    const updateCarousel = () => {
        carouselSlide.style.transform = `translateX(${-size * counter}%)`;
        
        // Update Label (e.g., 01 // 10)
        if (carouselLabel) {
            const currentPos = (counter + 1).toString().padStart(2, '0');
            const totalCount = carouselImages.length.toString().padStart(2, '0');
            carouselLabel.innerText = `${currentPos} // ${totalCount}`;
        }
    };

    // Initial label set
    updateCarousel();

    // Button Events
    nextBtn?.addEventListener('click', () => {
        counter = (counter + 1) % carouselImages.length;
        updateCarousel();
    });

    prevBtn?.addEventListener('click', () => {
        counter = (counter - 1 + carouselImages.length) % carouselImages.length;
        updateCarousel();
    });

    // Auto-Play Feature (Cycles every 5 seconds)
    let autoPlay = setInterval(() => {
        counter = (counter + 1) % carouselImages.length;
        updateCarousel();
    }, 5000);

    // Pause Auto-Play on hover so users can read descriptions
    carouselSlide.addEventListener('mouseenter', () => clearInterval(autoPlay));
    carouselSlide.addEventListener('mouseleave', () => {
        autoPlay = setInterval(() => {
            counter = (counter + 1) % carouselImages.length;
            updateCarousel();
        }, 5000);
    });
}

// 3. Custom Magnetic Cursor
const cursor = document.createElement('div');
cursor.classList.add('custom-cursor');
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// 4. Parallax Scrolling Effect
window.addEventListener('scroll', () => {
    const parallax = document.querySelector('.parallax-bg');
    if (parallax) {
        let offset = window.pageYOffset;
        parallax.style.transform = `translateY(${offset * 0.4}px)`;
    }
});

// 5. Dynamic Navbar (Sticky & Shadow)
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (!nav) return;
    if (window.scrollY > 50) {
        nav.style.background = '#ffffff';
        nav.style.padding = '1rem 6%';
        nav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
    } else {
        nav.style.background = '#ffffff';
        nav.style.padding = '1.5rem 6%';
        nav.style.boxShadow = 'none';
    }
});

// 6. Star Background Generator
const canvas = document.getElementById('starCanvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let stars = [];
    const starCount = 150;

    function initStars() {
        canvas.width = document.documentElement.clientWidth;
        canvas.height = window.innerHeight;
        stars = [];
        for (let i = 0; i < starCount; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 1.5,
                opacity: Math.random(),
                speed: Math.random() * 0.005,
                color: Math.random() > 0.5 ? '255,255,255' : '0,0,0' 
            });
        }
    }

    function drawStars() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        stars.forEach(star => {
            ctx.fillStyle = `rgba(${star.color}, ${star.opacity})`;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fill();
            star.opacity += star.speed;
            if (star.opacity > 1 || star.opacity < 0) star.speed *= -1;
        });
        requestAnimationFrame(drawStars);
    }

    window.addEventListener('resize', initStars);
    initStars();
    drawStars();
}

// 7. Reveal Clip-Path Animations
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.clipPath = 'inset(0% 0% 0% 0%)';
            entry.target.style.opacity = '1';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.img-large, .img-small, .masonry-item img, .overlap-images img').forEach(img => {
    imageObserver.observe(img);
});

// 8. Mobile Sandwich Menu Logic
const navToggle = document.querySelector('#navToggle');
const navLinks = document.querySelector('#navLinks');

if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        // Toggle the Menu
        navLinks.classList.toggle('nav-active');
        // Toggle the Hamburger Animation
        navToggle.classList.toggle('open');
        
        // Prevent scrolling when menu is open
        if (navLinks.classList.contains('nav-active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('nav-active');
            navToggle.classList.remove('open');
            document.body.style.overflow = 'auto';
        });
    });
}