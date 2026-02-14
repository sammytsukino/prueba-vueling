(function() {
  if (window.vuelingNewsletterLoaded) return;
  window.vuelingNewsletterLoaded = true;

  const popup = document.querySelector('.vueling-newsletter-popup');
  const overlay = document.querySelector('.vueling-popup-overlay');
  const closeButton = document.querySelector('.vueling-popup-close');
  const form = document.querySelector('.vueling-popup-form');

  function closePopup() {
    popup.classList.remove('show');
    overlay.classList.remove('show');
  }

  closeButton.addEventListener('click', closePopup);
  overlay.addEventListener('click', closePopup);

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    window.open('https://www.vueling.com/es/servicios-vueling/mas-servicios-vueling/newsletter-vuela', '_blank');
    closePopup();
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && popup.classList.contains('show')) {
      closePopup();
    }
  });

  setTimeout(() => {
    popup.classList.add('show');
    overlay.classList.add('show');
  }, 3000);
})();
