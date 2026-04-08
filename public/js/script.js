document.addEventListener('DOMContentLoaded', function() {
    // Initialize components
    setupThemeToggle();
    setupCustomCursor();
    setupScrollReveal();
    setupCanvas();
    setupNavigation();
    setupContactForm();
    setupArsenalScroller();
    setupCertificateCarousel();
});

// Theme Toggle
function setupThemeToggle() {
    const toggleButtons = [
        document.getElementById('theme-toggle'),
        document.getElementById('theme-toggle-mobile')
    ].filter(Boolean);
    const html = document.documentElement;

    if (!toggleButtons.length) return;

    function applyTheme(theme) {
        if (theme === 'dark') {
            html.classList.add('dark');
            html.removeAttribute('data-theme');
        } else {
            html.classList.remove('dark');
            html.setAttribute('data-theme', 'light');
        }
        localStorage.setItem('theme', theme);
        updateToggleIcon(theme);
    }

    const currentTheme = localStorage.getItem('theme') || 'dark';
    if (currentTheme === 'dark') {
        html.classList.add('dark');
        html.removeAttribute('data-theme');
    } else {
        html.classList.remove('dark');
        html.setAttribute('data-theme', 'light');
    }
    updateToggleIcon(currentTheme);

    toggleButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const nextTheme = html.classList.contains('dark') ? 'light' : 'dark';
            applyTheme(nextTheme);
        });
    });
}

function updateToggleIcon(theme) {
    document.querySelectorAll('#theme-toggle i, #theme-toggle-mobile i').forEach((icon) => {
        if (theme === 'light') {
            icon.className = 'fas fa-sun text-yellow-500';
        } else {
            icon.className = 'fas fa-moon text-primary';
        }
    });
}

// Custom Cursor
function setupCustomCursor() {
    const cursor = document.getElementById('custom-cursor');
    const cursorOutline = document.getElementById('custom-cursor-outline');
    if (!cursor || !cursorOutline || window.innerWidth < 768) return;

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let outlineX = 0, outlineY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animate() {
        // Dot follows fast
        cursorX += (mouseX - cursorX) * 0.25;
        cursorY += (mouseY - cursorY) * 0.25;
        cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;

        // Outline follows with lag
        outlineX += (mouseX - outlineX) * 0.12;
        outlineY += (mouseY - outlineY) * 0.12;
        cursorOutline.style.transform = `translate3d(${outlineX - 16}px, ${outlineY - 16}px, 0)`;

        requestAnimationFrame(animate);
    }
    animate();

    const interactables = document.querySelectorAll('a, button, .cursor-pointer, input, textarea');
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('scale-[4]');
            cursorOutline.classList.add('scale-[1.5]', 'border-primary');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('scale-[4]');
            cursorOutline.classList.remove('scale-[1.5]', 'border-primary');
        });
    });
}

