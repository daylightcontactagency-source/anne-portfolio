// Initialisation AOS
AOS.init({
    duration: 800,
    once: true,
    offset: 100
});

// ========== MENU BURGER ==========
const burgerBtn = document.getElementById('burgerBtn');
const navLinks = document.getElementById('navLinks');
const body = document.body;

function toggleMenu() {
    navLinks.classList.toggle('active');
    burgerBtn.classList.toggle('active');
    body.classList.toggle('menu-open');
}

function closeMenu() {
    navLinks.classList.remove('active');
    burgerBtn.classList.remove('active');
    body.classList.remove('menu-open');
}

// Écouter le clic sur le burger
if (burgerBtn) {
    burgerBtn.addEventListener('click', toggleMenu);
}

// Fermer le menu quand on clique sur un lien
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Fermer le menu si on clique à l'extérieur
document.addEventListener('click', function(event) {
    const isClickInsideMenu = navLinks && navLinks.contains(event.target);
    const isClickOnBurger = burgerBtn && burgerBtn.contains(event.target);
    
    if (navLinks && navLinks.classList.contains('active') && !isClickInsideMenu && !isClickOnBurger) {
        closeMenu();
    }
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            closeMenu();
        }
    });
});

// Active link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 300) {
            current = section.getAttribute('id');
        }
    });
    
    navItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Typed text effect
const typedTextSpan = document.querySelector('.typed-text');
if (typedTextSpan) {
    const texts = ['Développeuse Full Stack', 'Architecte Symfony', 'Créatrice de solutions digitales', 'Experte Laravel'];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function type() {
        const currentText = texts[textIndex];
        if (isDeleting) {
            typedTextSpan.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typedTextSpan.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            setTimeout(type, 2000);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            setTimeout(type, 500);
        } else {
            setTimeout(type, isDeleting ? 50 : 100);
        }
    }
    type();
}

// Counter animation
const counters = document.querySelectorAll('.stat-number');
const speed = 200;

const animateCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = parseInt(counter.getAttribute('data-count'));
            const count = parseInt(counter.innerText);
            const increment = Math.ceil(target / speed);
            
            if (count < target) {
                counter.innerText = count + increment;
                setTimeout(updateCount, 30);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
};

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    observer.observe(heroStats);
}

// Contact form
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const inputs = this.querySelectorAll('input, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
            if (input.hasAttribute('required') && !input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ef4444';
            } else {
                input.style.borderColor = '#e0e0e0';
            }
        });
        
        if (isValid) {
            formMessage.textContent = '✅ Message envoyé avec succès ! Je reviens vers vous rapidement.';
            formMessage.style.color = '#10b981';
            this.reset();
            setTimeout(() => {
                formMessage.textContent = '';
            }, 5000);
        } else {
            formMessage.textContent = '⚠️ Veuillez remplir tous les champs obligatoires.';
            formMessage.style.color = '#ef4444';
        }
    });
}

// Header scroll effect
const header = document.querySelector('.premium-header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.style.padding = '12px 0';
        header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.08)';
    } else {
        header.style.padding = '18px 0';
        header.style.boxShadow = 'none';
    }
});