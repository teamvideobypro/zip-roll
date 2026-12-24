document.addEventListener('DOMContentLoaded', () => {
  // 1. Dropdown Menu
  const dropdownItem = document.querySelector('.has-dropdown');
  const dropdownTrigger = document.querySelector('.dropdown-trigger');

  if (dropdownTrigger && dropdownItem) {
    dropdownTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = dropdownItem.classList.toggle('open');
      dropdownTrigger.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (e) => {
      if (!dropdownItem.contains(e.target)) {
        dropdownItem.classList.remove('open');
        dropdownTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 2. Mobile Drawer
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileDrawerClose = document.getElementById('mobile-drawer-close');
  const mobileDrawerBackdrop = document.getElementById('mobile-drawer-backdrop');

  const closeMobileDrawer = () => {
    mobileDrawer.setAttribute('hidden', '');
    mobileMenuToggle?.setAttribute('aria-expanded', 'false');
  };

  mobileMenuToggle?.addEventListener('click', () => {
    mobileDrawer.removeAttribute('hidden');
    mobileMenuToggle.setAttribute('aria-expanded', 'true');
  });

  mobileDrawerClose?.addEventListener('click', closeMobileDrawer);
  mobileDrawerBackdrop?.addEventListener('click', closeMobileDrawer);
  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', closeMobileDrawer);
  });

  // 3. Hardware Swatch Selection (Intro + Product Lineup)
  const introSwatchName = document.getElementById('intro-swatch-name');
  document.querySelectorAll('.swatch-group .swatch-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      document.querySelectorAll('.swatch-group .swatch-dot').forEach((d) => d.classList.remove('active'));
      dot.classList.add('active');
      if (introSwatchName) introSwatchName.textContent = dot.dataset.color;
    });
  });

  document.querySelectorAll('.lineup-swatches').forEach((group) => {
    const dots = group.querySelectorAll('.swatch-dot');
    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        dots.forEach((d) => d.classList.remove('active'));
        dot.classList.add('active');
      });
    });
  });

  // 4. Video Preview Modal (Hero Demo + Spotlight + Quick Hitters)
  const videoModal = document.getElementById('video-modal');
  const videoModalTitle = document.getElementById('modal-video-title');
  const videoModalDuration = document.getElementById('modal-video-duration');
  const videoModalDesc = document.getElementById('modal-video-desc');
  const videoModalClose = document.getElementById('video-modal-close');
  const videoModalBackdrop = document.getElementById('video-modal-backdrop');

  const openVideoModal = (title, duration, desc) => {
    videoModalTitle.textContent = title;
    videoModalDuration.textContent = duration;
    videoModalDesc.textContent = desc;
    videoModal.removeAttribute('hidden');
  };

  const closeVideoModal = () => {
    videoModal.setAttribute('hidden', '');
  };

  document.getElementById('hero-demo-btn')?.addEventListener('click', () => {
    openVideoModal(
      'Francis Zip Roll — 15s AI Demo',
      '0:15',
      'See how our custom-built retractable screens glide smoothly along powder-coated aluminum tracks to enclose your patio, garage, or porch in seconds.'
    );
  });

  document.querySelectorAll('.video-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      openVideoModal(
        btn.dataset.videoTitle,
        btn.dataset.videoDuration,
        btn.dataset.videoDesc
      );
    });
  });

  videoModalClose?.addEventListener('click', closeVideoModal);
  videoModalBackdrop?.addEventListener('click', closeVideoModal);

  // 5. Cart Drawer & Toast
  const cartDrawer = document.getElementById('cart-drawer');
  const cartToggle = document.getElementById('cart-toggle');
  const cartClose = document.getElementById('cart-close');
  const cartBackdrop = document.getElementById('cart-backdrop');
  const cartItemsEl = document.getElementById('cart-items');
  const cartCountEl = document.getElementById('cart-count');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const toastEl = document.getElementById('toast');

  const cart = [];

  const showToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.removeAttribute('hidden');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => {
      toastEl.setAttribute('hidden', '');
    }, 2800);
  };

  const renderCart = () => {
    cartCountEl.textContent = String(cart.length);
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartSubtotalEl.textContent = `$${total}`;

    if (cart.length === 0) {
      cartItemsEl.innerHTML = '<p class="cart-empty">Your cart is empty. Configure a custom screen to get started.</p>';
      return;
    }

    cartItemsEl.innerHTML = cart
      .map(
        (item, idx) => `
        <div class="cart-item">
          <div>
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-meta">Finish: ${item.color} &bull; Custom Cut</div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <strong>$${item.price}</strong>
            <button class="icon-btn remove-cart-item" data-index="${idx}" aria-label="Remove item">&times;</button>
          </div>
        </div>
      `
      )
      .join('');

    cartItemsEl.querySelectorAll('.remove-cart-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        cart.splice(Number(btn.dataset.index), 1);
        renderCart();
      });
    });
  };

  cartToggle?.addEventListener('click', () => cartDrawer.removeAttribute('hidden'));
  cartClose?.addEventListener('click', () => cartDrawer.setAttribute('hidden', ''));
  cartBackdrop?.addEventListener('click', () => cartDrawer.setAttribute('hidden', ''));

  document.querySelectorAll('.add-to-cart-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.lineup-card');
      const name = card.dataset.product;
      const price = Number(card.dataset.price);
      const activeSwatch = card.querySelector('.swatch-dot.active');
      const color = activeSwatch ? activeSwatch.dataset.color : 'Clear / Standard';
      cart.push({ name, price, color });
      renderCart();
      cartDrawer.removeAttribute('hidden');
      showToast(`Added ${name} (${color}) to your order.`);
    });
  });

  document.getElementById('checkout-btn')?.addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Add a custom screen to your cart first.');
      return;
    }
    showToast('Proceeding to custom measurement checkout...');
  });

  document.querySelectorAll('.download-toast-trigger').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      showToast(`Downloading ${link.dataset.doc}...`);
    });
  });
});
