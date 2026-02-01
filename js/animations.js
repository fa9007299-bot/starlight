/* =====================================================
   ARINCE - Advanced Animation Controller
   Scroll-based animations and effects
   ===================================================== */

(function() {
    'use strict';

    /* =====================================================
       Parallax Effect
       ===================================================== */
    function initParallax() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        if (!parallaxElements.length) return;

        let ticking = false;

        function updateParallax() {
            const scrollY = window.scrollY;

            parallaxElements.forEach(function(el) {
                const speed = parseFloat(el.getAttribute('data-parallax')) || 0.5;
                const rect = el.getBoundingClientRect();
                const visible = rect.top < window.innerHeight && rect.bottom > 0;

                if (visible) {
                    const yPos = (scrollY - el.offsetTop) * speed;
                    el.style.transform = 'translate3d(0, ' + yPos + 'px, 0)';
                }
            });

            ticking = false;
        }

        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        });
    }

    /* =====================================================
       Reveal on Scroll
       ===================================================== */
    function initRevealAnimations() {
        const reveals = document.querySelectorAll('.reveal');

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const delay = el.getAttribute('data-delay') || 0;

                    setTimeout(function() {
                        el.classList.add('revealed');
                    }, delay);

                    observer.unobserve(el);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        });

        reveals.forEach(function(el) {
            observer.observe(el);
        });
    }

    /* =====================================================
       Text Animations
       ===================================================== */
    function initTextAnimations() {
        // Split text for character animations
        const splitTextElements = document.querySelectorAll('[data-split-text]');

        splitTextElements.forEach(function(el) {
            const text = el.textContent;
            el.innerHTML = '';
            el.setAttribute('aria-label', text);

            text.split('').forEach(function(char, index) {
                const span = document.createElement('span');
                span.textContent = char === ' ' ? '\u00A0' : char;
                span.style.animationDelay = (index * 0.05) + 's';
                span.className = 'char';
                el.appendChild(span);
            });
        });
    }

    /* =====================================================
       Magnetic Button Effect
       ===================================================== */
    function initMagneticButtons() {
        const magneticButtons = document.querySelectorAll('[data-magnetic]');

        magneticButtons.forEach(function(btn) {
            btn.addEventListener('mousemove', function(e) {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                btn.style.transform = 'translate(' + (x * 0.3) + 'px, ' + (y * 0.3) + 'px)';
            });

            btn.addEventListener('mouseleave', function() {
                btn.style.transform = 'translate(0, 0)';
            });
        });
    }

    /* =====================================================
       Scroll Progress
       ===================================================== */
    function initScrollProgress() {
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.innerHTML = '<div class="scroll-progress-bar"></div>';
        document.body.appendChild(progressBar);

        const style = document.createElement('style');
        style.textContent = '\
            .scroll-progress {\
                position: fixed;\
                top: 0;\
                left: 0;\
                width: 100%;\
                height: 3px;\
                z-index: 9999;\
                background: transparent;\
            }\
            .scroll-progress-bar {\
                height: 100%;\
                width: 0;\
                background: linear-gradient(90deg, #00d991, #00ffaa);\
                transition: width 0.1s ease;\
            }\
        ';
        document.head.appendChild(style);

        const bar = progressBar.querySelector('.scroll-progress-bar');

        window.addEventListener('scroll', function() {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            bar.style.width = scrollPercent + '%';
        });
    }

    /* =====================================================
       Smooth Anchor Offset
       ===================================================== */
    function initAnchorOffset() {
        // Handle hash in URL on page load
        if (window.location.hash) {
            setTimeout(function() {
                const target = document.querySelector(window.location.hash);
                if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }, 100);
        }
    }

    /* =====================================================
       Image Lazy Loading
       ===================================================== */
    function initLazyLoading() {
        const lazyImages = document.querySelectorAll('[data-src]');

        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.getAttribute('data-src');
                        img.removeAttribute('data-src');
                        img.classList.add('loaded');
                        imageObserver.unobserve(img);
                    }
                });
            }, { rootMargin: '50px' });

            lazyImages.forEach(function(img) {
                imageObserver.observe(img);
            });
        } else {
            // Fallback for older browsers
            lazyImages.forEach(function(img) {
                img.src = img.getAttribute('data-src');
            });
        }
    }

    /* =====================================================
       Stagger Animation Groups
       ===================================================== */
    function initStaggerAnimations() {
        const staggerGroups = document.querySelectorAll('[data-stagger]');

        staggerGroups.forEach(function(group) {
            const children = group.children;
            const delay = parseInt(group.getAttribute('data-stagger')) || 100;

            Array.from(children).forEach(function(child, index) {
                child.style.transitionDelay = (index * delay) + 'ms';
            });
        });
    }

    /* =====================================================
       Hover Glow Effect
       ===================================================== */
    function initGlowEffect() {
        const glowElements = document.querySelectorAll('[data-glow]');

        glowElements.forEach(function(el) {
            el.addEventListener('mousemove', function(e) {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                el.style.setProperty('--glow-x', x + 'px');
                el.style.setProperty('--glow-y', y + 'px');
            });
        });

        // Add glow styles
        const style = document.createElement('style');
        style.textContent = '\
            [data-glow] {\
                position: relative;\
                overflow: hidden;\
            }\
            [data-glow]::before {\
                content: "";\
                position: absolute;\
                top: var(--glow-y, 50%);\
                left: var(--glow-x, 50%);\
                width: 200px;\
                height: 200px;\
                background: radial-gradient(circle, rgba(0, 217, 145, 0.3) 0%, transparent 70%);\
                transform: translate(-50%, -50%);\
                pointer-events: none;\
                opacity: 0;\
                transition: opacity 0.3s ease;\
            }\
            [data-glow]:hover::before {\
                opacity: 1;\
            }\
        ';
        document.head.appendChild(style);
    }

    /* =====================================================
       Number Counter Animation
       ===================================================== */
    function animateValue(element, start, end, duration) {
        const range = end - start;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function (ease-out-expo)
            const easeProgress = 1 - Math.pow(2, -10 * progress);
            const current = Math.floor(start + (range * easeProgress));

            element.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = end;
            }
        }

        requestAnimationFrame(update);
    }

    /* =====================================================
       Section Background Animation
       ===================================================== */
    function initSectionBackgrounds() {
        const sections = document.querySelectorAll('section');

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('section-visible');
                } else {
                    entry.target.classList.remove('section-visible');
                }
            });
        }, { threshold: 0.3 });

        sections.forEach(function(section) {
            observer.observe(section);
        });
    }

    /* =====================================================
       Initialize All Animation Features
       ===================================================== */
    function init() {
        initParallax();
        initRevealAnimations();
        initTextAnimations();
        initMagneticButtons();
        initScrollProgress();
        initAnchorOffset();
        initLazyLoading();
        initStaggerAnimations();
        initGlowEffect();
        initSectionBackgrounds();
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
