// Sera — demo storefront
const PRODUCTS = [
  {
    slug: 'serum', name: 'The Serum', size: '30 ml', price: 48, flag: 'Bestseller',
    img: 'img/hero.webp', meta: 'Niacinamide 5% + Zinc PCA',
    lede: 'A water-light serum for texture, redness and the occasional breakout.',
    long: 'Five percent niacinamide with zinc PCA and panthenol. It sinks in fast, layers under anything and does not pill. No fragrance, no essential oils, no alcohol.',
    notes: ['Niacinamide 5%', 'Zinc PCA 1%', 'Panthenol 2%'],
    use: 'Three drops on damp skin, morning and evening. Follow with Barrier Balm or Daily Veil.',
    ingredients: 'Aqua, Niacinamide, Glycerin, Panthenol, Zinc PCA, Sodium Hyaluronate, Allantoin, Bisabolol, Xanthan Gum, Phenoxyethanol, Ethylhexylglycerin.'
  },
  {
    slug: 'milk', name: 'Cleansing Milk', size: '150 ml', price: 32, flag: 'New',
    img: 'img/tube.webp', meta: 'Oat lipids + Panthenol',
    lede: 'A cream cleanser that removes sunscreen without stripping the barrier.',
    long: 'Oat lipids and panthenol in a milk texture that rinses clean. It takes off SPF and light makeup in one pass, and leaves skin soft rather than tight.',
    notes: ['Oat lipids', 'Panthenol', 'Glycerin'],
    use: 'Massage onto dry skin for thirty seconds, add water, rinse. Twice a day.',
    ingredients: 'Aqua, Glycerin, Caprylic/Capric Triglyceride, Avena Sativa Kernel Oil, Panthenol, Cetearyl Alcohol, Glyceryl Stearate, Allantoin, Xanthan Gum, Phenoxyethanol.'
  },
  {
    slug: 'balm', name: 'Barrier Balm', size: '50 ml', price: 38, flag: '',
    img: 'img/texture.webp', meta: 'Ceramide NP + Squalane',
    lede: 'The evening step: a rich balm for dry patches and a tired barrier.',
    long: 'Ceramide NP, squalane and shea in a balm that melts to an oil. Thick enough to feel like something, light enough to sleep in. Use it on cheeks, hands, anywhere that flakes.',
    notes: ['Ceramide NP', 'Squalane', 'Shea butter'],
    use: 'Last step at night. A pea-sized amount is enough for the whole face.',
    ingredients: 'Aqua, Squalane, Butyrospermum Parkii Butter, Glycerin, Ceramide NP, Cetearyl Alcohol, Panthenol, Tocopherol, Xanthan Gum, Phenoxyethanol.'
  },
  {
    slug: 'veil', name: 'Daily Veil SPF 50', size: '50 ml', price: 36, flag: '',
    img: 'img/pump.webp', meta: 'Mineral · no white cast',
    lede: 'A daily sunscreen that behaves like a moisturiser.',
    long: 'A mineral filter in a fluid base, tinted just enough to avoid the grey cast. It sits under makeup, does not sting the eyes and finishes matte.',
    notes: ['Zinc oxide 18%', 'Niacinamide', 'Vitamin E'],
    use: 'Two fingers, every morning, as the last step. Reapply if you are outside after 2 pm.',
    ingredients: 'Aqua, Zinc Oxide, Caprylic/Capric Triglyceride, Glycerin, Niacinamide, Silica, Tocopherol, Xanthan Gum, Phenoxyethanol, Iron Oxides.'
  }
];

const money = n => '$' + n;
const toast = (msg) => {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), 3200);
};

/* reveal */
const rv = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); }
}), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.rv').forEach(el => rv.observe(el));

/* header + progress */
const head = document.getElementById('head');
const bar = document.getElementById('progress');
addEventListener('scroll', () => {
  if (head) head.classList.toggle('scrolled', scrollY > 10);
  if (bar) {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
  }
}, { passive: true });

