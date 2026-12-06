import './bootstrap';

const passwordField = document.querySelector('.password-field');
const passwordToggle = passwordField?.querySelector('.password-toggle');
const passwordInput = passwordField?.querySelector('input');

passwordToggle?.addEventListener('click', () => {
    const revealPassword = passwordInput.type === 'password';
    passwordInput.type = revealPassword ? 'text' : 'password';
    passwordToggle.textContent = revealPassword ? 'Hide' : 'Show';
    passwordToggle.setAttribute('aria-pressed', String(revealPassword));
});

const menuButton = document.querySelector('.js-colorlib-nav-toggle');
const aside = document.querySelector('#colorlib-aside');

function closeMenu() {
    document.body.classList.remove('nav-open');
    menuButton?.setAttribute('aria-expanded', 'false');
}

menuButton?.addEventListener('click', () => {
    const isOpen = document.body.classList.toggle('nav-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('#colorlib-main-menu a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        closeMenu();
    });
});

document.addEventListener('click', (event) => {
    if (document.body.classList.contains('nav-open') && aside && !aside.contains(event.target) && !menuButton?.contains(event.target)) {
        closeMenu();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
});

const sections = document.querySelectorAll('[data-section]');
if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            document.querySelectorAll('#colorlib-main-menu li').forEach((item) => item.classList.remove('active'));
            document.querySelector(`#colorlib-main-menu a[data-nav-section="${entry.target.dataset.section}"]`)?.closest('li')?.classList.add('active');
        });
    }, { rootMargin: '-20% 0px -65% 0px' });
    sections.forEach((section) => sectionObserver.observe(section));
}
