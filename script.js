const products = [
  {
    id: 'co-ord-set-1',
    name: 'Aroya Noir Co-ord Set',
    category: 'Co-ord Sets',
    image: 'images/co-ord-set-1.jpg',
    price: 4200,
    fabric: 'Silk blend',
    fitCare: 'Dry clean only. Store flat.',
    description: 'A bold maroon co-ord with an embroidered neckline and baddie silhouette.'
  },
  {
    id: 'co-ord-set-2',
    name: 'Mehfil Co-ord Set',
    category: 'Co-ord Sets',
    image: 'images/co-ord-set-2.jpg',
    price: 3950,
    fabric: 'Chanderi cotton',
    fitCare: 'Gentle hand wash. Steam press.',
    description: 'Lightweight co-ord with metallic thread details and flowy pants.'
  },
  {
    id: 'co-ord-set-3',
    name: 'Noor Co-ord Set',
    category: 'Co-ord Sets',
    image: 'images/co-ord-set-3.jpg',
    price: 4480,
    fabric: 'Viscose crepe',
    fitCare: 'Machine wash cold. Line dry.',
    description: 'A statement baddie set with contrast piping and draped sleeves.'
  },
  {
    id: 'co-ord-set-4',
    name: 'Gulzar Co-ord Set',
    category: 'Co-ord Sets',
    image: 'images/co-ord-set-4.jpg',
    price: 4100,
    fabric: 'Modal satin',
    fitCare: 'Dry clean recommended.',
    description: 'Satin finish co-ord with a cinched waist and flowy hem.'
  },
  {
    id: 'corset-back-kurti-1',
    name: 'Rani Noir Corset Back Kurti',
    category: 'Corset Back Kurti',
    image: 'images/corset-back-kurti-1.jpg',
    price: 3890,
    fabric: 'Cotton silk',
    fitCare: 'Dry clean only. Do not bleach.',
    description: 'Corset-laced back kurti with a bold neckline and fitted waist.'
  },
  {
    id: 'corset-back-kurti-2',
    name: 'Nazaakat Corset Back Kurti',
    category: 'Corset Back Kurti',
    image: 'images/corset-back-kurti-2.jpg',
    price: 4020,
    fabric: 'Bamboo silk',
    fitCare: 'Steam press on low heat.',
    description: 'Silky kurti with statement sleeves and corset-inspired tie-up.'
  },
  {
    id: 'corset-back-kurti-3',
    name: 'Gulabi Corset Back Kurti',
    category: 'Corset Back Kurti',
    image: 'images/corset-back-kurti-3.jpg',
    price: 3750,
    fabric: 'Organza blend',
    fitCare: 'Dry clean. Store in muslin.',
    description: 'Sheer organza layers with a structured corset back and side slit.'
  },
  {
    id: 'corset-back-kurti-4',
    name: 'Zaahir Corset Back Kurti',
    category: 'Corset Back Kurti',
    image: 'images/corset-back-kurti-4.jpg',
    price: 4100,
    fabric: 'Cotton linen',
    fitCare: 'Hand wash separately.',
    description: 'Minimal kurti with corset lacing and tailored cuffs.'
  },
  {
    id: 'festive-wear-1',
    name: 'Shaam-e-Festive Set',
    category: 'Festive Wear',
    image: 'images/festive-wear-1.jpg',
    price: 5200,
    fabric: 'Banarasi silk',
    fitCare: 'Dry clean only.',
    description: 'Festive drape with zari detailing and a regal maroon base.'
  },
  {
    id: 'festive-wear-2',
    name: 'Mehndi Festive Set',
    category: 'Festive Wear',
    image: 'images/festive-wear-2.jpg',
    price: 4950,
    fabric: 'Tissue silk',
    fitCare: 'Store flat. Dry clean recommended.',
    description: 'A festive kurta set with layered dupatta and shimmer accents.'
  },
  {
    id: 'festive-wear-3',
    name: 'Chaand Festive Set',
    category: 'Festive Wear',
    image: 'images/festive-wear-3.jpg',
    price: 5400,
    fabric: 'Silk organza',
    fitCare: 'Dry clean. Avoid direct sunlight.',
    description: 'Ethnic ensemble with a bold neckline and ornate embroidery.'
  },
  {
    id: 'festive-wear-4',
    name: 'Noor Festive Set',
    category: 'Festive Wear',
    image: 'images/festive-wear-4.jpg',
    price: 5600,
    fabric: 'Brocade silk',
    fitCare: 'Dry clean only.',
    description: 'High-glam festive wear with statement sleeves and gold accents.'
  },
  {
    id: 'essentials-1',
    name: 'Sahara Essential Kurti',
    category: 'Essentials',
    image: 'images/essentials-1.jpg',
    price: 2800,
    fabric: 'Cotton mulmul',
    fitCare: 'Machine wash cold.',
    description: 'Everyday kurti with subtle embroidery and breathable fabric.'
  },
  {
    id: 'essentials-2',
    name: 'Raas Essential Kurti',
    category: 'Essentials',
    image: 'images/essentials-2.jpg',
    price: 2950,
    fabric: 'Cotton voile',
    fitCare: 'Gentle wash. Dry in shade.',
    description: 'Soft essential kurti with a relaxed fit and maroon accents.'
  },
  {
    id: 'essentials-3',
    name: 'Ada Essential Kurti',
    category: 'Essentials',
    image: 'images/essentials-3.jpg',
    price: 2750,
    fabric: 'Linen blend',
    fitCare: 'Wash with like colors.',
    description: 'Minimal kurti with statement collar and clean tailoring.'
  },
  {
    id: 'essentials-4',
    name: 'Ishq Essential Kurti',
    category: 'Essentials',
    image: 'images/essentials-4.jpg',
    price: 2890,
    fabric: 'Cotton silk',
    fitCare: 'Dry clean recommended.',
    description: 'Essential kurti with scalloped hem and elegant buttons.'
  },
  {
    id: 'latest-arrival-1',
    name: 'Tara Latest Arrival',
    category: 'Latest Arrivals',
    image: 'images/latest-arrival-1.jpg',
    price: 4300,
    fabric: 'Silk blend',
    fitCare: 'Dry clean only.',
    description: 'Newest drop with cape sleeves and a bold maroon base.'
  },
  {
    id: 'latest-arrival-2',
    name: 'Sunehri Latest Arrival',
    category: 'Latest Arrivals',
    image: 'images/latest-arrival-2.jpg',
    price: 4500,
    fabric: 'Tussar silk',
    fitCare: 'Dry clean. Store folded.',
    description: 'Golden highlights with a structured silhouette and slit.'
  },
  {
    id: 'latest-arrival-3',
    name: 'Naina Latest Arrival',
    category: 'Latest Arrivals',
    image: 'images/latest-arrival-3.jpg',
    price: 4380,
    fabric: 'Modal satin',
    fitCare: 'Steam press. Dry clean recommended.',
    description: 'Satin kurta with bold cuffs and contrast paneling.'
  },
  {
    id: 'latest-arrival-4',
    name: 'Zohra Latest Arrival',
    category: 'Latest Arrivals',
    image: 'images/latest-arrival-4.jpg',
    price: 4600,
    fabric: 'Chanderi silk',
    fitCare: 'Dry clean only.',
    description: 'Freshly launched kurta set with pearl detailing.'
  },
  {
    id: 'best-selling-1',
    name: 'Kohinoor Best Seller',
    category: 'Best Selling',
    image: 'images/best-selling-1.jpg',
    price: 5100,
    fabric: 'Silk jacquard',
    fitCare: 'Dry clean only.',
    description: 'Our most-loved set with bold motifs and dramatic drape.'
  },
  {
    id: 'best-selling-2',
    name: 'Laila Best Seller',
    category: 'Best Selling',
    image: 'images/best-selling-2.jpg',
    price: 4800,
    fabric: 'Raw silk',
    fitCare: 'Dry clean. Store in muslin.',
    description: 'Iconic silhouette with a deep maroon hue and ornate trim.'
  },
  {
    id: 'best-selling-3',
    name: 'Mira Best Seller',
    category: 'Best Selling',
    image: 'images/best-selling-3.jpg',
    price: 5050,
    fabric: 'Silk cotton',
    fitCare: 'Dry clean. Low heat iron.',
    description: 'Classic Aroya drape with a sculpted neckline.'
  },
  {
    id: 'best-selling-4',
    name: 'Ayla Best Seller',
    category: 'Best Selling',
    image: 'images/best-selling-4.jpg',
    price: 4950,
    fabric: 'Brocade silk',
    fitCare: 'Dry clean recommended.',
    description: 'Bold festive-inspired kurta set with zari shimmer.'
  }
];

