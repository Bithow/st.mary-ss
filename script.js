// ===== script.js - Betterseed International School =====

(function() {
    "use strict";

    // ===== DOM Elements =====
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const sections = document.querySelectorAll('section:not(.hero)');
    const slides = document.querySelectorAll('.slide');
    const prevArrow = document.querySelector('.slider-arrow.prev');
    const nextArrow = document.querySelector('.slider-arrow.next');
    const sliderDots = document.querySelector('.slider-dots');
    const faqItems = document.querySelectorAll('.faq-item');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const testimonialPrev = document.querySelector('.testimonial-prev');
    const testimonialNext = document.querySelector('.testimonial-next');
    const admissionForm = document.getElementById('admissionForm');
    const formMessage = document.getElementById('formMessage');

    // ===== Current State =====
    let currentSlide = 0;
    let currentTestimonial = 0;
    let slideInterval;

    // ===== Initialize =====
    init();

    function init() {
        createSliderDots();
        startSlideShow();
        setupEventListeners();
        observeSections();
    }

    // ===== Event Listeners Setup =====
    function setupEventListeners() {
        // Navbar shrink on scroll
        window.addEventListener('scroll', handleScroll);

        // Mobile menu toggle
        if (menuToggle) {
            menuToggle.addEventListener('click', toggleMobileMenu);
        }

        // Close mobile menu on link click
        if (mobileMenu) {
            mobileMenu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', closeMobileMenu);
            });
        }

        // Slider controls
        if (prevArrow) prevArrow.addEventListener('click', prevSlide);
        if (nextArrow) nextArrow.addEventListener('click', nextSlide);

        // FAQ accordion
        faqItems.forEach(item => {
            item.addEventListener('click', () => toggleFaq(item));
        });

        // Testimonial controls
        if (testimonialPrev) testimonialPrev.addEventListener('click', prevTestimonial);
        if (testimonialNext) testimonialNext.addEventListener('click', nextTestimonial);

        // Form submission
        if (admissionForm) {
            admissionForm.addEventListener('submit', handleFormSubmit);
        }

        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', smoothScroll);
        });

        // Lazy loading images
        if ('loading' in HTMLImageElement.prototype) {
            // Browser supports native lazy loading
            console.log('Native lazy loading supported');
        } else {
            // Fallback for older browsers
            loadLazyImages();
        }
    }

    // ===== Scroll Handler =====
    function handleScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('shrink');
        } else {
            navbar.classList.remove('shrink');
        }
    }

    // ===== Mobile Menu Functions =====
    function toggleMobileMenu(e) {
        e.stopPropagation();
        mobileMenu.classList.toggle('open');
        const icon = menuToggle.querySelector('i');
        
        if (mobileMenu.classList.contains('open')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
            document.body.style.overflow = 'hidden';
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            document.body.style.overflow = '';
        }
    }

    function closeMobileMenu() {
        mobileMenu.classList.remove('open');
        const icon = menuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        document.body.style.overflow = '';
    }

    // ===== Slider Functions =====
    function createSliderDots() {
        if (!sliderDots) return;
        
        for (let i = 0; i < slides.length; i++) {
            const dot = document.createElement('div');
            dot.classList.add('slider-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            sliderDots.appendChild(dot);
        }
    }

    function goToSlide(index) {
        slides[currentSlide].classList.remove('active');
        document.querySelectorAll('.slider-dot')[currentSlide].classList.remove('active');
        
        currentSlide = index;
        
        slides[currentSlide].classList.add('active');
        document.querySelectorAll('.slider-dot')[currentSlide].classList.add('active');
        
        resetSlideShow();
    }

    function nextSlide() {
        let next = currentSlide + 1;
        if (next >= slides.length) next = 0;
        goToSlide(next);
    }

    function prevSlide() {
        let prev = currentSlide - 1;
        if (prev < 0) prev = slides.length - 1;
        goToSlide(prev);
    }

    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function resetSlideShow() {
        clearInterval(slideInterval);
        startSlideShow();
    }

    // Testimonials Slider
document.addEventListener('DOMContentLoaded', function() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.querySelector('.testimonial-prev');
    const nextBtn = document.querySelector('.testimonial-next');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    const totalSlides = testimonialCards.length;

    function showSlide(index) {
        // Remove active class from all cards
        testimonialCards.forEach(card => {
            card.classList.remove('active');
        });
        
        // Remove active class from all dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Handle index boundaries
        if (index < 0) {
            currentSlide = totalSlides - 1;
        } else if (index >= totalSlides) {
            currentSlide = 0;
        } else {
            currentSlide = index;
        }
        
        // Add active class to current card and dot
        testimonialCards[currentSlide].classList.add('active');
        if (dots[currentSlide]) {
            dots[currentSlide].classList.add('active');
        }
    }

    // Next slide
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            showSlide(currentSlide + 1);
        });
    }

    // Previous slide
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            showSlide(currentSlide - 1);
        });
    }

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });

    // Auto-slide every 5 seconds
    let slideInterval = setInterval(() => {
        showSlide(currentSlide + 1);
    }, 5000);

    // Pause auto-slide on hover
    const sliderContainer = document.querySelector('.testimonials-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        sliderContainer.addEventListener('mouseleave', () => {
            slideInterval = setInterval(() => {
                showSlide(currentSlide + 1);
            }, 5000);
        });
    }
});

    // ===== FAQ Functions =====
    function toggleFaq(item) {
        const isActive = item.classList.contains('active');
        
        // Close all FAQ items
        faqItems.forEach(faq => {
            faq.classList.remove('active');
        });
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            item.classList.add('active');
        }
    }

    // ===== Testimonial Functions =====
    function goToTestimonial(index) {
        testimonialCards[currentTestimonial].classList.remove('active');
        currentTestimonial = index;
        testimonialCards[currentTestimonial].classList.add('active');
    }

    function nextTestimonial() {
        let next = currentTestimonial + 1;
        if (next >= testimonialCards.length) next = 0;
        goToTestimonial(next);
    }

    function prevTestimonial() {
        let prev = currentTestimonial - 1;
        if (prev < 0) prev = testimonialCards.length - 1;
        goToTestimonial(prev);
    }

    // ===== Form Validation =====
    function handleFormSubmit(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const age = document.getElementById('studentAge').value;
        const email = document.getElementById('email').value.trim();
        const consent = document.getElementById('consent').checked;
        
        // Validation
        if (!name) {
            showFormMessage('Please enter your full name', 'error');
            return;
        }
        
        if (!phone) {
            showFormMessage('Please enter your phone number', 'error');
            return;
        }
        
        if (!validatePhone(phone)) {
            showFormMessage('Please enter a valid phone number (e.g., 256700000000)', 'error');
            return;
        }
        
        if (!age) {
            showFormMessage('Please select student age group', 'error');
            return;
        }
        
        if (!consent) {
            showFormMessage('Please agree to receive communications', 'error');
            return;
        }
        
        // If email provided, validate it
        if (email && !validateEmail(email)) {
            showFormMessage('Please enter a valid email address', 'error');
            return;
        }
        
        // Success
        showFormMessage('✓ Thank you! Our admissions team will contact you within 2 hours.', 'success');
        
        // Reset form after 5 seconds
        setTimeout(() => {
            admissionForm.reset();
            formMessage.innerHTML = '';
            formMessage.className = 'form-message';
        }, 5000);
        
        // Here you would typically send data to server
        console.log('Form submitted:', { name, phone, age, email });
    }

    function validatePhone(phone) {
        const phoneRegex = /^[0-9+\-\s]{9,15}$/;
        return phoneRegex.test(phone);
    }

    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showFormMessage(message, type) {
        formMessage.innerHTML = message;
        formMessage.className = 'form-message';
        
        if (type === 'error') {
            formMessage.style.background = '#FFE5E5';
            formMessage.style.color = '#E63946';
        } else {
            formMessage.style.background = '#E5F6E5';
            formMessage.style.color = '#2E7D32';
        }
    }

    // Back to Top Button