// Scroll Reveal
function setupScrollReveal() {
    const observerOptions = { threshold: 0.15 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
}

// Project Modal
const projectData = {
    spotify: {
        title: "Spotify Clone",
        image: "/images/download.jpeg",
        description: "A full-featured music player with custom audio engine, real-time progress tracking, and dynamic volume controls. Built using HTML5, CSS3, and JavaScript.",
        tech: ["HTML5", "CSS3", "JavaScript", "Web Audio API"],
        link: "https://github.com/Pawan0516"
    },
    'ai-chatbot': {
        title: "AI Chatbot",
        image: "/images/profile_image.jpg",
        description: "An intelligent conversational interface that uses natural language processing to understand and respond to user queries. Features include intent recognition and context awareness.",
        tech: ["Python", "NLP", "Socket.io"],
        link: "https://github.com/Pawan0516/EduAnalytics-Flask"
    },
    'portfolio': {
        title: "Portfolio Website",
        image: "/images/a.image.jpg",
        description: "A modern, professional portfolio website built with Express.js, EJS templating, and Tailwind CSS. Features glassmorphism design, smooth animations, and a custom contact form with SQLite database integration.",
        tech: ["Express.js", "Node.js", "Tailwind CSS", "SQLite"],
        link: "https://github.com/Pawan0516"
    },
    'weather-app': {
        title: "Weather Dashboard",
        image: "/images/ach.img.jpg",
        description: "Real-time weather tracking application featuring location-based forecasts, interactive charts, and beautiful UI. Integrates with OpenWeather API for accurate meteorological data.",
        tech: ["React", "REST API", "Chart.js", "Geolocation API"],
        link: "https://github.com/Pawan0516"
    },
    'amazon-clone-2': {
        title: "Amazon Clone",
        image: "/images/profile_image.jpg",
        description: "A full-featured e-commerce website clone of Amazon, built using React, Redux, and Firebase for the frontend, and Node.js, Express.js, and MongoDB for the backend. Features include product catalog, user authentication, shopping cart, and payment processing.",
        tech: ["React", "Redux", "Firebase", "Node.js", "Express.js", "MongoDB"],
        link: "https://pawan0516.github.io/"
    }

};

window.openProjectModal = function(projectId) {
    const data = projectData[projectId];
    const modal = document.getElementById('project-modal');
    const body = document.getElementById('modal-body');
    if (!data || !modal || !body) return;

    body.innerHTML = `
        <div class="relative h-100">
            <img src="${data.image}" alt="${data.title}" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-linear-to-t from-dark to-transparent"></div>
        </div>
        <div class="p-12 space-y-6">
            <h2 class="text-4xl font-black italic text-primary">${data.title}</h2>
            <p class="text-white/70 text-lg leading-relaxed">${data.description}</p>
            <div class="flex flex-wrap gap-3">
                ${data.tech.map(t => `<span class="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-primary uppercase tracking-widest">${t}</span>`).join('')}
            </div>
            <div class="pt-8 flex gap-6">
                <a href="${data.link}" target="_blank" class="px-8 py-4 bg-primary rounded-2xl font-bold flex items-center hover:shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all">
                    <i class="fas fa-external-link-alt mr-2"></i> Visit Live Site
                </a>
                <button onclick="closeProjectModal()" class="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-all">
                    Close
                </button>
            </div>
        </div>
    `;

    modal.classList.remove('opacity-0', 'pointer-events-none');
    modal.classList.add('opacity-100');
    const panel = modal.querySelector('.modal-panel');
    if (panel) {
        panel.classList.remove('scale-95');
        panel.classList.add('scale-100');
    }
    document.body.style.overflow = 'hidden';
};

window.closeProjectModal = function() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;
    modal.classList.add('opacity-0', 'pointer-events-none');
    modal.classList.remove('opacity-100');
    const panel = modal.querySelector('.modal-panel');
    if (panel) {
        panel.classList.add('scale-95');
        panel.classList.remove('scale-100');
    }
    document.body.style.overflow = 'auto';
};

