const orderForm = document.forms.order;
const submitButton = document.querySelector('[form="order-form"][type="submit"]');
const orderStatus = document.querySelector('#order-status');
const confirmationLink = document.querySelector('#confirmation-link');

orderForm.addEventListener('input', (event) => {
  event.target.removeAttribute('aria-invalid');
  orderStatus.hidden = true;
  confirmationLink.hidden = true;
});

orderForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(orderForm));
  const digits = data.phone.replace(/\D/g, '');
  const validPhone = /^[+\d\s().-]+$/.test(data.phone) && /^(?:[78])?\d{10}$/.test(digits);
  const fields = [
    { name: 'customer', valid: data.customer.trim().length >= 2, message: 'Укажи имя, минимум два символа.' },
    { name: 'phone', valid: validPhone, message: 'Укажи телефон из 10 цифр или номер с +7 или 8.' },
    { name: 'address', valid: data.address.trim().length >= 5 && /\d/.test(data.address), message: 'Укажи улицу и номер дома.' }
  ];
  const error = fields.find((field) => !field.valid);

  orderStatus.hidden = true;
  confirmationLink.hidden = true;
  for (const field of fields) {
    orderForm.elements.namedItem(field.name).removeAttribute('aria-invalid');
  }

  if (error) {
    const input = orderForm.elements.namedItem(error.name);
    input.setAttribute('aria-invalid', 'true');
    await showMessage('error', 'Проверь данные', error.message);
    input.focus();
    return;
  }

  console.log('Данные учебного заказа:', data);
  orderForm.reset();
  await showMessage('success', 'Заказ оформлен', 'Учебный заказ успешно проверен.');
  confirmationLink.hidden = false;
});

submitButton.disabled = false;

async function showMessage(icon, title, text) {
  orderStatus.textContent = text;
  orderStatus.hidden = false;

  if (window.Swal) {
    await window.Swal.fire({ icon, title, text, confirmButtonText: 'Понятно' });
  }
}