document.addEventListener('DOMContentLoaded', function() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });
        
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});

    // ===== Smooth Scroll =====
    function smoothScroll(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            
            // Close mobile menu if open
            if (mobileMenu.classList.contains('open')) {
                closeMobileMenu();
            }
            
            const navHeight = navbar.offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }

    // ===== Intersection Observer for Section Animations =====
    function observeSections() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Optional: Add active class to nav links
                    const id = entry.target.getAttribute('id');
                    updateActiveNavLink(id);
                }
            });
        }, { 
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        });
        
        sections.forEach(section => observer.observe(section));
    }

    function updateActiveNavLink(sectionId) {
        document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
                link.classList.add('active');
            }
        });
    }

    // ===== Lazy Loading Fallback =====
    function loadLazyImages() {
        const images = document.querySelectorAll('img[loading="lazy"]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src || img.src;
                        img.classList.add('loaded');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            images.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback for older browsers
            images.forEach(img => {
                img.src = img.dataset.src || img.src;
            });
        }
    }

    // ===== Gallery Image Zoom Effect (additional enhancement) =====
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.querySelector('img').style.transform = 'scale(1.1)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.querySelector('img').style.transform = 'scale(1)';
        });
    });

    // ===== Program Card Hover Effect =====
    const programCards = document.querySelectorAll('.program-card');
    programCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // ===== Handle Window Resize =====
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            // Close mobile menu on resize if open and screen becomes large
            if (window.innerWidth > 900 && mobileMenu.classList.contains('open')) {
                closeMobileMenu();
            }
        }, 250);
    });

    // ===== Keyboard Navigation =====
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
            closeMobileMenu();
        }
        
        // Left/right arrow for slider when hero is in view
        const heroSection = document.querySelector('.hero');
        if (isElementInViewport(heroSection)) {
            if (e.key === 'ArrowLeft') {
                prevSlide();
            } else if (e.key === 'ArrowRight') {
                nextSlide();
            }
        }
    });

    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    // ===== Preload Images for Better Performance =====
    function preloadImages() {
        const imageUrls = [
            'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1400&auto=format',
            'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1400&auto=format',
            'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1400&auto=format'
        ];
        
        imageUrls.forEach(url => {
            const img = new Image();
            img.src = url;
        });
    }
    
    preloadImages();
})();

// ===== Additional CSS for active nav links =====
const style = document.createElement('style');
style.textContent = `
    .nav-links a.active, .mobile-menu a.active {
        color: var(--red) !important;
    }
    
    .nav-links a.active::after {
        width: 100% !important;
    }
    
    img[loading="lazy"] {
        filter: blur(10px);
        transition: filter 0.3s ease;
    }
    
    img[loading="lazy"].loaded {
        filter: blur(0);
    }
`;
document.head.appendChild(style);