/* bag */
let bag = 0;
const bagCount = document.getElementById('bagCount');
function addToBag(slug, qty = 1) {
  bag += qty;
  if (bagCount) bagCount.textContent = bag;
  const p = PRODUCTS.find(x => x.slug === slug);
  toast((p ? p.name : 'Item') + ' added — demo store, no checkout');
}
document.getElementById('bagBtn')?.addEventListener('click', () => toast('Demo store — the bag is for show only'));

/* grid */
const grid = document.getElementById('grid');
if (grid) {
  grid.innerHTML = PRODUCTS.map((p, i) => `
    <article class="p-card rv d${i % 3}">
      <a class="p-media" href="product.html?p=${p.slug}">
        ${p.flag ? `<span class="flag">${p.flag}</span>` : ''}
        <img src="${p.img}" alt="${p.name}" loading="${i < 2 ? 'eager' : 'lazy'}">
      </a>
      <div>
        <a class="p-name" href="product.html?p=${p.slug}">${p.name}</a>
        <div class="p-meta">${p.meta} · ${p.size}</div>
      </div>
      <div class="p-row">
        <span class="price">${money(p.price)}</span>
        <button class="add" data-add="${p.slug}">Add</button>
      </div>
    </article>`).join('');
  grid.querySelectorAll('[data-add]').forEach(b => b.onclick = () => addToBag(b.dataset.add));
  grid.querySelectorAll('.rv').forEach(el => rv.observe(el));
}
document.querySelectorAll('[data-demo]').forEach(el => el.addEventListener('click', () => toast('Demo store — nothing is sent or charged')));

/* product page */
const detail = document.getElementById('detail');
if (detail) {
  const slug = new URLSearchParams(location.search).get('p') || 'serum';
  const p = PRODUCTS.find(x => x.slug === slug) || PRODUCTS[0];
  document.title = p.name + ' — SERA';
  detail.innerHTML = `
    <div class="d-media"><img src="${p.img}" alt="${p.name}"></div>
    <div class="d-info">
      <nav class="crumbs"><a href="index.html">Home</a> <span>/</span> <a href="index.html#shop">Shop</a> <span>/</span> ${p.name}</nav>
      <span class="label">${p.meta}</span>
      <h1>${p.name}</h1>
      <p class="d-lede">${p.lede}</p>
      <div class="d-price">${money(p.price)} <span>· ${p.size}</span></div>
      <div class="d-actions">
        <div class="qty">
          <button id="minus" aria-label="Decrease">−</button><span id="qty">1</span><button id="plus" aria-label="Increase">+</button>
        </div>
        <button class="pill" id="add" style="flex:1;justify-content:center">Add to bag</button>
      </div>
      <ul class="notes">${p.notes.map(n => `<li>${n}</li>`).join('')}</ul>
      <details open><summary>About</summary><p>${p.long}</p></details>
      <details><summary>How to use</summary><p>${p.use}</p></details>
      <details><summary>Full ingredients</summary><p>${p.ingredients}</p></details>
      <details><summary>Shipping &amp; returns</summary><p>Ships from Cairo in 1–2 days, free over $60. Unopened returns within 30 days.</p></details>
      <p class="d-note">Demo storefront — no payment is taken and nothing ships.</p>
    </div>`;
  let q = 1;
  const qtyEl = document.getElementById('qty');
  document.getElementById('plus').onclick = () => { q = Math.min(9, q + 1); qtyEl.textContent = q; };
  document.getElementById('minus').onclick = () => { q = Math.max(1, q - 1); qtyEl.textContent = q; };
  document.getElementById('add').onclick = () => addToBag(p.slug, q);
}

/* fallback: reveal anything already in view (IO can miss above-the-fold content) */
setTimeout(() => {
  document.querySelectorAll('.rv:not(.in)').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) el.classList.add('in');
  });
}, 120);
