// ==================== Language & Theme Setup ====================
const langToggle = document.getElementById('langToggle');
const themeToggle = document.getElementById('themeToggle');
let currentLang = localStorage.getItem('lang') || 'zh';
let currentTheme = localStorage.getItem('theme') || 'light';

// Initialize language and theme on load
document.addEventListener('DOMContentLoaded', () => {
    initializeLanguage();
    initializeTheme();
    setupAnimations();
    setupEventListeners();
    setupFormValidation();
});

// ==================== Language System ====================
function initializeLanguage() {
    if (currentLang === 'en') {
        switchLanguage('en');
    }
}

function switchLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    
    // Update all elements with data-en and data-zh
    document.querySelectorAll('[data-en][data-zh]').forEach(element => {
        element.textContent = lang === 'en' ? element.dataset.en : element.dataset.zh;
    });
    
    // Update language toggle button
    const langText = langToggle.querySelector('.lang-text');
    langText.textContent = lang === 'en' ? '中文' : 'English';
    
    // Add animation
    langToggle.classList.add('flip-animation');
    setTimeout(() => langToggle.classList.remove('flip-animation'), 300);
}

langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'zh' : 'en';
    switchLanguage(currentLang);
});

// ==================== Theme System ====================
function initializeTheme() {
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-theme');
        updateThemeIcon();
    }
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon();
    
    // Add animation
    themeToggle.classList.add('spin-animation');
    setTimeout(() => themeToggle.classList.remove('spin-animation'), 500);
}

function updateThemeIcon() {
    const icon = themeToggle.querySelector('.theme-icon');
    icon.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
}

themeToggle.addEventListener('click', toggleTheme);

// ==================== GSAP Animations ====================
gsap.registerPlugin(ScrollTrigger);

function setupAnimations() {
    // Hero section animations
    animateHeroSection();
    
    // About cards animation
    animateAboutCards();
    
    // Achievement items animation
    animateAchievementItems();
    
    // Skill badges animation
    animateSkillBadges();
    
    // Project cards animation
    animateProjectCards();
    
    // Contact section animation
    animateContactSection();
    
    // Scroll reveal animations
    setupScrollReveal();
}

function animateHeroSection() {
    const tl = gsap.timeline();
    
    // Hero text animation
    tl.from('.hero-name', {
        duration: 0.8,
        opacity: 0,
        y: 30,
        ease: 'power2.out'
    }, 0);
    
    tl.from('.hero-title', {
        duration: 0.8,
        opacity: 0,
        y: 30,
        ease: 'power2.out'
    }, 0.1);
    
    tl.from('.hero-subtitle', {
        duration: 0.8,
        opacity: 0,
        y: 30,
        ease: 'power2.out'
    }, 0.2);
    
    tl.from('.hero-cta a', {
        duration: 0.6,
        opacity: 0,
        y: 20,
        stagger: 0.1,
        ease: 'power2.out'
    }, 0.3);
    
    // Profile image animation
    tl.from('.profile-image img', {
        duration: 0.8,
        opacity: 0,
        scale: 0.9,
        ease: 'back.out'
    }, 0);
    
    // Blobs animation
    gsap.to('.blob-1', {
        duration: 15,
        rotation: 360,
        repeat: -1,
        ease: 'none'
    });
    
    gsap.to('.blob-2', {
        duration: 18,
        rotation: -360,
        repeat: -1,
        ease: 'none'
    });
    
    gsap.to('.blob-3', {
        duration: 20,
        rotation: 360,
        repeat: -1,
        ease: 'none'
    });
}

function animateAboutCards() {
    const cards = document.querySelectorAll('.about-card');
    
    cards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            opacity: 0,
            y: 40,
            delay: index * 0.15,
            ease: 'power2.out'
        });
    });
}

function animateAchievementItems() {
    const items = document.querySelectorAll('.achievement-item');
    
    items.forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            opacity: 0,
            x: -40,
            delay: index * 0.1,
            ease: 'power2.out'
        });
    });
}

