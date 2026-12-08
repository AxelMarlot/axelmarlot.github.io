const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => { const isOpen = nav.classList.toggle('open'); menuButton.setAttribute('aria-expanded', String(isOpen)); });
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); menuButton?.setAttribute('aria-expanded', 'false'); }));
document.querySelector('#year').textContent = new Date().getFullYear();
// Coordonnées professionnelles d'Axel Marlot
const CONTACT_EMAIL = 'axel.marlotsn@gmail.com';
const CONTACT_PHONE = '+33763509904';
const LINKEDIN_URL = 'https://www.linkedin.com/in/axel-marlot-5009552ba/';
