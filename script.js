gateForm?.addEventListener('submit', e => {
  e.preventDefault();

  if (!gateForm.reportValidity()) return;

  const d = Object.fromEntries(new FormData(gateForm).entries());

  sessionStorage.setItem('mhl_registered', 'yes');
  closeRegistration();

  document.getElementById('home')?.scrollIntoView({
    behavior: 'smooth'
  });

  sendToWhatsApp(d, 'Website registration');
});
