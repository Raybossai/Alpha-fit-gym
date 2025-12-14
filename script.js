// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

navToggle.addEventListener('click', ()=> {
  navLinks.classList.toggle('open');
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({behavior:'smooth', block:'start'});
    // close mobile nav
    if (navLinks.classList.contains('open')) navLinks.classList.remove('open');
  });
});

// Simple contact form validation + mock submission
const form = document.getElementById('contact-form');
const formMsg = document.getElementById('form-msg');

form.addEventListener('submit', function(e){
  e.preventDefault();
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();

  if (name.length < 2) {
    formMsg.textContent = 'Please enter a valid name.';
    formMsg.style.color = '#ffb3b3';
    return;
  }

  const phoneDigits = phone.replace(/\D/g,'');
  if (phoneDigits.length < 7) {
    formMsg.textContent = 'Please enter a valid phone number.';
    formMsg.style.color = '#ffb3b3';
    return;
  }

  // Mock "send"
  formMsg.style.color = '#bfffb0';
  formMsg.textContent = 'Thanks! We will call you in 24 hours. (Mock send)';
  form.reset();
});
