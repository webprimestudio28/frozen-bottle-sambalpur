/* ═══════════════════════════════════════════════════════════
   FROZEN BOTTLE SAMBALPUR — script.js
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ──────────────────────────────────────────
   DATA
────────────────────────────────────────── */
const PRODUCTS = [
  {
    id: 1, name: 'Mango Thick Shake', cat: 'shakes',
    desc: 'Real Alphonso mango blended into a thick, creamy shake. Loaded with mango chunks on top.',
    price: '₹249', badge: 'hot', img: 'public/products/product_1.png'
  },
  {
    id: 2, name: 'Red Velvet Jar Shake', cat: 'jars',
    desc: 'Layered red velvet cake, cream cheese frosting & strawberry shake — all in one jar.',
    price: '₹269', badge: 'hot', img: 'public/products/product_2.png'
  },
  {
    id: 3, name: 'Gulab Jamun Shake', cat: 'shakes',
    desc: 'A desi classic reimagined — creamy rabri shake poured over warm gulab jamuns.',
    price: '₹259', badge: 'hot', img: 'public/products/product_3.png'
  },
  {
    id: 4, name: 'Choco Hazelnut Brownie', cat: 'shakes',
    desc: 'Rich chocolate hazelnut blended with brownie crumbles and a silky Nutella drizzle.',
    price: '₹249', badge: null, img: 'public/products/product_4.png'
  },
  {
    id: 5, name: 'Death by Chocolate', cat: 'shakes',
    desc: 'Thick chocolate shake with choco chips, hot fudge and a crunchy chocolate straw.',
    price: '₹239', badge: null, img: 'public/products/product_5.png'
  },
  {
    id: 6, name: 'Cold Coffee Trio', cat: 'coffee',
    desc: 'Choose from Original, Hazelnut & Caramel or Mocha Frappe — each topped with a scoop of ice cream.',
    price: '₹229', badge: 'hot', img: 'public/products/product_6.png'
  },
  {
    id: 7, name: 'Iconic Range Jars', cat: 'jars',
    desc: 'Our signature Iconic Range — 5 flavours, one stunning lineup. Pick your favourite.',
    price: '₹249', badge: 'new', img: 'public/products/product_7.png'
  },
];

const REVIEWS = [
  { name: 'Priya Sharma',   init: 'PS', stars: 5, text: 'Best thick shakes in town! The Mango Shake is absolutely divine. My weekend ritual now! 🥭', date: '2 weeks ago' },
  { name: 'Rahul Patel',    init: 'RP', stars: 5, text: 'Loved the Red Velvet Jar — perfectly balanced layers. Worth every rupee!', date: '1 month ago' },
  { name: 'Sneha Das',      init: 'SD', stars: 5, text: 'The Gulab Jamun Shake is literally heaven. A desi dream come true! ❤️', date: '3 weeks ago' },
  { name: 'Amit Kumar',     init: 'AK', stars: 5, text: 'Amazing café, super friendly staff, and best desserts in Sambalpur. Period.', date: '1 week ago' },
  { name: 'Neha Mishra',    init: 'NM', stars: 5, text: 'Death by Chocolate shake is to die for! 😍 Thick, creamy, and ridiculously good.', date: '2 months ago' },
  { name: 'Vikash Singh',   init: 'VS', stars: 4, text: 'Took my family here for a birthday — kids loved the Iconic jars and so did we!', date: '1 month ago' },
  { name: 'Ritu Agarwal',   init: 'RA', stars: 5, text: 'Frozen Bottle has set a new standard for dessert cafés in Odisha. Love it! ✨', date: '2 weeks ago' },
  { name: 'Deepak Nayak',   init: 'DN', stars: 5, text: 'The Cold Coffee Trio is unbeatable. Hazelnut & Caramel is my forever go-to.', date: '3 weeks ago' },
  { name: 'Sonali Tripathy', init: 'ST', stars: 5, text: 'Visited the Ainthapali branch — gorgeous interiors and even better shakes!', date: '4 days ago' },
  { name: 'Ajay Mohanty',   init: 'AM', stars: 5, text: '#ServingMemories is the perfect tagline. Every visit is a new memory 🍫', date: '5 days ago' },
];

