(() => {
  const pricePerJar = 6;
  const quantityInput = document.getElementById('quantity');
  const totalOutput = document.getElementById('total');
  const minus = document.getElementById('minus');
  const plus = document.getElementById('plus');

  function updateTotal() {
    let quantity = Number.parseInt(quantityInput.value, 10);
    if (!Number.isFinite(quantity)) quantity = 1;
    quantity = Math.min(99, Math.max(1, quantity));
    quantityInput.value = quantity;
    totalOutput.textContent = new Intl.NumberFormat('en-GB', {
      style: 'currency', currency: 'GBP'
    }).format(quantity * pricePerJar);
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
  updateTotal();
})();
