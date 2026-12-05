const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  document.body.classList.toggle('menu-open', isOpen);
});

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    document.body.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('consultation-form');
const formNote = document.getElementById('form-note');

form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent('Consultation request');
  const body = encodeURIComponent([
    'Name: ' + data.get('name'),
    'Phone: ' + data.get('phone'),
    'Email: ' + data.get('email'),
    'Legal matter: ' + data.get('matter'),
    '',
    'Brief overview:',
    data.get('message')
  ].join('\n'));
  formNote.textContent = 'Opening your email application…';
  formNote.style.color = '#4a7153';
  window.location.href = 'mailto:mohit121happy@gmail.com?subject=' + subject + '&body=' + body;
});