const formatPrice = (value) => `₹${value.toLocaleString('en-IN')}`;

const getStoredList = (key) => {
  const stored = sessionStorage.getItem(key);
  return stored ? JSON.parse(stored) : [];
};

const setStoredList = (key, value) => {
  sessionStorage.setItem(key, JSON.stringify(value));
};

const getCart = () => getStoredList('aroya-cart');
const setCart = (cart) => setStoredList('aroya-cart', cart);
const getWishlist = () => getStoredList('aroya-wishlist');
const setWishlist = (list) => setStoredList('aroya-wishlist', list);

const renderProducts = (container, options = {}) => {
  const filter = options.filter || container.dataset.filter || 'all';
  const limit = Number(container.dataset.limit) || options.limit || 0;
  const list = filter === 'all'
    ? products
    : products.filter((product) => product.category.toLowerCase() === filter);
  const filtered = limit ? list.slice(0, limit) : list;

  container.innerHTML = filtered.map((product) => {
    return `
      <article class="product-card">
        <button class="wishlist-toggle" data-wishlist-toggle="${product.id}">
          ♥
        </button>
        <a href="product.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}" />
        </a>
        <h4>${product.name}</h4>
        <p>${product.category} · ${formatPrice(product.price)}</p>
        <div class="product-actions">
          <button class="btn" data-add-to-cart="${product.id}">Add to Cart</button>
          <a class="btn" href="product.html?id=${product.id}">View</a>
        </div>
      </article>
    `;
  }).join('');

  updateWishlistButtons();
  attachCartButtons();
};

