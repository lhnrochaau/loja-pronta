const paymentUrl = 'https://buy.stripe.com/7sYeVc3Oif4mgGc27K6Zy0C';
const checkoutLink = document.querySelector('#checkout-link');

if (checkoutLink && paymentUrl.startsWith('https://')) {
  checkoutLink.href = paymentUrl;
  checkoutLink.hidden = false;
  document.querySelector('#checkout-status').hidden = true;
}

const shopifyAffiliateUrl = 'https://shopify.pxf.io/6kjOAK';
const affiliateLink = document.querySelector('#shopify-affiliate-link');
if (affiliateLink && shopifyAffiliateUrl.startsWith('https://')) {
  affiliateLink.href = shopifyAffiliateUrl;
  affiliateLink.hidden = false;
  document.querySelector('#affiliate-disclosure').hidden = false;
}

const briefing = document.querySelector('#briefing');
if (briefing) briefing.addEventListener('submit', (event) => {
  event.preventDefault();
  const answers = Array.from(new FormData(event.currentTarget), ([label, value]) => `${label}: ${value || 'Em aberto'}`);
  const url = 'https://wa.me/551151985674?text=' + encodeURIComponent(['Formulário de montagem da Loja Pronta', '', ...answers].join('\n'));
  const status = document.querySelector('#briefing-status');
  status.textContent = 'O WhatsApp vai abrir com as suas respostas. Toque em enviar lá para a equipe receber. ';
  const link = document.createElement('a');
  link.href = url;
  link.textContent = 'Abrir o WhatsApp';
  status.appendChild(link);
  window.location.href = url;
});
