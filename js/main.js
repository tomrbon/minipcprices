// Mini PC Price Tracker - Filter Functionality

document.addEventListener('DOMContentLoaded', function() {
  initFilters();
});

function initFilters() {
  const brandFilter = document.getElementById('brand-filter');
  const priceFilter = document.getElementById('price-filter');
  const ramFilter = document.getElementById('ram-filter');
  const cpuFilter = document.getElementById('cpu-filter');
  const clearButton = document.getElementById('clear-filters');
  
  if (!brandFilter || !priceFilter || !ramFilter || !cpuFilter) return;
  
  // Add event listeners
  brandFilter.addEventListener('change', applyFilters);
  priceFilter.addEventListener('change', applyFilters);
  ramFilter.addEventListener('change', applyFilters);
  cpuFilter.addEventListener('change', applyFilters);
  
  if (clearButton) {
    clearButton.addEventListener('click', clearFilters);
  }
}

function applyFilters() {
  const brandFilter = document.getElementById('brand-filter').value;
  const priceFilter = document.getElementById('price-filter').value;
  const ramFilter = document.getElementById('ram-filter').value;
  const cpuFilter = document.getElementById('cpu-filter').value;
  
  const cards = document.querySelectorAll('.product-card');
  
  cards.forEach(card => {
    const brand = card.dataset.brand;
    const price = parseFloat(card.dataset.price);
    const ram = card.dataset.ram;
    const cpu = card.dataset.cpu;
    
    let show = true;
    
    // Brand filter
    if (brandFilter && brand !== brandFilter) {
      show = false;
    }
    
    // Price filter
    if (priceFilter && price > parseFloat(priceFilter)) {
      show = false;
    }
    
    // RAM filter
    if (ramFilter) {
      const ramNum = parseInt(ram);
      if (ramNum < parseInt(ramFilter)) {
        show = false;
      }
    }
    
    // CPU filter
    if (cpuFilter) {
      if (!cpu.toUpperCase().includes(cpuFilter.toUpperCase())) {
        show = false;
      }
    }
    
    // Show/hide card
    if (show) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

function clearFilters() {
  document.getElementById('brand-filter').value = '';
  document.getElementById('price-filter').value = '';
  document.getElementById('ram-filter').value = '';
  document.getElementById('cpu-filter').value = '';
  
  const cards = document.querySelectorAll('.product-card');
  cards.forEach(card => {
    card.style.display = 'block';
  });
}