const updateWishlistButtons = () => {
  const wishlist = getWishlist();
  document.querySelectorAll('[data-wishlist-toggle]').forEach((button) => {
    const id = button.dataset.wishlistToggle;
    button.classList.toggle('active', wishlist.includes(id));
  });
};

const attachCartButtons = () => {
  document.querySelectorAll('[data-add-to-cart]').forEach((button) => {
    button.addEventListener('click', () => {
      addToCart(button.dataset.addToCart, 1);
    });
  });
};

const addToCart = (id, quantity) => {
  const cart = getCart();
  const item = cart.find((entry) => entry.id === id);
  if (item) {
    item.quantity += quantity;
  } else {
    cart.push({ id, quantity });
  }
  setCart(cart);
  alert('Added to cart.');
};

const toggleWishlist = (id) => {
  const wishlist = getWishlist();
  const index = wishlist.indexOf(id);
  if (index >= 0) {
    wishlist.splice(index, 1);
  } else {
    wishlist.push(id);
  }
  setWishlist(wishlist);
  updateWishlistButtons();
};

const initWishlistListeners = () => {
  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-wishlist-toggle]');
    if (!target) return;
    toggleWishlist(target.dataset.wishlistToggle);
  });
};

const initNav = () => {
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const searchToggle = document.querySelector('.search-toggle');
  const searchBar = document.querySelector('.search-bar');

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      navLinks.classList.toggle('show');
    });
  }

  if (searchToggle && searchBar) {
    searchToggle.addEventListener('click', () => {
      searchBar.classList.toggle('active');
      const input = searchBar.querySelector('input');
      if (searchBar.classList.contains('active')) {
        input.focus();
      }
    });
  }
};

const initCarousel = () => {
  const slides = document.querySelectorAll('.carousel-slide');
  if (!slides.length) return;
  let current = 0;
  slides[current].classList.add('active');
  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 5000);
};

const initProductDetail = () => {
  const detail = document.querySelector('[data-product-detail]');
  if (!detail) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || products[0].id;
  const product = products.find((item) => item.id === id) || products[0];

  detail.querySelector('[data-product-image]').src = product.image;
  detail.querySelector('[data-product-image]').alt = product.name;
  detail.querySelector('[data-product-name]').textContent = product.name;
  detail.querySelector('[data-product-price]').textContent = formatPrice(product.price);
  detail.querySelector('[data-product-category]').textContent = product.category;
  detail.querySelector('[data-product-fabric]').textContent = product.fabric;
  detail.querySelector('[data-product-fit]').textContent = product.fitCare;
  detail.querySelector('[data-product-description]').textContent = product.description;

  const addButton = detail.querySelector('[data-detail-add]');
  const buyButton = detail.querySelector('[data-detail-buy]');
  const quantityInput = detail.querySelector('[data-detail-quantity]');
  const checkoutPanel = detail.querySelector('.checkout-panel');

  addButton.addEventListener('click', () => {
    const qty = Number(quantityInput.value) || 1;
    addToCart(product.id, qty);
  });

  buyButton.addEventListener('click', () => {
    checkoutPanel.classList.toggle('active');
  });
};

