// app.js - PWA install + menu + small interactions

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    const shown = mobileNav.getAttribute('aria-hidden') === 'false';
    mobileNav.setAttribute('aria-hidden', shown ? 'true' : 'false');
    mobileNav.style.display = shown ? 'none' : 'flex';
  });
}

// PWA install prompt
let deferredPrompt;
const installBtn = document.getElementById('installBtn');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  // Only show on mobile (small screens)
  if (window.matchMedia('(max-width:900px)').matches) {
    installBtn.style.display = 'inline-block';
    installBtn.setAttribute('aria-hidden', 'false');
  }
});

if (installBtn) {
  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      console.log('User accepted the install prompt');
    }
    deferredPrompt = null;
    installBtn.style.display = 'none';
  });
}

// Register service worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').then(() => {
    console.log('Service worker registered');
  }).catch((err) => {
    console.warn('Service worker failed:', err);
  });
}