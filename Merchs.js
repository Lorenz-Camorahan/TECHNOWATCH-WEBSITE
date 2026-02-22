// ================= Header Scroll =================
let lastScrollY = window.scrollY;
const header = document.querySelector('.header');
const scrollUpThreshold = 4;

window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;
  if (currentScrollY > lastScrollY) {
    header.classList.add('hide');
    header.classList.remove('show');
  } else if (lastScrollY - currentScrollY > scrollUpThreshold) {
    header.classList.add('show');
    header.classList.remove('hide');
  }
  lastScrollY = currentScrollY;
});






// Floating Cart
const cartBtn = document.querySelector('.floating-cart-btn');
const cartPanel = document.querySelector('.cart-panel');
const cartOverlay = document.querySelector('.cart-overlay');

cartBtn.addEventListener('click', () => {
  cartPanel.classList.add('open');
  cartOverlay.classList.add('show');
});

cartOverlay.addEventListener('click', () => {
  cartPanel.classList.remove('open');
  cartOverlay.classList.remove('show');
});





// ================= SEARCH, FILTER & SORT =================
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const sortBy = document.getElementById('sortBy');
const productGrid = document.querySelector('.product-grid');
const productCards = Array.from(productGrid.children);

function filterAndSortProducts() {
  const searchTerm = searchInput.value.toLowerCase();
  const category = categoryFilter.value.toLowerCase();
  const sortOption = sortBy.value;

  let filtered = productCards.filter(card => {
    const title = card.querySelector('h3').innerText.toLowerCase();
    const cardCategory = card.dataset.category.toLowerCase();
    const matchesSearch = title.includes(searchTerm);
    const matchesCategory = category === 'all' || cardCategory === category;
    return matchesSearch && matchesCategory;
  });

  filtered.sort((a, b) => {
    const titleA = a.querySelector('h3').innerText.toLowerCase();
    const titleB = b.querySelector('h3').innerText.toLowerCase();
    const priceA = parseFloat(a.querySelector('.product-price').innerText.replace(/[^0-9.]/g, ''));
    const priceB = parseFloat(b.querySelector('.product-price').innerText.replace(/[^0-9.]/g, ''));

    switch (sortOption) {
      case 'az': return titleA.localeCompare(titleB);
      case 'za': return titleB.localeCompare(titleA);
      case 'low': return priceA - priceB;
      case 'high': return priceB - priceA;
      default: return 0;
    }
  });

  productGrid.innerHTML = '';
  filtered.forEach(card => productGrid.appendChild(card));
}

searchInput.addEventListener('input', filterAndSortProducts);
categoryFilter.addEventListener('change', filterAndSortProducts);
sortBy.addEventListener('change', filterAndSortProducts);






// ======== Cart Functionality ========
const cartItemsContainer = document.querySelector('.cart-items');
const cartTotalDisplay = document.querySelector('.cart-total');
const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');

const modalOverlay = document.querySelector('.cart-modal-overlay');
const modal = document.querySelector('.cart-modal');
const modalProductName = document.getElementById('modal-product-name');
const modalQuantity = document.getElementById('modal-quantity');
const modalCustomerName = document.getElementById('modal-customer-name');
const modalCancel = document.getElementById('modal-cancel');
const modalAdd = document.getElementById('modal-add');


// ---------------------------------------------------------------Open cart panel
cartPanel.classList.add('open');
cartOverlay.classList.add('show');

// ---------------------------------------------------------------Close cart panel
cartPanel.classList.remove('open');
cartOverlay.classList.remove('show');

// ------------------------------------------------------------ close when clicking outside
cartOverlay.addEventListener('click', () => {
    cartPanel.classList.remove('open');
    cartOverlay.classList.remove('show');
});


let cart = JSON.parse(localStorage.getItem('cart')) || [];
updateCart(); // populate the cart panel immediately




