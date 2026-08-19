// Mobile menu toggle
const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Auto-update footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Simple contact form handler (placeholder - no real backend yet)
const form = document.getElementById('contact-form');
const formMsg = document.getElementById('form-msg');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  formMsg.textContent = "Thanks for reaching out! (Connect this form to an email century like Formspree to make it live.)";
  form.reset();
});