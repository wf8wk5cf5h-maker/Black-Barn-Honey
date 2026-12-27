(() => {
  const unitPrice = 6;
  let quantity = 1;
  const quantityOutput = document.getElementById('quantity');
  const totalOutput = document.getElementById('total');
  const render = () => {
    quantityOutput.textContent = quantity;
    totalOutput.textContent = `£${(quantity * unitPrice).toFixed(2)}`;
  };
  document.getElementById('minus').addEventListener('click', () => {
    quantity = Math.max(1, quantity - 1); render();
  });
  document.getElementById('plus').addEventListener('click', () => {
    quantity = Math.min(99, quantity + 1); render();
  });
  render();
})();