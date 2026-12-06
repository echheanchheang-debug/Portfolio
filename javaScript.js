// ===== Smooth scroll for every link that points to a section (#home, #about, ...) =====
const navBar = document.querySelector('.navBar');
const mobileMenu = document.getElementById('mobileMenu');
const menuBtn = document.getElementById('menuBtn');
const links = document.querySelectorAll('a[href^="#"]');

function scrollToSection(id) {
    const target = document.querySelector(id);
    if (!target) return;

    // subtract the sticky navbar height so the section title isn't hidden under it
    const top = target.getBoundingClientRect().top + window.scrollY - navBar.offsetHeight;
    window.scrollTo({ top: id === '#home' ? 0 : top, behavior: 'smooth' });
}

links.forEach(link => {
    link.addEventListener('click', e => {
        const id = link.getAttribute('href');
        if (id.length < 2) return;           // ignore href="#"
        e.preventDefault();
        scrollToSection(id);
        history.pushState(null, '', id);     // keeps the URL in sync (optional)
        closeMobileMenu();
    });
});

// ===== Mobile menu =====
function closeMobileMenu() {
    mobileMenu.classList.add('hidden');
    mobileMenu.classList.remove('flex');
    menuBtn.setAttribute('aria-expanded', 'false');
}

menuBtn.addEventListener('click', () => {
    const isOpen = !mobileMenu.classList.contains('hidden');
    if (isOpen) {
        closeMobileMenu();
    } else {
        mobileMenu.classList.remove('hidden');
        mobileMenu.classList.add('flex');
        menuBtn.setAttribute('aria-expanded', 'true');
    }
});

// ===== Highlight the nav link of the section you're currently viewing =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.menu a, #mobileMenu a');

function setActiveLink() {
    const scrollPos = window.scrollY + navBar.offsetHeight + 80;
    let current = 'home';

    sections.forEach(section => {
        if (scrollPos >= section.offsetTop) current = section.id;
    });

    navLinks.forEach(link => {
        const active = link.getAttribute('href') === '#' + current;
        link.classList.toggle('bg-slate-100', active);
        link.classList.toggle('font-semibold', active);
    });
}

window.addEventListener('scroll', setActiveLink);
window.addEventListener('load', setActiveLink);