'use strict';
const menu = document.querySelector('.menu');
const links = document.querySelector('#nav-links');
if (menu && links) {
  document.documentElement.classList.add('js');
  menu.hidden = false;
  const setMenu = (open) => {
    menu.setAttribute('aria-expanded', String(open));
    links.classList.toggle('open', open);
  };
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false); menu.focus();
    }
  });
}
const printButton = document.querySelector('#print-cv');
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener('click', () => window.print());
}
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
const portrait=document.querySelector('#profile-photo');
if(portrait){const fallback=()=>{if(!portrait.src.endsWith('/assets/profile-placeholder.svg')){portrait.src='assets/profile-placeholder.svg';portrait.alt='Profile photo placeholder';}};portrait.addEventListener('error',fallback);if(portrait.complete && !portrait.naturalWidth)fallback();}
