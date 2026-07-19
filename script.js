// Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');

menuBtn.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

// Close menu when a link is tapped (mobile)
document.querySelectorAll('#navMenu a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
  });
});

// Contact form (front-end only, no backend yet)
const form = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  formNote.textContent = `Thanks${name ? ", " + name : ""}! This form doesn't send messages yet — connect it to a service like Formspree, or use the email link instead.`;
  form.reset();
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
