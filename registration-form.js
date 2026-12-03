const registrationForm = document.querySelector('#contactForm');
const formStatus = document.querySelector('#formStatus');
const submitButton = document.querySelector('#submitButton');

registrationForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  formStatus.textContent = '';
  formStatus.className = 'form-status';

  if (!registrationForm.reportValidity()) {
    return;
  }

  const formData = new FormData(registrationForm);
  const message = {
    fullName: formData.get('fullName').trim(),
    phone: formData.get('phone').trim(),
    email: formData.get('email').trim(),
    service: formData.get('service'),
    message: formData.get('message').trim()
  };

  submitButton.disabled = true;
  submitButton.textContent = 'Sending...';

  try {
    const response = await fetch('/send-mail', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message)
    });
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Unable to send your message.');
    }

    formStatus.textContent = result.message;
    formStatus.classList.add('success');
    registrationForm.reset();
  } catch (error) {
    formStatus.textContent = error.message || 'Unable to send your message. Please try again.';
    formStatus.classList.add('error');
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Send message <span>↗</span>';
  }
});