const GALLERY_ITEMS = [
  { src: 'public/gallery/front2.png',         label: 'Our Store — Frozen Bottle Sambalpur' },
  { src: 'public/gallery/all_bottle.png',     label: 'Our Full Counter Lineup' },
  { src: 'public/gallery/brown_bottle.png',   label: 'Premium Milkshakes' },
  { src: 'public/gallery/left_side.png',      label: 'Left Side View' },
  { src: 'public/gallery/right_side.png',     label: 'Right Side View' },
  { src: 'public/gallery/front_inside.png',   label: 'Inside the Café' },
  { src: 'public/gallery/ganesh_inside.png',  label: 'Café Corner' },
  { src: 'public/gallery/room1.jpeg',         label: 'Café Interiors' },
  { src: 'public/products/product_1.png',     label: 'Mango Thick Shake' },
  { src: 'public/products/product_2.png',     label: 'Red Velvet Jar' },
  { src: 'public/products/product_3.png',     label: 'Gulab Jamun Shake' },
  { src: 'public/products/product_6.png',     label: 'Cold Coffee Trio' },
];

/* ──────────────────────────────────────────
   HERO — 240-FRAME SCROLL ANIMATION
────────────────────────────────────────── */
// Video hero is fully self-contained using autoplay/loop/muted HTML5 attributes.

/* ──────────────────────────────────────────
   NAVBAR — scroll behaviour
────────────────────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ──────────────────────────────────────────
   MOBILE MENU
────────────────────────────────────────── */
const hamburger     = document.getElementById('hamburger');
const mobileOverlay = document.getElementById('mobileOverlay');
const overlayClose  = document.getElementById('overlayClose');

function openMenu() {
  mobileOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  mobileOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', openMenu);
overlayClose.addEventListener('click', closeMenu);
mobileOverlay.querySelectorAll('.overlay-link').forEach(l =>
  l.addEventListener('click', closeMenu)
);

/* ──────────────────────────────────────────
   RENDER — PRODUCTS
────────────────────────────────────────── */
const productsGrid = document.getElementById('productsGrid');
const catTabs      = document.getElementById('catTabs');
let   activeCat    = 'all';

function renderProducts(cat = 'all') {
  const list = cat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === cat);
  productsGrid.innerHTML = '';

  list.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.transitionDelay = `${i * 0.07}s`;

    const badge = p.badge === 'hot'
      ? '<span class="pc-badge badge-hot">🔥 Hot Pick</span>'
      : p.badge === 'new'
        ? '<span class="pc-badge badge-new">✨ New</span>'
        : '';

    card.innerHTML = `
      <div class="pc-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        ${badge}
      </div>
      <div class="pc-body">
        <div class="pc-name">${p.name}</div>
        <div class="pc-desc">${p.desc}</div>
        <div class="pc-foot">
          <span class="pc-price">${p.price}</span>
          <button class="pc-btn" onclick="window.open('https://www.zomato.com','_blank')">Order →</button>
        </div>
      </div>`;

    productsGrid.appendChild(card);
    // Staggered reveal
    requestAnimationFrame(() =>
      setTimeout(() => card.classList.add('visible'), 60 + i * 70)
    );
  });
}

renderProducts();

catTabs.addEventListener('click', e => {
  const btn = e.target.closest('.tab');
  if (!btn) return;
  catTabs.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  activeCat = btn.dataset.cat;
  renderProducts(activeCat);
});

/* ──────────────────────────────────────────
   RENDER — REVIEWS MARQUEE
────────────────────────────────────────── */
const marqueeTrack = document.getElementById('marqueeTrack');

function renderReviews() {
  // Duplicate for seamless loop
  const all = [...REVIEWS, ...REVIEWS];
  marqueeTrack.innerHTML = all.map(r => {
    const stars = '★'.repeat(r.stars) + '☆'.repeat(5 - r.stars);
    return `
      <div class="review-card">
        <div class="rc-stars">${stars}</div>
        <p class="rc-text">${r.text}</p>
        <div class="rc-author">
          <div class="rc-avatar">${r.init}</div>
          <div>
            <div class="rc-name">${r.name}</div>
            <div class="rc-date">${r.date}</div>
          </div>
        </div>
      </div>`;
  }).join('');
}

