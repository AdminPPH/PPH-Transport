// Paste the published promotions web app URL between the quotes when ready.
const PROMOTIONS_URL = 'https://script.google.com/macros/s/AKfycbxDpdHS7BXwIcc2pAw3suDlsSvlDcgwRqqNLDQkPmUQdBHAxzS2cdujOE3Q_mxw5KNlIQ/exec';

async function loadPromotions() {
  if (!PROMOTIONS_URL) return;
  try {
    const response = await fetch(PROMOTIONS_URL);
    if (!response.ok) return;
    const items = await response.json();
    if (!Array.isArray(items) || !items.length) return;
    const grid = document.getElementById('promo-grid');
    items.forEach(item => {
      const card = document.createElement('article');
      card.className = 'promo-card';
      const title = document.createElement('h3');
      title.textContent = item.title;
      const detail = document.createElement('p');
      detail.textContent = item.detail;
      card.append(title, detail);
      if (item.period) {
        const period = document.createElement('small');
        period.textContent = item.period;
        card.append(period);
      }
      grid.append(card);
    });
    document.getElementById('promotions').hidden = false;
  } catch (_) {
    // Keep the booking page available if promotions cannot be loaded.
  }
}
loadPromotions();
