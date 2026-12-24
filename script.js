
document.addEventListener('DOMContentLoaded', () => {alert('Maharashtra Land Hub JavaScript Working');
  const gate = document.getElementById('registerGate');
  const gateForm = document.getElementById('registerForm');
  const contactForm = document.getElementById('contactForm');

  // Registration status
  if (sessionStorage.getItem('mhl_registered') === 'yes') {
    localStorage.setItem('mhl_registered', 'yes');
  }

  function closeRegistration() {
    if (gate) gate.style.display = 'none';
  }

  function openRegistration() {
    if (gate) gate.style.display = 'flex';
  }

  if (localStorage.getItem('mhl_registered') === 'yes') {
    closeRegistration();
  } else {
    openRegistration();
  }

  // Registration buttons
  document.querySelectorAll('[data-open-register]').forEach(btn => {
    btn.addEventListener('click', openRegistration);
  });

  // WhatsApp function
  function sendToWhatsApp(data, subject) {
    const message = [
      'Maharashtra Land Hub',
      'Enquiry: ' + subject,
      'Name: ' + (data.name || ''),
      'Mobile: ' + (data.phone || ''),
      'City: ' + (data.city || ''),
      'Interest: ' + (data.interest || data.location || ''),
      'Message: ' + (data.message || '')
    ].join('\n');

    const url = 'https://wa.me/919082605462?text=' +
      encodeURIComponent(message);

    window.open(url, '_blank');
  }

  // Registration form
  gateForm?.addEventListener('submit', e => {
    e.preventDefault();

    if (!gateForm.reportValidity()) return;

    const data = Object.fromEntries(
      new FormData(gateForm).entries()
    );

    localStorage.setItem('mhl_registered', 'yes');
    sessionStorage.setItem('mhl_registered', 'yes');

    closeRegistration();

    document.getElementById('home')?.scrollIntoView({
      behavior: 'smooth'
    });

    sendToWhatsApp(data, 'Website registration');
  });

  // Contact form
  contactForm?.addEventListener('submit', e => {
    e.preventDefault();

    if (!contactForm.reportValidity()) return;

    const data = Object.fromEntries(
      new FormData(contactForm).entries()
    );

    sendToWhatsApp(data, 'Website enquiry');
    contactForm.reset();
  });

  // Mobile menu
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');

  menuBtn?.addEventListener('click', () => {
    navLinks?.classList.toggle('active');
  });

  navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });

  // Language button
  const langBtn = document.getElementById('langBtn');
  let marathi = false;

  langBtn?.addEventListener('click', () => {
    marathi = !marathi;

    document.querySelectorAll('[data-en][data-mr]').forEach(el => {
      el.textContent = marathi
        ? el.dataset.mr
        : el.dataset.en;
    });

    langBtn.textContent = marathi ? 'English' : 'मराठी';
  });

  // Footer year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});