function animateSkillBadges() {
    const badges = document.querySelectorAll('.skill-badge');
    
    badges.forEach((badge, index) => {
        gsap.from(badge, {
            scrollTrigger: {
                trigger: badge,
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            duration: 0.6,
            opacity: 0,
            scale: 0.8,
            delay: (index % 6) * 0.08,
            ease: 'back.out'
        });
        
        // Hover animation
        badge.addEventListener('mouseenter', () => {
            gsap.to(badge, {
                duration: 0.3,
                scale: 1.1,
                ease: 'power2.out'
            });
        });
        
        badge.addEventListener('mouseleave', () => {
            gsap.to(badge, {
                duration: 0.3,
                scale: 1,
                ease: 'power2.out'
            });
        });
    });
}

function animateProjectCards() {
    const cards = document.querySelectorAll('.project-card');
    
    cards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            opacity: 0,
            y: 40,
            delay: index * 0.15,
            ease: 'power2.out'
        });
    });
}

function animateContactSection() {
    const contactInfo = document.querySelector('.contact-info');
    const contactForm = document.querySelector('.contact-form');
    
    if (contactInfo) {
        gsap.from(contactInfo, {
            scrollTrigger: {
                trigger: contactInfo,
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            opacity: 0,
            x: -50,
            ease: 'power2.out'
        });
    }
    
    if (contactForm) {
        gsap.from(contactForm, {
            scrollTrigger: {
                trigger: contactForm,
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            opacity: 0,
            x: 50,
            ease: 'power2.out'
        });
    }
}

function setupScrollReveal() {
    // Animate section headers on scroll
    document.querySelectorAll('.section-header').forEach(header => {
        gsap.from(header, {
            scrollTrigger: {
                trigger: header,
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            opacity: 0,
            y: 30,
            ease: 'power2.out'
        });
    });
    
    // Animate social links
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach((link, index) => {
        gsap.from(link, {
            scrollTrigger: {
                trigger: link,
                start: 'top center+=50',
                toggleActions: 'play none none reverse'
            },
            duration: 0.6,
            opacity: 0,
            y: 20,
            delay: index * 0.08,
            ease: 'power2.out'
        });
    });
}

// ==================== Event Listeners ====================
function setupEventListeners() {
    // CTA buttons smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    gsap.to(window, {
                        duration: 0.8,
                        scrollTo: { y: target, offsetY: 60 },
                        ease: 'power2.inOut'
                    });
                }
            }
        });
    });
    
    // Add hover effects to interactive elements
    setupHoverEffects();
}

function setupHoverEffects() {
    // Navbar logo hover
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('mouseenter', () => {
            gsap.to(logo, { duration: 0.3, scale: 1.1, ease: 'power2.out' });
        });
        logo.addEventListener('mouseleave', () => {
            gsap.to(logo, { duration: 0.3, scale: 1, ease: 'power2.out' });
        });
    }
    
    // Project link animations
    document.querySelectorAll('.project-link').forEach(link => {
        link.addEventListener('mouseenter', () => {
            gsap.to(link, {
                duration: 0.3,
                scale: 1.1,
                ease: 'power2.out'
            });
        });
        link.addEventListener('mouseleave', () => {
            gsap.to(link, {
                duration: 0.3,
                scale: 1,
                ease: 'power2.out'
            });
        });
    });
    
    // Social link animations
    document.querySelectorAll('.social-link').forEach(link => {
        link.addEventListener('mouseenter', () => {
            gsap.to(link, {
                duration: 0.3,
                y: -4,
                ease: 'power2.out'
            });
        });
        link.addEventListener('mouseleave', () => {
            gsap.to(link, {
                duration: 0.3,
                y: 0,
                ease: 'power2.out'
            });
        });
    });
}

