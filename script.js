// Aslam Techverse — navigation, reveal animations and enquiry form
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuButton?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

// Reveal sections as they enter the viewport.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('visible'));
}

// Prefill the enquiry course when a course card is selected.
document.querySelectorAll('[data-course]').forEach(link => {
  link.addEventListener('click', () => {
    const select = document.querySelector('#courseSelect');
    if (select) select.value = link.dataset.course;
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

const form = document.querySelector('#enquiryForm');
const feedback = document.querySelector('.form-feedback');

// IMPORTANT: Replace this with your real business email before publishing.
const BUSINESS_EMAIL = 'aurangjeba790@gmail.com';

form?.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const subject = `Course enquiry — ${data.get('course')}`;
  const body = [
    'New enquiry from the Aslam Techverse website',
    '',
    `Name: ${data.get('name')}`,
    `Phone: ${data.get('phone')}`,
    `Email: ${data.get('email')}`,
    `Course: ${data.get('course')}`,
    `Learning goals: ${data.get('message') || 'Not provided'}`
  ].join('\n');

  if (BUSINESS_EMAIL === 'your-email@example.com') {
    feedback.textContent = 'Please add your official email address in script.js to receive enquiries.';
    return;
  }

  const mailto = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
  feedback.textContent = 'Your email app should open with the enquiry ready to send.';
});