// Background Canvas
function setupCanvas() {
    const canvas = document.getElementById('background-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, particles = [];
    
    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }

    class Particle {
        constructor() {
            this.x = Math.random() * w;
            this.y = Math.random() * h;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = Math.random() * 0.4 - 0.2;
            this.speedY = Math.random() * 0.4 - 0.2;
            this.color = 'rgba(99, 102, 241, ' + (Math.random() * 0.2 + 0.1) + ')';
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > w) this.speedX *= -1;
            if (this.y < 0 || this.y > h) this.speedY *= -1;
        }
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function init() {
        resize();
        particles = Array.from({length: 50}, () => new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, w, h);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', init);
    init();
    animate();
}

// Navigation
function setupNavigation() {
    const header = document.getElementById('header');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenuClose = document.getElementById('mobile-menu-close');

    function openMobileMenu() {
        if (!mobileMenu || !mobileMenuToggle) return;
        mobileMenu.classList.remove('opacity-0', 'pointer-events-none');
        mobileMenu.classList.add('opacity-100');
        mobileMenuToggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
        if (!mobileMenu || !mobileMenuToggle) return;
        mobileMenu.classList.add('opacity-0', 'pointer-events-none');
        mobileMenu.classList.remove('opacity-100');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        if (!document.getElementById('project-modal')?.classList.contains('opacity-100')) {
            document.body.style.overflow = 'auto';
        }
    }

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', openMobileMenu);
    }
    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', closeMobileMenu);
    }
    if (mobileMenu) {
        mobileMenu.addEventListener('click', (event) => {
            if (event.target === mobileMenu) closeMobileMenu();
        });
    }

    window.addEventListener('scroll', () => {
        if (!header) return;
        if (window.scrollY > 50) {
            header.classList.add('py-2', 'bg-dark/95', 'shadow-xl');
            header.classList.remove('py-4', 'bg-dark/80');
        } else {
            header.classList.add('py-4', 'bg-dark/80');
            header.classList.remove('py-2', 'bg-dark/95', 'shadow-xl');
        }
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href) return;
            if (href === '#') {
                e.preventDefault();
                return;
            }
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                closeMobileMenu();
            }
        });
    });

    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        if (mobileMenu && mobileMenu.classList.contains('opacity-100')) {
            closeMobileMenu();
        }
        if (document.getElementById('project-modal')?.classList.contains('opacity-100')) {
            closeProjectModal();
        }
    });

    const modal = document.getElementById('project-modal');
    if (modal) {
        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                closeProjectModal();
            }
        });
    }
}

// Contact Form
function setupContactForm() {
    const form = document.getElementById('contactForm');
    const statusDiv = document.getElementById('submit-status');
    const statusMsg = document.getElementById('status-message');
    const submitBtn = document.getElementById('submitBtn');

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner animate-spin"></i> Sending...';

        try {
            const response = await fetch('/submit_message', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || 'Unable to send message');
            }

            form.classList.add('hidden');
            statusDiv.classList.remove('hidden');
            statusMsg.innerText = result.message || 'Message sent successfully!';
        } catch (error) {
            alert(error.message || 'Something went wrong. Please try again.');
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Send Message <i class="fas fa-paper-plane ml-3"></i>';
        }
    });
}

function setupArsenalScroller() {
    const scroller = document.getElementById('arsenal-scroller');
    const prevBtn = document.getElementById('arsenal-prev');
    const nextBtn = document.getElementById('arsenal-next');

    if (!scroller || !prevBtn || !nextBtn) return;

    const cards = Array.from(scroller.querySelectorAll('.arsenal-card'));
    if (!cards.length) return;

    function scrollToCard(direction) {
        const left = scroller.scrollLeft;
        const cardIndex = cards.findIndex((card) => {
            const delta = Math.abs(card.offsetLeft - left);
            return delta < card.offsetWidth * 0.4;
        });

        const currentIndex = cardIndex >= 0 ? cardIndex : 0;
        const targetIndex = Math.max(0, Math.min(cards.length - 1, currentIndex + direction));
        const targetCard = cards[targetIndex];

        scroller.scrollTo({
            left: targetCard.offsetLeft,
            behavior: 'smooth'
        });
    }

    prevBtn.addEventListener('click', () => scrollToCard(-1));
    nextBtn.addEventListener('click', () => scrollToCard(1));
}

