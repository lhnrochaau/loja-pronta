const paymentUrl = '';
const checkoutLink = document.querySelector('#checkout-link');

if (checkoutLink && paymentUrl.startsWith('https://')) {
  checkoutLink.href = paymentUrl;
  checkoutLink.hidden = false;
  document.querySelector('#checkout-status').hidden = true;
}

const shopifyAffiliateUrl = '';
const affiliateLink = document.querySelector('#shopify-affiliate-link');
if (affiliateLink && shopifyAffiliateUrl.startsWith('https://')) {
  affiliateLink.href = shopifyAffiliateUrl;
  affiliateLink.hidden = false;
  document.querySelector('#affiliate-disclosure').hidden = false;
}

const couponButton = document.querySelector('#copy-coupon');
if (couponButton) couponButton.addEventListener('click', async () => {
  const code = document.querySelector('#coupon-code');
  try {
    await navigator.clipboard.writeText(code.textContent);
    couponButton.textContent = 'Copiado';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    couponButton.textContent = 'Código selecionado';
  }
});

const briefing = document.querySelector('#briefing');
if (briefing) briefing.addEventListener('submit', (event) => {
  event.preventDefault();
  const answers = Array.from(new FormData(event.currentTarget), ([label, value]) => `${label}: ${value || 'Em aberto'}`);
  const file = new Blob(['Formulário de montagem da Loja Pronta\n\n', answers.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'formulario-loja-pronta.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  document.querySelector('#briefing-status').textContent = 'Recebemos suas respostas. Uma cópia foi baixada para você.';
});
