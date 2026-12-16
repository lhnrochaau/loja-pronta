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

const formUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSe3CjYiw9ACuq92XniD3iI4EFOnEWSSVi0ZxDFifO2QvC9yQQ/formResponse';
const formEntries = {
  'Nome': 'entry.22443056',
  'E-mail usado na Shopify': 'entry.37639825',
  'WhatsApp': 'entry.1435093378',
  'Endereço da loja Shopify': 'entry.1740289734',
  'País': 'entry.1560966861',
  'Nicho': 'entry.309577351',
  'Produto': 'entry.1659526795',
  'Nome da loja': 'entry.1035438882',
  'Preferências': 'entry.732283164',
  'Observações': 'entry.140186496',
};
// Um formulário só para todas as páginas: ?p=nome-da-pagina diz de onde veio o pedido.
const originEntry = 'entry.1848600208';
const origin = new URLSearchParams(window.location.search).get('p') || 'loja-pronta';

const briefing = document.querySelector('#briefing');
if (briefing) briefing.addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const status = document.querySelector('#briefing-status');
  const data = new URLSearchParams();
  new FormData(form).forEach((value, label) => data.append(formEntries[label], value));
  data.append(originEntry, origin.slice(0, 60));
  button.disabled = true;
  status.textContent = 'Enviando...';
  try {
    // O Google Forms não libera a leitura da resposta: só falha de rede cai no catch.
    await fetch(formUrl, { method: 'POST', mode: 'no-cors', body: data });
    status.textContent = 'Respostas enviadas. A equipe vai falar com você pelo WhatsApp.';
    button.textContent = 'Enviado';
  } catch (error) {
    button.disabled = false;
    status.textContent = 'Não foi possível enviar. Confira a internet e tente de novo.';
  }
});
