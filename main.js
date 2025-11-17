/**
 * BlueWave International - main.js
 * * Daftar Fungsi:
 * 1. initMobileNav(): Mengatur Toggling Menu Mobile (Hamburger)
 * 2. initHeaderScroll(): Mengubah style header saat scroll
 * 3. initTestimonialSlider(): Slider dasar untuk testimonial
 * 4. initSmoothScroll(): Scroll halus untuk link anchor
 */

document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initHeaderScroll();
    initTestimonialSlider();
    initSmoothScroll();
    
    // (Fungsi lain bisa ditambahkan di sini, misal initMapAnimation())
});

/**
 * 1. Mengatur Toggling Menu Mobile (Hamburger)
 */
function initMobileNav() {
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
        });
    }

    if (navClose) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    }
    
    // Tutup menu jika link di-klik (untuk navigasi 1 halaman)
    const navLinks = document.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    });
}

/**
 * 2. Mengubah style header saat scroll
 */
function initHeaderScroll() {
    const header = document.getElementById('header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY >= 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/**
 * 3. Slider dasar untuk testimonial
 */
function initTestimonialSlider() {
    const slider = document.getElementById('testimonial-slider');
    if (!slider) return;

    const slides = slider.querySelectorAll('.testimonial__slide');
    const prevBtn = document.getElementById('testimonial-prev');
    const nextBtn = document.getElementById('testimonial-next');
    
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (i === index) {
                slide.classList.add('active');
            }
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', prevSlide);
        nextBtn.addEventListener('click', nextSlide);
    }

    // Tampilkan slide pertama saat load
    showSlide(currentSlide);
    
    // Auto-slide (opsional)
    // setInterval(nextSlide, 7000); 
}

/**
 * 4. Scroll halus untuk link anchor (jika browser tidak support CSS scroll-behavior)
 */
function initSmoothScroll() {
    // CSS 'scroll-behavior: smooth;' di 'html' sudah modern. 
    // JS ini sebagai polyfill/fallback jika dibutuhkan,
    // tapi untuk proyek ini, kita andalkan CSS.
    // Jika ingin paksa dengan JS:
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Cek apakah link benar-benar anchor di halaman ini
            const href = this.getAttribute('href');
            if (href.length > 1 && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}