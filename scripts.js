
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');

function handleNavbarScroll() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', handleNavbarScroll);

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
});


navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);


navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});


function revealOnScroll() {
    const reveals = document.querySelectorAll('.glass-card, .section-header');

    reveals.forEach((element, index) => {
        const rect = element.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        if (rect.top < windowHeight - 80) {
            setTimeout(() => {
                element.classList.add('revealed');
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}

document.querySelectorAll('.glass-card, .section-header').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(40px)';
    element.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
});

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', () => {
    setTimeout(revealOnScroll, 100);
});

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');


    if (!name || !email || !message) {
        showNotification('[ ERROR ] All fields are required.', 'error');
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('[ ERROR ] Invalid email format.', 'error');
        return;
    }
    const submitButton = contactForm.querySelector('button[type="submit"]');
    submitButton.innerHTML = '<span>TRANSMITTING...</span><i class="fas fa-spinner fa-spin"></i>';
    submitButton.disabled = true;

    setTimeout(() => {
        showNotification('[ SUCCESS ] Message sent successfully.', 'success');
        contactForm.reset();
        submitButton.innerHTML = '<span>Send Message</span><i class="fas fa-paper-plane"></i>';
        submitButton.disabled = false;
    }, 1500);
});

function showNotification(message, type) {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }


    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-glitch"></div>
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle'}"></i>
        <span>${message}</span>
    `;

    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        padding: 18px 28px;
        background: rgba(13, 13, 20, 0.95);
        color: ${type === 'success' ? '#00f5ff' : '#ff2d95'};
        border: 1px solid ${type === 'success' ? '#00f5ff' : '#ff2d95'};
        border-radius: 4px;
        display: flex;
        align-items: center;
        gap: 15px;
        font-weight: 600;
        font-family: 'Inter', sans-serif;
        text-transform: uppercase;
        letter-spacing: 1px;
        font-size: 0.85rem;
        box-shadow: 
            0 0 30px ${type === 'success' ? 'rgba(0, 245, 255, 0.4)' : 'rgba(255, 45, 149, 0.4)'},
            inset 0 0 20px ${type === 'success' ? 'rgba(0, 245, 255, 0.1)' : 'rgba(255, 45, 149, 0.1)'};
        z-index: 10000;
        animation: notificationSlide 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    `;

    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        @keyframes notificationSlide {
            0% { transform: translateX(120%) rotate(10deg); opacity: 0; }
            60% { transform: translateX(-10%) rotate(-2deg); }
            100% { transform: translateX(0) rotate(0); opacity: 1; }
        }
        @keyframes notificationOut {
            0% { transform: translateX(0); opacity: 1; }
            100% { transform: translateX(120%); opacity: 0; }
        }
    `;
    document.head.appendChild(styleSheet);

    document.body.appendChild(notification);

    let glitchCount = 0;
    const glitchInterval = setInterval(() => {
        if (glitchCount < 3) {
            notification.style.transform = `translateX(${Math.random() * 6 - 3}px)`;
            setTimeout(() => {
                notification.style.transform = '';
            }, 50);
            glitchCount++;
        }
    }, 500);

    setTimeout(() => {
        clearInterval(glitchInterval);
        notification.style.animation = 'notificationOut 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

function parallaxHero() {
    const heroBg = document.querySelector('.hero-bg');
    const heroAvatar = document.querySelector('.hero-avatar');
    const scrollY = window.scrollY;

    if (heroBg && scrollY < window.innerHeight) {
        heroBg.style.transform = `translateY(${scrollY * 0.3}px) scale(${1 + scrollY * 0.0005})`;
        heroBg.style.opacity = 1 - scrollY * 0.001;
    }

    if (heroAvatar && scrollY < window.innerHeight) {
        heroAvatar.style.transform = `translateY(${scrollY * -0.2}px)`;
    }
}

window.addEventListener('scroll', parallaxHero);

function createMatrixRain() {
    const canvas = document.createElement('canvas');
    canvas.id = 'matrix-rain';
    canvas.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        opacity: 0.05;
    `;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789';
    const charArray = chars.split('');
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    function draw() {
        ctx.fillStyle = 'rgba(13, 13, 13, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#00f5ff';
        ctx.font = `${fontSize}px monospace`;

        for (let i = 0; i < drops.length; i++) {
            const char = charArray[Math.floor(Math.random() * charArray.length)];
            ctx.fillText(char, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    setInterval(draw, 50);

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}
function createCyberCursor() {
    const cursor = document.createElement('div');
    cursor.id = 'cyber-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        border: 2px solid #00f5ff;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transform: translate(-50%, -50%);
        transition: width 0.2s, height 0.2s, border-color 0.2s;
        box-shadow: 0 0 20px rgba(0, 245, 255, 0.5);
    `;
    document.body.appendChild(cursor);

    const cursorGlow = document.createElement('div');
    cursorGlow.style.cssText = `
        position: fixed;
        width: 300px;
        height: 300px;
        background: radial-gradient(circle, rgba(0, 245, 255, 0.1) 0%, rgba(255, 0, 255, 0.05) 50%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9998;
        transform: translate(-50%, -50%);
        transition: opacity 0.3s ease;
    `;
    document.body.appendChild(cursorGlow);

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorGlow.style.left = mouseX + 'px';
        cursorGlow.style.top = mouseY + 'px';
    });

    // Smooth cursor following
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const interactiveElements = document.querySelectorAll('a, button, .glass-card, input, textarea');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.width = '40px';
            cursor.style.height = '40px';
            cursor.style.borderColor = '#ff00ff';
            cursor.style.boxShadow = '0 0 30px rgba(255, 0, 255, 0.6)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.width = '20px';
            cursor.style.height = '20px';
            cursor.style.borderColor = '#00f5ff';
            cursor.style.boxShadow = '0 0 20px rgba(0, 245, 255, 0.5)';
        });
    });

    if (window.innerWidth < 768 || !window.matchMedia('(hover: hover)').matches) {
        cursor.style.display = 'none';
        cursorGlow.style.display = 'none';
    }
}

function randomGlitch() {
    const body = document.body;

    setInterval(() => {
        if (Math.random() > 0.95) {
            body.style.filter = `hue-rotate(${Math.random() * 20 - 10}deg)`;
            setTimeout(() => {
                body.style.filter = '';
            }, 100);
        }
    }, 2000);
}

function createParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.id = 'particles';
    particleContainer.style.cssText = `
        position: fixed;
        inset: 0;
        pointer-events: none;
        z-index: -1;
        overflow: hidden;
    `;
    document.body.appendChild(particleContainer);

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 4 + 1;
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: ${Math.random() > 0.5 ? '#00f5ff' : '#ff00ff'};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            opacity: ${Math.random() * 0.5 + 0.2};
            box-shadow: 0 0 ${size * 3}px currentColor;
            animation: floatParticle ${Math.random() * 10 + 10}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        particleContainer.appendChild(particle);
    }

    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatParticle {
            0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
            10% { opacity: 0.5; }
            90% { opacity: 0.5; }
            100% { transform: translateY(-100vh) rotate(720deg); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

document.addEventListener('DOMContentLoaded', () => {
    updateActiveNavLink();

    setTimeout(revealOnScroll, 100);

    if (window.matchMedia('(hover: hover)').matches && window.innerWidth >= 768) {
        createCyberCursor();
        createMatrixRain();
        createParticles();
    }

    randomGlitch();
    console.log('%c⚡ CYBERPUNK PORTFOLIO INITIALIZED', 'color: #00f5ff; font-size: 16px; font-weight: bold; text-shadow: 0 0 10px #00f5ff;');
});
