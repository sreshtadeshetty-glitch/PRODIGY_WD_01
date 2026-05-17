// ===== NAVBAR SCROLL EFFECT =====

const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {

    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    }
    else {
        navbar.classList.remove('scrolled');
    }

});

// ===== MOBILE MENU =====

const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.onclick = () => {
    navLinks.classList.toggle('active');
}

// ===== ACTIVE NAV LINKS =====

const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {

    let current = '';

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (scrollY >= sectionTop - 150) {
            current = section.getAttribute('id');
        }

    });

    navItems.forEach(link => {

        link.classList.remove('active');

        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }

    });

});

// ===== SCROLL REVEAL =====

const reveals = document.querySelectorAll('.reveal');

function revealSections() {

    reveals.forEach(reveal => {

        const windowHeight = window.innerHeight;
        const revealTop = reveal.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {
            reveal.classList.add('active');
        }

    });

}

window.addEventListener('scroll', revealSections);

revealSections();