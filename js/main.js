/* 
=========================================
   ÉLAN BOUTIQUE - GLOBAL JAVASCRIPT
   Luxury Boutique Web App (2026)
=========================================
*/

document.addEventListener('DOMContentLoaded', () => {
    // 1. Loader Screen Fader
    const loader = document.getElementById('loader');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.style.opacity = '0';
                loader.style.visibility = 'hidden';
            }, 600); // Elegant short delay for smoothness
        });
        
        // Fallback in case load event takes too long
        setTimeout(() => {
            if (loader.style.opacity !== '0') {
                loader.style.opacity = '0';
                loader.style.visibility = 'hidden';
            }
        }, 3000);
    }

    // 2. Dark Mode Toggle
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check local storage for preference
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        body.classList.add('dark-mode');
        updateToggleIcon(true);
    } else {
        body.classList.remove('dark-mode');
        updateToggleIcon(false);
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            const isDark = body.classList.contains('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            updateToggleIcon(isDark);
        });
    }

    function updateToggleIcon(isDark) {
        if (themeToggleBtn) {
            themeToggleBtn.innerHTML = isDark 
                ? '<i class="fa-regular fa-sun"></i>' 
                : '<i class="fa-regular fa-moon"></i>';
        }
    }

    // 3. Responsive Hamburger Menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking a nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 4. Sticky Header on Scroll
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
        
        // Trigger on load in case page was refreshed scrolled down
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        }
    }

    // 5. Scroll Reveal Animations (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target); // Reveal only once
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        // Fallback for older browsers
        revealElements.forEach(el => el.classList.add('active'));
    }

    // 6. Back To Top Button & Scroll Progress
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('active');
            } else {
                backToTopBtn.classList.remove('active');
            }
        });

        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 7. Floating WhatsApp Contact Handler
    const whatsappBtn = document.getElementById('whatsapp-btn');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const phoneNumber = '919876543210'; // Simulated boutique contact number
            const message = encodeURIComponent("Hello ÉLAN Boutique, I'd like to ask about custom designs and styling appointments.");
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
            window.open(whatsappUrl, '_blank');
        });
    }

    // 8. Global Wishlist Counter Update
    window.updateGlobalWishlistCount = function() {
        const wishlistCountElements = document.querySelectorAll('.wishlist-count');
        const wishlist = JSON.parse(localStorage.getItem('elan_wishlist')) || [];
        wishlistCountElements.forEach(el => {
            el.textContent = wishlist.length;
            if (wishlist.length === 0) {
                el.style.display = 'none';
            } else {
                el.style.display = 'flex';
            }
        });
    };
    
    // Initial call on DOM load
    window.updateGlobalWishlistCount();

    // 9. Newsletter Subscription Handler
    const newsletterForms = document.querySelectorAll('.newsletter-form, #newsletter-form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('input[type="email"]');
            if (input && input.value.trim() !== "") {
                const userEmail = input.value.trim();
                alert(`Thank you for subscribing! A bespoke welcome offer has been sent to ${userEmail}.`);
                input.value = '';
            }
        });
    });

    // 10. Customer Testimonials Auto-Slider (if present)
    const testimonialWrapper = document.querySelector('.testimonial-wrapper');
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const dotsContainer = document.querySelector('.testimonial-dots');
    
    if (testimonialWrapper && testimonialSlides.length > 0) {
        let currentIndex = 0;
        const totalSlides = testimonialSlides.length;
        let slideInterval;

        // Create dots dynamically
        dotsContainer.innerHTML = '';
        testimonialSlides.forEach((_, idx) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (idx === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                goToSlide(idx);
                resetAutoplay();
            });
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.dot');

        function goToSlide(index) {
            currentIndex = index;
            testimonialWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === currentIndex);
            });
        }

        function nextSlide() {
            goToSlide((currentIndex + 1) % totalSlides);
        }

        function startAutoplay() {
            slideInterval = setInterval(nextSlide, 5000);
        }

        function resetAutoplay() {
            clearInterval(slideInterval);
            startAutoplay();
        }

        // Start autoplay initially
        startAutoplay();
    }
});
