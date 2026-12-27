(() => {
  const pricePerJar = 6;
  // SumUp payment links supplied for Amy's account, ordered by jar quantity.
  // Replace these with Danny's links before the business goes live under his account.
  const checkoutLinks = {
    1: 'https://pay.sumup.com/r/s/QW853FX8',
    2: 'https://pay.sumup.com/r/s/QZ607JPH',
    3: 'https://pay.sumup.com/r/s/QP8EPR4U',
    4: 'https://pay.sumup.com/r/s/Q94VISP2',
    5: 'https://pay.sumup.com/r/s/QW03UVOJ'
  };

  const quantityInput = document.getElementById('quantity');
  const totalOutput = document.getElementById('total');
  const minus = document.getElementById('minus');
  const plus = document.getElementById('plus');
  const payButton = document.getElementById('pay-button');

  function updateTotal() {
    let quantity = Number.parseInt(quantityInput.value, 10);
    if (!Number.isFinite(quantity)) quantity = 1;
    quantity = Math.min(5, Math.max(1, quantity));
    quantityInput.value = quantity;
    totalOutput.textContent = new Intl.NumberFormat('en-GB', {
      style: 'currency', currency: 'GBP'
    }).format(quantity * pricePerJar);
    payButton.textContent = `Pay ${totalOutput.textContent} with SumUp`;
  }

  minus.addEventListener('click', () => {
    quantityInput.value = Number(quantityInput.value) - 1;
    updateTotal();
  });
  plus.addEventListener('click', () => {
    quantityInput.value = Number(quantityInput.value) + 1;
    updateTotal();
  });
  quantityInput.addEventListener('input', updateTotal);
  quantityInput.addEventListener('change', updateTotal);
  payButton.addEventListener('click', () => {
    updateTotal();
    const quantity = Number(quantityInput.value);
    const checkoutUrl = checkoutLinks[quantity];
    if (checkoutUrl) window.location.href = checkoutUrl;
  });
  updateTotal();
})();
