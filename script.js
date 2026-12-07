/* Plightful Beauty — no server or database; booking requests are handed to the visitor's email app. */
(() => {
  'use strict';

  // Replace this demo inbox with the salon's real booking email before publishing.
  const SALON_EMAIL = 'hello@plightfulbeauty.co.za';
  const bookingForm = document.querySelector('#booking-form');
  const bookingDate = document.querySelector('#booking-date');
  const bookingStatus = document.querySelector('#booking-status');

  // Keep the date input's minimum in the visitor's local calendar day (not UTC).
  if (bookingDate) {
    const today = new Date();
    const localDate = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');
    bookingDate.min = localDate;
  }

  // A service-card arrow carries the selected treatment into the booking form.
  document.querySelectorAll('[data-book-service]').forEach((button) => {
    button.addEventListener('click', () => {
      const serviceSelect = bookingForm?.elements.namedItem('service');
      if (serviceSelect) {
        serviceSelect.value = button.dataset.bookService;
        document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
        window.setTimeout(() => serviceSelect.focus(), 350);
      }
    });
  });

  // Build a readable email draft; the salon confirms availability by replying.
  bookingForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;

    const details = new FormData(bookingForm);
    const name = String(details.get('name')).trim();
    const email = String(details.get('email')).trim();
    const service = String(details.get('service')).trim();
    const date = String(details.get('date')).trim();
    const time = String(details.get('time')).trim();
    const subject = `Appointment request — ${name}`;
    const body = [
      'Hello Plightful Beauty,',
      '',
      'I would love to request an appointment.',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Service: ${service}`,
      `Preferred date: ${date}`,
      `Preferred time: ${time}`,
      '',
      'Please let me know if this time is available. Thank you!'
    ].join('\n');
    const mailto = `mailto:${SALON_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    bookingStatus.textContent = 'Your email app should open with the request filled in. Send the email to submit it; your appointment is confirmed only after the salon replies.';
    bookingStatus.classList.remove('is-error');
    bookingStatus.classList.add('is-success');
    window.location.href = mailto;
  });

  const year = document.querySelector('#current-year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
