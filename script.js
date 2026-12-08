const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#year').textContent = new Date().getFullYear();

// Personnalisation : remplacez ces valeurs avant publication.
const CONTACT_EMAIL = 'VOTRE-EMAIL@exemple.fr';
const LINKEDIN_URL = 'https://www.linkedin.com/in/VOTRE-PROFIL/';
const emailLink = document.querySelector('.contact-actions .button-primary');
const linkedinLink = document.querySelector('#linkedin-link');
if (emailLink) emailLink.href = `mailto:${CONTACT_EMAIL}?subject=Prise%20de%20contact%20-%20Portfolio%20Axel%20Marlot`;
if (linkedinLink) linkedinLink.href = LINKEDIN_URL;
