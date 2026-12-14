// Photo-to-product transition and slide-in shopping bag.
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const ease = 'cubic-bezier(.7,0,.2,1)';

const style = document.createElement('style');
style.textContent = `
.flying #wipe{display:none}
#dg[open]{animation:bag-in .6s cubic-bezier(.22,1,.36,1)}
@keyframes bag-in{from{transform:translateX(100%)}}
#dg::backdrop{backdrop-filter:none;animation:fade .6s}
@keyframes fade{from{opacity:0}}
#res .row{display:grid;grid-template-columns:72px 1fr auto;align-items:center;gap:16px}
#res .row img{width:72px;height:96px;object-fit:cover}
#res .row button{font-size:.75rem;text-decoration:underline;min-height:44px}
@media(prefers-reduced-motion:reduce){#dg[open],#dg::backdrop{animation:none}}
`;
document.head.append(style);

// 1. The clicked photo grows into the product page.
addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#p-"]');
  const photo = link?.querySelector('img');
  const page = document.getElementById('page');
  if (!photo?.naturalWidth || !page || calm.matches) return;

  const from = photo.parentElement.matches('.ph')
    ? link.getBoundingClientRect()
    : photo.getBoundingClientRect();
  const box = (r) => ({ left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });

  const veil = document.createElement('div');
  veil.style.cssText = 'position:fixed;inset:0;z-index:36;background:#F4F0E8;pointer-events:none';
  const clone = document.createElement('img');
  clone.src = photo.currentSrc || photo.src;
  clone.alt = '';
  clone.style.cssText = 'position:fixed;z-index:37;object-fit:cover;pointer-events:none';
  Object.assign(clone.style, box(from));
  document.body.append(veil, clone);
  document.documentElement.classList.add('flying');
  veil.animate({ opacity: [0, 1] }, { duration: 450, fill: 'forwards' });

  let target;
  const done = () => {
    observer.disconnect();
    clearTimeout(timer);
    veil.remove();
    clone.remove();
    if (target) target.style.visibility = '';
    document.documentElement.classList.remove('flying');
  };
  const observer = new MutationObserver(() => {
    const frame = page.querySelector('.gal div');
    if (!frame) return;
    observer.disconnect();
    target = frame.firstElementChild;
    target.style.visibility = 'hidden';
    veil.animate({ opacity: [1, 0] }, { duration: 700, delay: 200, fill: 'forwards' });
    clone
      .animate([box(from), box(frame.getBoundingClientRect())], { duration: 800, easing: ease, fill: 'forwards' })
      .finished.then(done, done);
  });
  observer.observe(page, { childList: true });
  const timer = setTimeout(done, 2500);
}, true);

// 2. Thumbnails in the bag, and the bag opens after "Add to bag".
const PHOTOS = {
  'The Plaid Jacket': '1598915850252-fb07ad1e6768',
  'The Evening Jacket': '1598808503746-f34c53b9323e',
  'The Pinstripe Jacket': '1480429370139-e0132c086e2a',
  'The Blue Jacket': '1594938298603-c8148c4dae35',
};

new MutationObserver(() => {
  document.querySelectorAll('#res .row:not([data-thumb])').forEach((row) => {
    row.dataset.thumb = '';
    const name = row.querySelector('span').textContent.split(', size')[0];
    const img = new Image();
    img.src = `https://images.unsplash.com/photo-${PHOTOS[name]}?auto=format&fit=crop&q=70&w=200`;
    img.alt = '';
    row.prepend(img);
  });
}).observe(document.body, { childList: true, subtree: true });

addEventListener('click', (event) => {
  if (!event.target.closest('#add')) return;
  setTimeout(() => {
    if (document.getElementById('st')?.textContent.startsWith('Added')) {
      document.querySelector('[data-p="Shopping bag"]').click();
    }
  }, 350);
});

// 3. Pieces cards: a gallery frame closes in and a label rises, instead of a hard zoom.
// 4. Product photos: stacked on scroll.
const extra = document.createElement('style');
extra.textContent = `
.pieces .card a{position:relative;overflow:hidden;background:#E4DDD1}
.pieces .card a img{clip-path:inset(0);filter:sepia(.12) saturate(.7);transition:clip-path .8s ${ease},scale 1.2s ${ease},filter .8s}
.pieces .card a:hover img,.pieces .card:hover img{transform:none}
.pieces .card a::after{content:"View piece";position:absolute;left:10%;right:10%;bottom:10%;z-index:1;background:#F4F0E8;color:#22211F;text-align:center;padding:12px;font:500 .65rem Manrope,sans-serif;letter-spacing:.2em;text-transform:uppercase;opacity:0;translate:0 16px;transition:opacity .5s,translate .7s ${ease}}
.pieces .card a:hover img,.pieces .card a:focus-visible img{clip-path:inset(5%);scale:1.04;filter:none}
.pieces .card a:hover::after,.pieces .card a:focus-visible::after{opacity:1;translate:0}

/* Stacked photos: the first holds still while the next slides over it. */
.pd .gal{display:block;overflow:visible}
.pd .gal div{position:sticky;top:100px;height:calc(100vh - 130px);min-height:420px;aspect-ratio:auto;overflow:hidden;margin-bottom:30vh;background:#E4DDD1;box-shadow:0 -12px 24px -18px #22211F66}
.pd .gal div:last-child{margin-bottom:0}
@media(max-width:800px){.pd .gal div{top:76px;height:68svh;min-height:0;margin:0 0 18svh}.pd .gal div:last-child{margin-bottom:0}}
`;
document.head.append(extra);