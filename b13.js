'use strict';
const form = document.querySelector('.offer');
const offerFeedback = document.querySelector('#offer-feedback');
form.addEventListener('submit', event => {
  event.preventDefault();
  offerFeedback.textContent = 'Vorschau: Eure Eingaben sind vollständig. Es wurde nichts versendet.';
});
form.addEventListener('input', () => { offerFeedback.textContent = ''; });
for (const button of document.querySelectorAll('[data-contact]')) {
  button.addEventListener('click', () => {
    document.querySelector('#contact-feedback').textContent = button.dataset.contact === 'phone'
      ? 'Vorschau: Es wird kein Anruf gestartet.'
      : 'Vorschau: WhatsApp wird nicht geöffnet.';
  });
}
