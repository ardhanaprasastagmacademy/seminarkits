(function() {
    // Inject CSS Animation rules into head
    const animStyle = document.createElement('style');
    animStyle.textContent = `
        /* Page entrance fade transition */
        body {
            opacity: 0;
            transform: translateY(10px);
            transition: opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        body.page-loaded {
            opacity: 1;
            transform: translateY(0);
        }

        /* Scroll reveal items */
        .reveal-on-scroll {
            opacity: 0;
            transform: translateY(28px);
            transition: opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1), transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
            will-change: opacity, transform;
        }
        .reveal-on-scroll.is-revealed {
            opacity: 1;
            transform: translateY(0);
        }

        /* Micro hover scales for cards & buttons */
        .surface-card, button, .hover-animate {
            transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
    `;
    document.head.appendChild(animStyle);

    // Trigger page load animation
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            document.body.classList.add('page-loaded');
        });
    } else {
        document.body.classList.add('page-loaded');
    }

    // Scroll reveal observer initialization
    window.addEventListener('load', function() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries, obs) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-revealed');
                    obs.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Select elements to animate on scroll
        const targets = document.querySelectorAll('section, .surface-card, main > div');
        targets.forEach(function(el) {
            el.classList.add('reveal-on-scroll');
            observer.observe(el);
        });
    });
})();