const initCartPage = () => {
  const tableBody = document.querySelector('[data-cart-body]');
  if (!tableBody) return;

  const renderCart = () => {
    const cart = getCart();
    if (!cart.length) {
      tableBody.innerHTML = '<tr><td colspan="6">Your cart is currently empty.</td></tr>';
      document.querySelector('[data-cart-total]').textContent = formatPrice(0);
      return;
    }

    let total = 0;
    tableBody.innerHTML = cart.map((item) => {
      const product = products.find((entry) => entry.id === item.id);
      if (!product) return '';
      const lineTotal = product.price * item.quantity;
      total += lineTotal;
      return `
        <tr>
          <td><img src="${product.image}" alt="${product.name}" width="80" /></td>
          <td>${product.name}</td>
          <td>${formatPrice(product.price)}</td>
          <td>
            <input type="number" min="1" value="${item.quantity}" data-cart-qty="${item.id}" />
          </td>
          <td>${formatPrice(lineTotal)}</td>
          <td>
            <button class="btn" data-cart-remove="${item.id}">Remove</button>
          </td>
        </tr>
      `;
    }).join('');

    document.querySelector('[data-cart-total]').textContent = formatPrice(total);
  };

  tableBody.addEventListener('input', (event) => {
    if (event.target.matches('[data-cart-qty]')) {
      const id = event.target.dataset.cartQty;
      const cart = getCart();
      const item = cart.find((entry) => entry.id === id);
      if (item) {
        item.quantity = Math.max(1, Number(event.target.value) || 1);
        setCart(cart);
        renderCart();
      }
    }
  });

  tableBody.addEventListener('click', (event) => {
    const target = event.target.closest('[data-cart-remove]');
    if (!target) return;
    const id = target.dataset.cartRemove;
    const cart = getCart().filter((item) => item.id !== id);
    setCart(cart);
    renderCart();
  });

  renderCart();
};

const initWishlistPage = () => {
  const grid = document.querySelector('[data-wishlist-grid]');
  if (!grid) return;

  const wishlist = getWishlist();
  if (!wishlist.length) {
    grid.innerHTML = '<p>Your wishlist is empty. Start saving your baddie edits.</p>';
    return;
  }

  grid.dataset.filter = 'all';
  const list = products.filter((product) => wishlist.includes(product.id));
  grid.innerHTML = list.map((product) => {
    return `
      <article class="product-card">
        <button class="wishlist-toggle active" data-wishlist-toggle="${product.id}">♥</button>
        <a href="product.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}" />
        </a>
        <h4>${product.name}</h4>
        <p>${product.category} · ${formatPrice(product.price)}</p>
        <div class="product-actions">
          <button class="btn" data-add-to-cart="${product.id}">Add to Cart</button>
          <a class="btn" href="product.html?id=${product.id}">View</a>
        </div>
      </article>
    `;
  }).join('');

  attachCartButtons();
  updateWishlistButtons();
};

const initSearchPage = () => {
  const searchInput = document.querySelector('[data-search-input]');
  const resultsGrid = document.querySelector('[data-search-results]');
  if (!searchInput || !resultsGrid) return;

  const renderResults = (query) => {
    const normalized = query.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const haystack = `${product.name} ${product.category}`.toLowerCase();
      return haystack.includes(normalized);
    });
    resultsGrid.innerHTML = filtered.length
      ? filtered.map((product) => {
          return `
            <article class="product-card">
              <button class="wishlist-toggle" data-wishlist-toggle="${product.id}">♥</button>
              <a href="product.html?id=${product.id}">
                <img src="${product.image}" alt="${product.name}" />
              </a>
              <h4>${product.name}</h4>
              <p>${product.category} · ${formatPrice(product.price)}</p>
              <div class="product-actions">
                <button class="btn" data-add-to-cart="${product.id}">Add to Cart</button>
                <a class="btn" href="product.html?id=${product.id}">View</a>
              </div>
            </article>
          `;
        }).join('')
      : '<p>No results found. Try a different name or category.</p>';

    updateWishlistButtons();
    attachCartButtons();
  };

  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get('q') || '';
  searchInput.value = initialQuery;
  renderResults(initialQuery);

  searchInput.addEventListener('input', (event) => {
    renderResults(event.target.value);
  });
};

const initCategoryFilter = () => {
  const filterButtons = document.querySelectorAll('[data-category-filter]');
  const grid = document.querySelector('[data-category-grid]');
  if (!filterButtons.length || !grid) return;

  const setActive = (category) => {
    filterButtons.forEach((button) => {
      button.classList.toggle('active', button.dataset.categoryFilter === category);
    });
    grid.dataset.filter = category.toLowerCase();
    renderProducts(grid);
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => setActive(button.dataset.categoryFilter));
  });

  setActive(filterButtons[0].dataset.categoryFilter);
};

const initSearchForm = () => {
  document.querySelectorAll('[data-search-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const input = form.querySelector('input');
      const query = input.value.trim();
      window.location.href = `search.html?q=${encodeURIComponent(query)}`;
    });
  });
};

const initProductGrids = () => {
  document.querySelectorAll('[data-product-grid]').forEach((grid) => renderProducts(grid));
};

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initCarousel();
  initWishlistListeners();
  initProductGrids();
  initProductDetail();
  initCartPage();
  initWishlistPage();
  initSearchPage();
  initCategoryFilter();
  initSearchForm();
});
