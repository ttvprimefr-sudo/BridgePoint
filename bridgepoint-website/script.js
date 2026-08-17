// mobile menu
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (hamburgerBtn && mobileMenu) {
  hamburgerBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));
}

// scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));

// contact form validation (only present on contact.html)
const form = document.getElementById('contact-form');
const success = document.getElementById('form-success');
if (form && success) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;
    const required = form.querySelectorAll('[required]');
    required.forEach(field => {
      const errEl = field.closest('.field').querySelector('.err');
      field.classList.remove('invalid');
      errEl.textContent = '';
      if (!field.value.trim()) {
        field.classList.add('invalid');
        errEl.textContent = 'This field is required.';
        valid = false;
      } else if (field.type === 'email') {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!re.test(field.value.trim())) {
          field.classList.add('invalid');
          errEl.textContent = 'Enter a valid email address.';
          valid = false;
        }
      }
    });
    if (valid) {
      form.classList.add('hide');
      success.classList.add('show');
    }
  });
}
