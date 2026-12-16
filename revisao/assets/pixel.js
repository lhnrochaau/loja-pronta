// Pixel "Henrique Rocha - MEG Official". Só carrega com consentimento.
// Purchase só dispara se a pessoa clicou no botão de compra neste navegador (uma vez por clique).
(() => {
  const pixelId = '1111355598055209';
  const key = 'meg-loja-pronta-meta-consent';
  const page = document.currentScript.dataset;
  const offers = { loja: { value: 97, content_name: 'Loja Pronta' }, curso: { value: 497, content_name: 'Plano 90 dias + Comunidade' } };
  const get = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const set = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} };

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="https://buy.stripe.com/"]');
    if (!a) return;
    const offer = a.href.includes('7sYeVc3Oif4mgGc27K6Zy0C') ? 'loja' : 'curso';
    set('lp-checkout-' + offer, '1');
    if (window.fbq) window.fbq('trackSingle', pixelId, 'InitiateCheckout', { ...offers[offer], currency: 'AUD' });
  }, true);

  let started = false;
  function startPixel() {
    if (started) return;
    started = true;
    if (!window.fbq) {
      const q = function () { q.callMethod ? q.callMethod.apply(q, arguments) : q.queue.push(arguments); };
      window.fbq = window._fbq = q; q.push = q; q.loaded = true; q.version = '2.0'; q.queue = [];
      const s = document.createElement('script'); s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js';
      document.head.appendChild(s);
    }
    window.fbq('init', pixelId);
    window.fbq('trackSingle', pixelId, 'PageView');
    if (page.view) window.fbq('trackSingle', pixelId, 'ViewContent', { content_name: page.view });
    const bought = page.purchase;
    if (bought && get('lp-checkout-' + bought)) {
      window.fbq('trackSingle', pixelId, 'Purchase', { ...offers[bought], currency: 'AUD' });
      set('lp-checkout-' + bought, null);
    }
  }

  const banner = document.getElementById('meg-pixel-choice');
  const preference = get(key);
  if (preference === 'accepted') startPixel();
  else if (preference !== 'declined' && banner) banner.hidden = false;
  banner?.querySelectorAll('[data-pixel-choice]').forEach((b) => b.addEventListener('click', () => {
    set(key, b.dataset.pixelChoice);
    banner.hidden = true;
    if (b.dataset.pixelChoice === 'accepted') startPixel();
  }));
})();
