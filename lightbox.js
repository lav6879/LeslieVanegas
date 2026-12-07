// Click (or press Enter on) any image in a project page to view it full size.
(function () {
  const imgs = document.querySelectorAll('main img');
  if (!imgs.length) return;

  const box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Expanded image');
  box.hidden = true;
  box.innerHTML = '<button class="lb-close" aria-label="Close expanded image">✕</button><img alt=""><p class="lb-cap"></p>';
  document.body.appendChild(box);
  const big = box.querySelector('img'), cap = box.querySelector('.lb-cap'), close = box.querySelector('.lb-close');
  let last = null;

  function open(img) {
    last = img;
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    const fc = img.closest('figure') && img.closest('figure').querySelector('figcaption');
    cap.textContent = fc ? fc.textContent : '';
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    close.focus();
  }
  function shut() {
    box.hidden = true;
    document.body.style.overflow = '';
    if (last) last.focus();
  }

  imgs.forEach(img => {
    img.classList.add('zoomable');
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'Expand image: ' + img.alt);
    img.addEventListener('click', e => { e.preventDefault(); open(img); });
    img.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img); }
    });
  });
  box.addEventListener('click', e => { if (e.target !== big) shut(); });
  document.addEventListener('keydown', e => { if (!box.hidden && e.key === 'Escape') shut(); });
})();
