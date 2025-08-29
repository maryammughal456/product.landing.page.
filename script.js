// Hamburger menu toggle
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('nav').classList.toggle('active');
});

// Dark/Light mode toggle
document.getElementById('modeToggle').addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

// Pricing toggle
document.getElementById('pricingToggle').addEventListener('change', (e) => {
  const prices = document.querySelectorAll('.price');
  prices.forEach(price => {
    price.textContent = e.target.checked ? price.dataset.yearly : price.dataset.monthly;
  });
});
