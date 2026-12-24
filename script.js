document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const opened = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(opened));
      menuButton.textContent = opened ? '✕' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.textContent = '☰';
    }));
  }
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  const form = document.getElementById('registerForm');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').replace(/\D/g, '');
    const city = String(data.get('city') || '').trim();
    const interest = String(data.get('interest') || '').trim();
    if (!/^[6-9]\d{9}$/.test(phone)) {
      const status = document.getElementById('formStatus');
      if (status) status.textContent = 'Please enter a valid 10-digit mobile number.';
      return;
    }
    const message = `Hello Maharashtra Land Hub, I would like to register.\nName: ${name}\nMobile: ${phone}\nCity: ${city}\nInterested In: ${interest}`;
    const url = `https://wa.me/919082605462?text=${encodeURIComponent(message)}`;
    const status = document.getElementById('formStatus');
    if (status) status.textContent = 'Opening WhatsApp to send your registration details…';
    window.open(url, '_blank', 'noopener,noreferrer');
  });
});
