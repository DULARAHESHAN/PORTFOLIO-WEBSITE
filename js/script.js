// ── Mobile navigation toggle ──
const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');

if (hamburger) {
  hamburger.addEventListener('click', function () {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  });
}

document.querySelectorAll('.nav-links a').forEach(function (link) {
  link.addEventListener('click', function () {
    navLinks.classList.remove('open');
    if (hamburger) hamburger.classList.remove('active');
  });
});

// ── Contact form validation ──
var form       = document.getElementById('contactForm');
var successMsg = document.getElementById('successMsg');

if (form && successMsg) {

  function showError(input, msg) {
    clearError(input);
    input.classList.add('input-error');
    var err = document.createElement('span');
    err.className   = 'field-error';
    err.textContent = msg;
    input.parentNode.appendChild(err);
  }

  function clearError(input) {
    input.classList.remove('input-error');
    var existing = input.parentNode.querySelector('.field-error');
    if (existing) existing.remove();
  }

  form.querySelectorAll('input, textarea').forEach(function (field) {
    field.addEventListener('input', function () { clearError(field); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    e.stopPropagation();

    var nameEl    = document.getElementById('name');
    var emailEl   = document.getElementById('email');
    var subjectEl = document.getElementById('subject');
    var messageEl = document.getElementById('message');
    var valid     = true;
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameEl.value.trim()) {
      showError(nameEl, 'Please enter your name.');
      valid = false;
    }
    if (!emailEl.value.trim()) {
      showError(emailEl, 'Please enter your email.');
      valid = false;
    } else if (!emailPattern.test(emailEl.value.trim())) {
      showError(emailEl, 'Please enter a valid email address.');
      valid = false;
    }
    if (!subjectEl.value.trim()) {
      showError(subjectEl, 'Please enter a subject.');
      valid = false;
    }
    if (!messageEl.value.trim()) {
      showError(messageEl, 'Please write a message.');
      valid = false;
    }

    if (!valid) return;

    var btn = form.querySelector('.btn-submit');
    btn.textContent = 'Sending…';
    btn.disabled    = true;

    setTimeout(function () {
      form.reset();
      btn.textContent = 'Send Message';
      btn.disabled    = false;

      successMsg.style.display = 'block';
      requestAnimationFrame(function () {
        successMsg.classList.add('show');
      });

      setTimeout(function () {
        successMsg.classList.remove('show');
        setTimeout(function () { successMsg.style.display = 'none'; }, 400);
      }, 5000);

    }, 1000);
  });
}
