document.addEventListener('DOMContentLoaded', () => {
  // 1. Dropdown Menus (multiple)
  document.querySelectorAll('.has-dropdown').forEach((item) => {
    const trigger = item.querySelector('.dropdown-trigger');
    trigger?.addEventListener('click', (e) => {
      e.stopPropagation();
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.has-dropdown').forEach((d) => {
        d.classList.remove('open');
        d.querySelector('.dropdown-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.has-dropdown').forEach((d) => {
      d.classList.remove('open');
      d.querySelector('.dropdown-trigger')?.setAttribute('aria-expanded', 'false');
    });
  });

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

  // Category Filter Pills
  const filterPills = document.querySelectorAll('.filter-pill');
  const ecomCards = document.querySelectorAll('.ecom-card');
  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => {
        p.classList.remove('active');
        p.setAttribute('aria-selected', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-selected', 'true');
      const filter = pill.dataset.filter;
      ecomCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  document.querySelectorAll('.ecom-card').forEach((card) => {
    const dots = card.querySelectorAll('.swatch-dot');
    const finishLabel = card.querySelector('.selected-finish');
    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        dots.forEach((d) => d.classList.remove('active'));
        dot.classList.add('active');
        if (finishLabel) finishLabel.textContent = dot.dataset.color;
      });
    });
  });

  // 4. Video Preview Modal (Hero Demo + Spotlight + Quick Hitters)
  const videoModal = document.getElementById('video-modal');
  const videoModalTitle = document.getElementById('modal-video-title');
  const videoModalDesc = document.getElementById('modal-video-desc');
  const vimeoIframe = document.getElementById('vimeo-preview-iframe');
  const localVideo = document.getElementById('local-demo-video');
  const modalPdfBox = document.getElementById('modal-pdf-box');
  const modalPdfLink = document.getElementById('modal-pdf-link');
  const videoModalClose = document.getElementById('video-modal-close');
  const videoModalBackdrop = document.getElementById('video-modal-backdrop');
  const LOCAL_AI_DEMO = 'assets/zip-roll-ai-demo.mp4';
  const YOUTUBE_INSTALL_EMBED = 'https://www.youtube.com/embed/OQCrRT1BZVk?autoplay=1';

  const openVideoModal = (title, _duration, desc, mode = 'mp4', pdfUrl = '', videoUrl = YOUTUBE_INSTALL_EMBED) => {
    videoModalTitle.textContent = title;
    videoModalDesc.textContent = desc;
    if (mode === 'mp4' && localVideo) {
      if (vimeoIframe) { vimeoIframe.src = ''; vimeoIframe.style.display = 'none'; }
      localVideo.src = LOCAL_AI_DEMO;
      localVideo.style.display = 'block';
      localVideo.play().catch(() => {});
      if (modalPdfBox) modalPdfBox.style.display = 'none';
    } else if (mode === 'youtube' && vimeoIframe) {
      if (localVideo) { localVideo.pause(); localVideo.src = ''; localVideo.style.display = 'none'; }
      vimeoIframe.style.display = 'block';
      vimeoIframe.src = videoUrl;
      if (modalPdfBox && modalPdfLink && pdfUrl) {
        modalPdfLink.href = pdfUrl;
        modalPdfBox.style.display = 'block';
      }
    } else {
      if (localVideo) { localVideo.pause(); localVideo.src = ''; localVideo.style.display = 'none'; }
      if (vimeoIframe) { vimeoIframe.src = ''; vimeoIframe.style.display = 'none'; }
      if (modalPdfBox) modalPdfBox.style.display = 'none';
    }
    videoModal.removeAttribute('hidden');
  };

  const closeVideoModal = () => {
    if (vimeoIframe) vimeoIframe.src = '';
    if (localVideo) { localVideo.pause(); localVideo.src = ''; }
    videoModal.setAttribute('hidden', '');
  };

  document.getElementById('hero-demo-btn')?.addEventListener('click', () => {
    openVideoModal(
      'Francis Zip Roll — 15s AI Demo',
      '0:15',
      'See how our custom-built retractable screens glide smoothly along powder-coated aluminum tracks to enclose your patio, garage, or porch in seconds.',
      'mp4'
    );
  });

  document.querySelectorAll('.video-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      openVideoModal(
        btn.dataset.videoTitle,
        btn.dataset.videoDuration,
        btn.dataset.videoDesc,
        btn.dataset.videoType || 'youtube',
        btn.dataset.pdf || 'assets/zip-roll-installation-instructions.pdf',
        btn.dataset.videoUrl || YOUTUBE_INSTALL_EMBED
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
  const cartSummaryEl = document.getElementById('cart-summary');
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
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    if (cartSummaryEl) cartSummaryEl.textContent = `$${total.toFixed(2)} • ${cart.length} Cart`;
    cartSubtotalEl.textContent = `$${total.toFixed(2)}`;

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

  // Quick-Configure Modal
  const configModal = document.getElementById('configure-modal');
  const configClose = document.getElementById('config-modal-close');
  const configBackdrop = document.getElementById('config-modal-backdrop');
  const configForm = document.getElementById('config-form');
  const configProductName = document.getElementById('config-product-name');
  const configProductPrice = document.getElementById('config-product-price');
  const configColorSelect = document.getElementById('config-color');
  let activeConfigPrice = 389;

  const closeConfigModal = () => configModal.setAttribute('hidden', '');
  configClose?.addEventListener('click', closeConfigModal);
  configBackdrop?.addEventListener('click', closeConfigModal);

  document.querySelectorAll('.open-config-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.ecom-card');
      const name = card.dataset.product;
      activeConfigPrice = Number(card.dataset.price);
      const activeSwatch = card.querySelector('.swatch-dot.active');
      const color = activeSwatch ? activeSwatch.dataset.color : 'Bronze';

      configProductName.textContent = name;
      configProductPrice.textContent = activeConfigPrice === 0 ? 'Call for price (937.738.4040)' : `From $${activeConfigPrice}`;
      if (name.includes('PVC Vinyl Frame')) {
        configColorSelect.innerHTML = '<option value="White" selected>White Only</option>';
      } else {
        configColorSelect.innerHTML = '<option value="White">White</option><option value="Sand">Sand</option><option value="Clay">Clay</option><option value="Bronze">Bronze</option>';
        configColorSelect.value = color;
      }
      configModal.removeAttribute('hidden');
    });
  });

  configForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = configProductName.textContent;
    const width = document.getElementById('config-width').value;
    const height = document.getElementById('config-height').value;
    const color = configColorSelect.value;
    const mount = document.getElementById('config-mount').value;

    cart.push({
      name: `${name} (${width}" × ${height}")`,
      price: activeConfigPrice,
      color: `${color} • ${mount}`
    });
    renderCart();
    closeConfigModal();
    cartDrawer.removeAttribute('hidden');
    showToast(`Added custom ${width}" × ${height}" ${name} to cart.`);
  });

  document.getElementById('checkout-btn')?.addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Add a custom screen to your cart first.');
      return;
    }
    cartItemsEl.innerHTML = `
      <div style="padding:16px;background:#F4F4F2;border-radius:10px;font-size:14px;">
        <strong>Demo Checkout Ready</strong>
        <p style="margin-top:6px;color:#5C5C58;">Your custom order (${cart.length} item${cart.length > 1 ? 's' : ''}, ${cartSubtotalEl.textContent}) is ready. Call <strong>937.738.4040</strong> to finalize measurements.</p>
      </div>
    `;
    showToast('Demo checkout summary displayed.');
  });

  document.querySelectorAll('.download-toast-trigger').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      showToast(`Downloading ${link.dataset.doc}...`);
    });
  });
});