function setupCertificateCarousel() {
    const scroller = document.getElementById('cert-scroller');
    const prevBtn = document.getElementById('cert-prev');
    const nextBtn = document.getElementById('cert-next');

    if (!scroller || !prevBtn || !nextBtn) return;

    const cards = Array.from(scroller.querySelectorAll('.cert-card'));
    if (!cards.length) return;
    if (cards.length === 1) {
        cards[0].classList.add('is-active');
        return;
    }

    let autoSlideTimer = null;
    let autoDirection = 1;
    let scrollTicking = false;
    let isAutoPaused = false;
    let currentIndex = 0;
    const AUTO_DELAY = 2600;
    const ANIMATION_GAP = 560;

    function getCurrentIndex() {
        const viewportCenter = scroller.scrollLeft + scroller.clientWidth / 2;
        let nearestIndex = 0;
        let nearestDistance = Number.POSITIVE_INFINITY;

        cards.forEach((card, index) => {
            const cardCenter = card.offsetLeft + card.offsetWidth / 2;
            const distance = Math.abs(cardCenter - viewportCenter);
            if (distance < nearestDistance) {
                nearestDistance = distance;
                nearestIndex = index;
            }
        });

        return nearestIndex;
    }

    function getTargetLeft(index) {
        const card = cards[index];
        const left = card.offsetLeft - (scroller.clientWidth - card.offsetWidth) / 2;
        const maxLeft = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
        return Math.max(0, Math.min(maxLeft, left));
    }

    function decorateCards() {
        currentIndex = getCurrentIndex();
        cards.forEach((card, index) => {
            const distance = Math.abs(index - currentIndex);
            card.classList.toggle('is-active', distance === 0);
            card.classList.toggle('is-near', distance === 1);

            const tilt = index < currentIndex ? -8 : 8;
            const shouldTilt = distance > 0;
            card.style.setProperty('--cert-tilt', shouldTilt ? `${tilt}deg` : '0deg');
        });
    }

    function goToIndex(index) {
        const safeIndex = Math.max(0, Math.min(cards.length - 1, index));
        const targetLeft = getTargetLeft(safeIndex);
        scroller.scrollTo({
            left: targetLeft,
            behavior: 'smooth'
        });
        currentIndex = safeIndex;
        window.setTimeout(decorateCards, ANIMATION_GAP / 2);
    }

    function scrollByDirection(direction) {
        let next = currentIndex + direction;
        if (next >= cards.length) {
            autoDirection = -1;
            next = cards.length - 2;
        } else if (next < 0) {
            autoDirection = 1;
            next = 1;
        }
        goToIndex(next);
    }

    function queueAutoSlide() {
        if (isAutoPaused) return;
        stopAutoSlide();
        autoSlideTimer = window.setTimeout(() => {
            scrollByDirection(autoDirection);
            queueAutoSlide();
        }, AUTO_DELAY);
    }

    function startAutoSlide() {
        isAutoPaused = false;
        queueAutoSlide();
    }

    function restartAutoSlide(delay = AUTO_DELAY) {
        stopAutoSlide();
        if (isAutoPaused) return;
        autoSlideTimer = window.setTimeout(() => {
            scrollByDirection(autoDirection);
            queueAutoSlide();
        }, delay);
    }

    function pauseAutoSlide() {
        isAutoPaused = true;
        stopAutoSlide();
    }

    function stopAutoSlide() {
        if (!autoSlideTimer) return;
        clearTimeout(autoSlideTimer);
        autoSlideTimer = null;
    }

    prevBtn.addEventListener('click', () => {
        autoDirection = -1;
        scrollByDirection(-1);
        restartAutoSlide(ANIMATION_GAP);
    });

    nextBtn.addEventListener('click', () => {
        autoDirection = 1;
        scrollByDirection(1);
        restartAutoSlide(ANIMATION_GAP);
    });

    scroller.addEventListener('mouseenter', pauseAutoSlide);
    scroller.addEventListener('mouseleave', startAutoSlide);
    scroller.addEventListener('touchstart', pauseAutoSlide, { passive: true });
    scroller.addEventListener('touchend', () => {
        isAutoPaused = false;
        restartAutoSlide(AUTO_DELAY);
    }, { passive: true });
    scroller.addEventListener('scroll', () => {
        if (scrollTicking) return;
        scrollTicking = true;
        requestAnimationFrame(() => {
            decorateCards();
            scrollTicking = false;
        });
    }, { passive: true });

    window.addEventListener('resize', () => {
        goToIndex(currentIndex);
    });

    goToIndex(0);
    decorateCards();
    startAutoSlide();
}
