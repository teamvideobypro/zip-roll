document.addEventListener('DOMContentLoaded', () => {
  // Smooth Scroll Reveal (Arvellora-inspired)
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // Swatches
  document.querySelectorAll('.ecom-card').forEach((card) => {
    const dots = card.querySelectorAll('.swatch-dot');
    const finish = card.querySelector('.selected-finish');
    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        dots.forEach((d) => d.classList.remove('active'));
        dot.classList.add('active');
        if (finish) finish.textContent = dot.dataset.color;
      });
    });
  });

  // Video Modal (Unapproved Preview)
  const videoModal = document.getElementById('video-modal');
  const videoTitle = document.getElementById('modal-video-title');
  const videoDesc = document.getElementById('modal-video-desc');
  const vimeoIframe = document.getElementById('vimeo-preview-iframe');
  const localVideo = document.getElementById('local-demo-video');
  const modalPdfBox = document.getElementById('modal-pdf-box');
  const modalPdfLink = document.getElementById('modal-pdf-link');
  const LOCAL_AI_DEMO = '../assets/zip-roll-ai-demo.mp4';
  const YOUTUBE_INSTALL_EMBED = 'https://www.youtube.com/embed/OQCrRT1BZVk?autoplay=1';

  const openVideo = (title, desc, mode = 'mp4', pdfUrl = '', videoUrl = YOUTUBE_INSTALL_EMBED) => {
    videoTitle.textContent = title;
    videoDesc.textContent = desc;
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
  const closeVideo = () => {
    if (vimeoIframe) vimeoIframe.src = '';
    if (localVideo) { localVideo.pause(); localVideo.src = ''; }
    videoModal.setAttribute('hidden', '');
  };

  document.getElementById('hero-demo-btn')?.addEventListener('click', () => {
    openVideo('Francis ZIP-ROLL — 15s AI Demo', 'See how our custom-built retractable screens glide smoothly along powder-coated aluminum tracks to enclose your patio, garage, or porch in seconds.', 'mp4');
  });
  document.querySelectorAll('.video-trigger').forEach((btn) => {
    btn.addEventListener('click', () => openVideo(btn.dataset.videoTitle, btn.dataset.videoDesc, btn.dataset.videoType || 'youtube', btn.dataset.pdf || '../assets/zip-roll-installation-instructions.pdf', btn.dataset.videoUrl || YOUTUBE_INSTALL_EMBED));
  });
  document.getElementById('video-modal-close')?.addEventListener('click', closeVideo);
  document.getElementById('video-modal-backdrop')?.addEventListener('click', closeVideo);

  // Quick-Configure & Cart
  const configModal = document.getElementById('configure-modal');
  const configName = document.getElementById('config-product-name');
  const configPrice = document.getElementById('config-product-price');
  const configColor = document.getElementById('config-color');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartItems = document.getElementById('cart-items');
  const cartSummary = document.getElementById('cart-summary');
  const cartSubtotal = document.getElementById('cart-subtotal');
  const toast = document.getElementById('toast');
  let activePrice = 349;
  const cart = [];

  const showToast = (msg) => {
    toast.textContent = msg;
    toast.removeAttribute('hidden');
    setTimeout(() => toast.setAttribute('hidden', ''), 2600);
  };

  const renderCart = () => {
    const total = cart.reduce((s, i) => s + i.price, 0);
    cartSummary.textContent = `$${total.toFixed(2)} • ${cart.length} Cart`;
    cartSubtotal.textContent = `$${total.toFixed(2)}`;
    if (!cart.length) {
      cartItems.innerHTML = '<p style="font-size:14px;color:#5C5C58;">Your cart is empty.</p>';
      return;
    }
    cartItems.innerHTML = cart.map((item, idx) => `
      <div class="cart-item">
        <div><strong>${item.name}</strong><div style="font-size:11px;color:#5C5C58;">${item.color}</div></div>
        <div><strong>$${item.price}</strong> <button class="remove-item" data-idx="${idx}">&times;</button></div>
      </div>
    `).join('');
    cartItems.querySelectorAll('.remove-item').forEach((b) => {
      b.addEventListener('click', () => { cart.splice(Number(b.dataset.idx), 1); renderCart(); });
    });
  };

  document.querySelectorAll('.open-config-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.ecom-card');
      configName.textContent = card.dataset.product;
      activePrice = Number(card.dataset.price);
      configPrice.textContent = activePrice === 0 ? 'Call for price (937.738.4040)' : `From $${activePrice}`;
      const activeDot = card.querySelector('.swatch-dot.active');
      if (configName.textContent.includes('PVC Vinyl Frame')) {
        configColor.innerHTML = '<option value="White" selected>White Only</option>';
      } else {
        configColor.innerHTML = '<option value="White">White</option><option value="Sand">Sand</option><option value="Clay">Clay</option><option value="Bronze">Bronze</option>';
        if (activeDot) configColor.value = activeDot.dataset.color;
      }
      configModal.removeAttribute('hidden');
    });
  });

  document.getElementById('config-modal-close')?.addEventListener('click', () => configModal.setAttribute('hidden', ''));
  document.getElementById('config-modal-backdrop')?.addEventListener('click', () => configModal.setAttribute('hidden', ''));

  document.getElementById('config-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const w = document.getElementById('config-width').value;
    const h = document.getElementById('config-height').value;
    cart.push({
      name: `${configName.textContent} (${w}" × ${h}")`,
      price: activePrice,
      color: `${configColor.value} • ${document.getElementById('config-mount').value}`
    });
    renderCart();
    configModal.setAttribute('hidden', '');
    cartDrawer.removeAttribute('hidden');
    showToast(`Added ${w}" × ${h}" screen to cart.`);
  });

  document.getElementById('cart-toggle')?.addEventListener('click', () => cartDrawer.removeAttribute('hidden'));
  document.getElementById('cart-close')?.addEventListener('click', () => cartDrawer.setAttribute('hidden', ''));
  document.getElementById('cart-backdrop')?.addEventListener('click', () => cartDrawer.setAttribute('hidden', ''));
  document.getElementById('checkout-btn')?.addEventListener('click', () => {
    if (!cart.length) { showToast('Add a custom screen to your cart first.'); return; }
    cartItems.innerHTML = `<div style="padding:14px;background:#EAE8E3;border-radius:8px;font-size:13px;"><strong>Demo Checkout Ready</strong><p style="margin-top:6px;color:#5C5C58;">Your custom order (${cart.length} item${cart.length > 1 ? 's' : ''}, ${cartSubtotal.textContent}) is ready. Call <strong>937.738.4040</strong> to finalize.</p></div>`;
    showToast('Demo checkout summary displayed.');
  });
  document.getElementById('mobile-menu-toggle')?.addEventListener('click', () => document.getElementById('mobile-drawer')?.removeAttribute('hidden'));
  document.getElementById('mobile-drawer-close')?.addEventListener('click', () => document.getElementById('mobile-drawer')?.setAttribute('hidden', ''));
  document.getElementById('mobile-drawer-backdrop')?.addEventListener('click', () => document.getElementById('mobile-drawer')?.setAttribute('hidden', ''));
  document.querySelectorAll('.mobile-nav-link').forEach((l) => l.addEventListener('click', () => document.getElementById('mobile-drawer')?.setAttribute('hidden', '')));
});