// --------------- Update Cart ---------------
function updateCart() {
  cartItemsContainer.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
   cartItem.innerHTML = `
  <p>
    ${item.name} x${item.quantity} 
    ${item.size ? `(${item.size})` : ''} 
    (${item.customerName}) - ₱${itemTotal.toFixed(2)}
  </p>
  <button class="remove-btn" data-index="${index}">&times;</button>
`;
    cartItemsContainer.appendChild(cartItem);
  });

  cartTotalDisplay.innerText = `Total: ₱${total.toFixed(2)}`;

  //--------------------------------------------------------------------------------- Save cart to localStorage
  localStorage.setItem('cart', JSON.stringify(cart));

  //---------------------------------------------------------------------------------- Remove items
  const removeBtns = cartItemsContainer.querySelectorAll('.remove-btn');
  removeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.index);
      cart.splice(index, 1);
      updateCart();
    });
  });
}





// --------------- Open Modal ---------------
const modalSizeLabel = document.getElementById('modal-size-label');
const modalSizeSelect = document.getElementById('modal-size');

addToCartBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const productCard = btn.closest('.product-card');
    const name = productCard.querySelector('h3').innerText;
    const priceText = productCard.querySelector('.product-price').innerText;
    const price = parseFloat(priceText.replace(/[^0-9.]/g, ''));

    currentProduct = { name, price };

    // -----------------------------------------------------------------------------Reset modal inputs
    modalProductName.innerText = name;
    modalQuantity.value = 1;
    modalCustomerName.value = '';
    modalCustomerName.classList.remove('input-error');
    modalSizeSelect.value = '';

    // --------------------------------------------------------------------------Show size dropdown only for polos
    if (productCard.dataset.category.toLowerCase() === 'polo') {
      modalSizeLabel.style.display = 'block';
    } else {
      modalSizeLabel.style.display = 'none';
    }

    modalOverlay.style.display = 'block';
    modal.style.display = 'block';

    const sizeChartImg = document.getElementById('size-chart-img'); // make sure this exists in HTML
if (productCard.dataset.category.toLowerCase() === 'polo') {
  modalSizeLabel.style.display = 'block';
  sizeChartImg.src = 'Images/Size Reference Chart.jpg'; // path to your size chart image
  sizeChartImg.style.display = 'block';
} else {
  modalSizeLabel.style.display = 'none';
  sizeChartImg.style.display = 'none';
}
  });
});

// ------------------------------------------------------------------------------- Size Reference Image
const sizeChartImg = document.getElementById('size-chart-img');
const lightboxOverlay = document.getElementById('lightbox-overlay');
const lightboxImg = document.getElementById('lightbox-img');

sizeChartImg.addEventListener('click', () => {
  lightboxImg.src = sizeChartImg.src; 
  lightboxOverlay.classList.add('active'); // show overlay
});

lightboxOverlay.addEventListener('click', () => {
  lightboxOverlay.classList.remove('active'); // hide overlay
});







// --------------- Close Modal ---------------
function closeModal() {
  modalOverlay.style.display = 'none';
  modal.style.display = 'none';
  currentProduct = null;
}

modalCancel.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

// --------------- Add Item to Cart from Modal ---------------
modalAdd.addEventListener('click', () => {
  const quantity = parseInt(modalQuantity.value);
  const customerName = modalCustomerName.value.trim();
  const size = modalSizeSelect.value;

  // --------------------------------------------------------------------------------Require name
  if (!customerName) {
    modalCustomerName.classList.add('input-error');
    modalCustomerName.focus();
    return;
  }

  // Require size if polo
  if (modalSizeLabel.style.display === 'block' && !size) {
    modalSizeSelect.classList.add('input-error');
    modalSizeSelect.focus();
    return;
  } else {
    modalSizeSelect.classList.remove('input-error');
  }

  if (!currentProduct || quantity < 1) return;

  cart.push({ ...currentProduct, quantity, customerName, size });
  updateCart();
  closeModal();

  

  // Open cart panel automatically
  cartPanel.classList.add('open');
  cartOverlay.classList.add('show');

  
});


















// ================= Footer Animation =================
const footer = document.querySelector(".footer");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) footer.classList.add("animate");
  });
}, { threshold: 0.3 });

observer.observe(footer);