// ==================== Form Handling ====================
function setupFormValidation() {
    const form = document.querySelector('.contact-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const inputs = form.querySelectorAll('input, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                highlightError(input);
            } else {
                clearError(input);
            }
        });
        
        if (isValid) {
            // Show success animation
            const button = form.querySelector('button');
            gsap.to(button, {
                duration: 0.3,
                scale: 0.95,
                ease: 'power2.out'
            });
            
            gsap.to(button, {
                duration: 0.3,
                scale: 1,
                ease: 'power2.out',
                delay: 0.15
            });
            
            // Show success message
            showNotification(currentLang === 'en' ? 'Message sent successfully!' : '訊息已成功傳送！', 'success');
            
            // Reset form
            setTimeout(() => {
                form.reset();
            }, 300);
        }
    });
}

function highlightError(input) {
    gsap.to(input, {
        duration: 0.2,
        borderColor: '#ff3b30',
        boxShadow: '0 0 0 3px rgba(255, 59, 48, 0.1)'
    });
}

function clearError(input) {
    gsap.to(input, {
        duration: 0.2,
        borderColor: 'var(--border)',
        boxShadow: 'none'
    });
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#34C759' : '#FF3B30'};
        color: white;
        border-radius: 8px;
        font-weight: 600;
        z-index: 10000;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
    `;
    
    document.body.appendChild(notification);
    
    gsap.from(notification, {
        duration: 0.3,
        opacity: 0,
        y: -20,
        ease: 'power2.out'
    });
    
    gsap.to(notification, {
        duration: 0.3,
        opacity: 0,
        y: -20,
        ease: 'power2.in',
        delay: 3
    }, () => {
        notification.remove();
    });
}

// ==================== Keyboard Shortcuts ====================
document.addEventListener('keydown', (e) => {
    // Alt + L for language toggle
    if (e.altKey && e.key === 'l') {
        langToggle.click();
    }
    
    // Alt + T for theme toggle
    if (e.altKey && e.key === 't') {
        themeToggle.click();
    }
});

// ==================== Navbar Scroll Effect ====================
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    
    // Add shadow to navbar on scroll
    if (scrollTop > 10) {
        navbar.style.boxShadow = 'var(--shadow-sm)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScrollTop = scrollTop;
});

// ==================== Mouse Follow Effect ====================
document.addEventListener('mousemove', (e) => {
    const blobs = document.querySelectorAll('.gradient-blob');
    blobs.forEach(blob => {
        const moveX = (e.clientX / window.innerWidth - 0.5) * 20;
        const moveY = (e.clientY / window.innerHeight - 0.5) * 20;
        
        gsap.to(blob, {
            duration: 1,
            x: moveX,
            y: moveY,
            ease: 'power1.out'
        });
    });
});

// ==================== Add CSS Animation Classes ====================
const style = document.createElement('style');
style.textContent = `
    @keyframes flip-animation {
        0%, 100% { transform: rotateY(0deg); }
        50% { transform: rotateY(180deg); }
    }
    
    .flip-animation {
        animation: flip-animation 0.3s ease-out;
    }
    
    @keyframes spin-animation {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    .spin-animation {
        animation: spin-animation 0.5s ease-out;
    }
    
    @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
    }
    
    .pulse {
        animation: pulse 2s ease-in-out infinite;
    }
`;
document.head.appendChild(style);

// ==================== Intersection Observer for Performance ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe elements for lazy animations
document.querySelectorAll('.about-card, .achievement-item, .project-card').forEach(el => {
    observer.observe(el);
});

// ==================== Console Easter Egg ====================
console.log('%c🎉 Welcome to Yuki Lin\'s Portfolio! 🎉', 'font-size: 20px; color: #667eea; font-weight: bold;');
console.log('%cTips:', 'font-size: 14px; color: #667eea; font-weight: bold;');
console.log('%cAlt + L - Toggle Language', 'color: #764ba2; font-size: 12px;');
console.log('%cAlt + T - Toggle Theme', 'color: #764ba2; font-size: 12px;');
console.log('%cEnjoy exploring! ✨', 'color: #667eea; font-size: 12px; font-style: italic;');
