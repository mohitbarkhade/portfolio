/* ==============================================
   MOHIT BARKHADE - PORTFOLIO
   Animations & Interactions
   ============================================== */

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initAnimateNumbers();
    initScrollAnimations();
    initSmoothScroll();
    initIntersectionAnimations();
});

/* ==============================================
   ANIMATE NUMBERS ON SCROLL
   ============================================== */

function initAnimateNumbers() {
    const numberElements = document.querySelectorAll('[data-target]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                animateNumber(entry.target);
                entry.target.dataset.animated = 'true';
            }
        });
    }, { threshold: 0.5 });

    numberElements.forEach(el => observer.observe(el));
}

function animateNumber(element) {
    const target = parseInt(element.dataset.target);
    const duration = 2000;
    const start = performance.now();

    const animate = (currentTime) => {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function for smooth animation
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(target * easeOut);

        element.textContent = current.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    };

    requestAnimationFrame(animate);
}

/* ==============================================
   SMOOTH SCROLL BEHAVIOR
   ============================================== */

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

/* ==============================================
   INTERSECTION OBSERVER FOR ANIMATIONS
   ============================================== */

function initIntersectionAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all animatable elements
    document.querySelectorAll(
        '.timeline__item, .project-card, .skill-category, .approach-card'
    ).forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
}

/* ==============================================
   SCROLL EFFECTS
   ============================================== */

let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateScrollEffects);
        ticking = true;
    }
});

function updateScrollEffects() {
    const scrollY = window.scrollY;

    // Header effects
    const header = document.querySelector('.header');
    if (scrollY > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 217, 255, 0.1)';
    } else {
        header.style.boxShadow = 'none';
    }

    // Parallax on hero background
    const heroBackground = document.querySelector('.hero__bg-animated');
    if (heroBackground && scrollY < window.innerHeight) {
        heroBackground.style.transform = `translateY(${scrollY * 0.5}px)`;
    }

    ticking = false;
}

/* ==============================================
   HOVER EFFECTS FOR INTERACTIVE ELEMENTS
   ============================================== */

document.querySelectorAll('.btn, .contact-link, .metric-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        el.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
});

/* ==============================================
   KEYBOARD NAVIGATION ENHANCEMENTS
   ============================================== */

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any open modals or overlays if needed
        console.log('Escape pressed');
    }
});

/* ==============================================
   PERFORMANCE OBSERVER (Optional)
   ============================================== */

if ('PerformanceObserver' in window) {
    try {
        const perfObserver = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                if (entry.duration > 100) {
                    console.warn('Long task detected:', entry.name, entry.duration);
                }
            }
        });
        perfObserver.observe({ entryTypes: ['longtask'] });
    } catch (e) {
        // Long task API not available
    }
}

/* ==============================================
   UTILITY: DEBOUNCE
   ============================================== */

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/* ==============================================
   UTILITY: THROTTLE
   ============================================== */

function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

console.log('Portfolio loaded successfully ✨');
