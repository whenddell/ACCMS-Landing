/**
 * ACCMS Landing Page - Main Script
 * Handles Lucide icons initialization and scroll-based animations.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    // This replaces all <i data-lucide="..."> tags with their respective SVGs.
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Intersection Observer for Scroll Animations
    // Mimics the 'framer-motion' whileInView functionality.
    const observerOptions = {
        root: null,
        rootMargin: '-50px 0px', // Trigger slightly before it comes into view
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the visible class to trigger the CSS transition
                entry.target.classList.add('visible');
                // Unobserve after animating once (mimics viewport={{ once: true }})
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Target all elements with the animate-on-scroll class
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => {
        scrollObserver.observe(el);
    });

    // 3. Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
