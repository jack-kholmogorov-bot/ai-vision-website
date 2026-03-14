document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor
    const cursor = document.querySelector('.cursor-glow');
    let cursorX = 0, cursorY = 0;
    let currentX = 0, currentY = 0;
    
    if (window.matchMedia('(pointer: fine)').matches) {
        document.addEventListener('mousemove', (e) => {
            cursorX = e.clientX;
            cursorY = e.clientY;
        });

        // Smooth cursor animation
        function animateCursor() {
            currentX += (cursorX - currentX) * 0.15;
            currentY += (cursorY - currentY) * 0.15;
            cursor.style.left = currentX + 'px';
            cursor.style.top = currentY + 'px';
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Cursor hover effects
        const hoverElements = document.querySelectorAll('a, button, .progress-bar');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
        });

        // Golden glow on ASCII hands
        const asciiHands = document.querySelectorAll('.footer-ascii');
        asciiHands.forEach(hand => {
            hand.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
                cursor.style.boxShadow = '0 0 40px var(--gold), 0 0 80px var(--gold-light)';
            });
            hand.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
                cursor.style.boxShadow = '';
            });
        });
    }

    // Hero Slider
    const slides = document.querySelectorAll('.hero-slide');
    const progressBars = document.querySelectorAll('.progress-bar');
    let currentSlide = 0;
    let slideInterval;
    const slideDuration = 3000; // 3 seconds

    function goToSlide(index) {
        // Remove active classes
        slides.forEach(slide => slide.classList.remove('active'));
        progressBars.forEach(bar => {
            bar.classList.remove('active');
            bar.querySelector('.progress-fill').style.animation = 'none';
        });

        // Set new slide
        currentSlide = index;
        slides[currentSlide].classList.add('active');
        progressBars[currentSlide].classList.add('active');
        
        // Trigger progress bar animation
        setTimeout(() => {
            progressBars[currentSlide].querySelector('.progress-fill').style.animation = '';
        }, 10);
    }

    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        goToSlide(next);
    }

    function startSlideshow() {
        slideInterval = setInterval(nextSlide, slideDuration);
    }

    function resetSlideshow() {
        clearInterval(slideInterval);
        startSlideshow();
    }

    // Progress bar click handlers
    progressBars.forEach((bar, index) => {
        bar.addEventListener('click', () => {
            goToSlide(index);
            resetSlideshow();
        });
    });

    // Start slideshow
    startSlideshow();

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.solution-card, .section-header');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal', 'visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        el.classList.add('reveal');
        revealObserver.observe(el);
    });

    // Footer reveal
    const footer = document.querySelector('.footer');
    const footerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                footer.querySelector('.footer-bg-text').style.animation = 'fade-up 1s var(--ease-smooth) forwards';
                footer.querySelector('.footer-center').style.animation = 'fade-up 1s var(--ease-smooth) 0.3s forwards';
                footerObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    footerObserver.observe(footer);

    // Form submission
    const form = document.getElementById('subscribeForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('.submit-btn');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = '<span>Отправлено!</span><span class="btn-arrow">✓</span>';
        btn.style.background = 'var(--gold)';
        btn.style.color = 'var(--deep-burgundy)';
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            btn.style.color = '';
            form.reset();
        }, 3000);
    });

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Navigation background on scroll
    const nav = document.querySelector('.nav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            nav.style.background = 'rgba(26, 10, 15, 0.95)';
            nav.style.backdropFilter = 'blur(20px)';
        } else {
            nav.style.background = 'linear-gradient(to bottom, rgba(26, 10, 15, 0.9), transparent)';
        }
        
        lastScroll = currentScroll;
    });

    // Parallax effect for decorative elements
    const decos = document.querySelectorAll('.hero-deco');
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        decos.forEach((deco, index) => {
            const speed = 0.5 + (index * 0.2);
            deco.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
        });
    });

    // Neural network connections animation
    function createNeuralConnections() {
        const svg = document.querySelector('.neural-connections');
        if (!svg) return;

        const layers = document.querySelectorAll('.neural-layer');
        if (layers.length < 2) return;

        // Get neuron positions and create connections
        for (let i = 0; i < layers.length - 1; i++) {
            const currentLayer = layers[i];
            const nextLayer = layers[i + 1];
            const currentNeurons = currentLayer.querySelectorAll('.neuron');
            const nextNeurons = nextLayer.querySelectorAll('.neuron');

            currentNeurons.forEach((neuron1, idx1) => {
                nextNeurons.forEach((neuron2, idx2) => {
                    if (Math.random() > 0.6) { // Random connections
                        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                        line.setAttribute('stroke', 'rgba(212, 175, 55, 0.3)');
                        line.setAttribute('stroke-width', '1');
                        line.classList.add('neural-line');
                        svg.appendChild(line);
                    }
                });
            });
        }

        // Animate connections
        const lines = svg.querySelectorAll('.neural-line');
        lines.forEach((line, index) => {
            line.style.animation = `pulse-line 2s ease-in-out ${index * 0.1}s infinite`;
        });
    }

    // Add pulse animation for neural lines
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse-line {
            0%, 100% { stroke-opacity: 0.1; }
            50% { stroke-opacity: 0.5; }
        }
    `;
    document.head.appendChild(style);

    createNeuralConnections();

    // Typing effect reset for assistant chat
    const assistantDemo = document.querySelector('.assistant-demo');
    if (assistantDemo) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Reset animations
                    const bubbles = assistantDemo.querySelectorAll('.chat-bubble');
                    bubbles.forEach(bubble => {
                        bubble.style.animation = 'none';
                        bubble.offsetHeight; // Trigger reflow
                        bubble.style.animation = '';
                    });
                }
            });
        }, { threshold: 0.5 });

        observer.observe(assistantDemo);
    }

    // Add keyboard navigation for slides
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            nextSlide();
            resetSlideshow();
        } else if (e.key === 'ArrowLeft') {
            const prev = (currentSlide - 1 + slides.length) % slides.length;
            goToSlide(prev);
            resetSlideshow();
        }
    });

    console.log('🎯 AI Vision website loaded successfully');
    console.log('✨ Cinematic Futurism aesthetic active');
});
