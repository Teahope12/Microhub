/* MicroHub - Forms JS */
'use strict';

// Generic form validation
function validateForm(form) {
  let valid = true;
  form.querySelectorAll('[required]').forEach(field => {
    const value = field.value.trim();
    const error = field.nextElementSibling?.classList.contains('field-error')
      ? field.nextElementSibling : null;
    if (!value) {
      field.classList.add('is-invalid');
      valid = false;
    } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      field.classList.add('is-invalid');
      valid = false;
    } else {
      field.classList.remove('is-invalid');
      field.classList.add('is-valid');
    }
  });
  return valid;
}

// Contact / demo form
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateForm(contactForm)) {
      const btn = contactForm.querySelector('[type="submit"]');
      btn.textContent = 'Sending...';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = 'Message Sent!';
        btn.style.background = '#059669';
        contactForm.reset();
        contactForm.querySelectorAll('.is-valid').forEach(f => f.classList.remove('is-valid'));
      }, 1500);
    }
  });
}

// Newsletter form
document.querySelectorAll('.newsletter-form').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const input = form.querySelector('input[type="email"]');
    if (input && input.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      if (btn) { btn.textContent = 'Subscribed!'; btn.disabled = true; }
    } else if (input) {
      input.classList.add('is-invalid');
    }
  });
});

// ROI Calculator
const roiCalc = document.getElementById('roi-calculator');
if (roiCalc) {
  function updateROI() {
    const employees = parseInt(document.getElementById('roi-employees')?.value || 50);
    const wage = parseInt(document.getElementById('roi-wage')?.value || 3000);
    const savings = parseFloat(document.getElementById('roi-savings')?.value || 20) / 100;
    const monthly = employees * wage * savings;
    const annual = monthly * 12;
    const roi = ((annual - 48000) / 48000 * 100).toFixed(0);

    const elMonthly = document.getElementById('roi-monthly');
    const elAnnual = document.getElementById('roi-annual');
    const elROI = document.getElementById('roi-percent');

    if (elMonthly) elMonthly.textContent = '₹' + monthly.toLocaleString('en-IN');
    if (elAnnual) elAnnual.textContent = '₹' + annual.toLocaleString('en-IN');
    if (elROI) elROI.textContent = roi + '%';

    document.querySelectorAll('.roi-display-val').forEach(el => {
      const key = el.dataset.display;
      if (key === 'employees') el.textContent = employees;
      if (key === 'wage') el.textContent = '₹' + wage.toLocaleString('en-IN');
      if (key === 'savings') el.textContent = Math.round(savings * 100) + '%';
    });
  }

  roiCalc.querySelectorAll('input[type="range"]').forEach(input => {
    input.addEventListener('input', updateROI);
  });
  updateROI();
}