renderReviews();

/* ──────────────────────────────────────────
   RENDER — GALLERY MASONRY + LIGHTBOX
────────────────────────────────────────── */
const masonryEl = document.getElementById('masonry');
const lightbox  = document.getElementById('lightbox');
const lbImg     = document.getElementById('lbImg');
const lbCaption = document.getElementById('lbCaption');
const lbClose   = document.getElementById('lbClose');
const lbPrev    = document.getElementById('lbPrev');
const lbNext    = document.getElementById('lbNext');
let   lbIndex   = 0;

function openLightbox(idx) {
  lbIndex = idx;
  const item = GALLERY_ITEMS[idx];
  lbImg.src = item.src;
  lbImg.alt = item.label;
  lbCaption.textContent = item.label;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function lbGo(dir) {
  lbIndex = (lbIndex + dir + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
  openLightbox(lbIndex);
}

lbClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
lbPrev.addEventListener('click', () => lbGo(-1));
lbNext.addEventListener('click', () => lbGo(1));
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')      closeLightbox();
  if (e.key === 'ArrowLeft')   lbGo(-1);
  if (e.key === 'ArrowRight')  lbGo(1);
});

function renderGallery() {
  masonryEl.innerHTML = GALLERY_ITEMS.map((item, i) => `
    <div class="masonry-item" data-idx="${i}" style="transition-delay:${i * 0.07}s">
      <img src="${item.src}" alt="${item.label}" loading="lazy">
      <div class="masonry-hover">
        <div class="mh-zoom">🔍</div>
        <span class="mh-label">${item.label}</span>
      </div>
    </div>`).join('');

  masonryEl.querySelectorAll('.masonry-item').forEach(el => {
    el.addEventListener('click', () => openLightbox(+el.dataset.idx));
  });
}

renderGallery();

/* ──────────────────────────────────────────
   INTERSECTION OBSERVER — Scroll reveals
────────────────────────────────────────── */
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .masonry-item').forEach(el => {
  io.observe(el);
});

/* ──────────────────────────────────────────
   COUNTER ANIMATION
────────────────────────────────────────── */
const counterIO = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el       = entry.target;
    const target   = parseFloat(el.dataset.target);
    const isFloat  = (target % 1) !== 0;
    const suffix   = el.dataset.suffix || '';
    const decimal  = parseInt(el.dataset.decimal || '0');
    const dur      = 1800;
    const start    = performance.now();

    function tick(now) {
      const t = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - t, 3); // ease-out cubic
      const val  = ease * target;
      el.textContent = isFloat
        ? val.toFixed(decimal)
        : Math.round(val).toLocaleString() + suffix;
      if (t < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
    counterIO.unobserve(el);
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num[data-target]').forEach(el => counterIO.observe(el));

/* ──────────────────────────────────────────
   LENIS SMOOTH SCROLL INITIALIZATION
────────────────────────────────────────── */
const lenis = new Lenis({
  duration: 1.1,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // ease-out expo
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 0.95,
  smoothTouch: false,
  touchMultiplier: 1.5,
  infinite: false,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

/* ──────────────────────────────────────────
   SMOOTH SCROLL for anchor links using Lenis
────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: -70 }); // offset to account for fixed navbar height
  });
});

/* ──────────────────────────────────────────
   3D TILT on product cards (desktop only)
────────────────────────────────────────── */
if (matchMedia('(hover:hover)').matches) {
  productsGrid.addEventListener('mousemove', e => {
    const card = e.target.closest('.product-card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    const rx = ((e.clientY - r.top)  / r.height - .5) * -8;
    const ry = ((e.clientX - r.left) / r.width  - .5) *  8;
    card.style.transform = `translateY(-8px) perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });

  productsGrid.addEventListener('mouseleave', e => {
    const card = e.target.closest('.product-card');
    if (card) card.style.transform = '';
  }, true);
}
