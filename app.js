document.addEventListener('DOMContentLoaded', () => {
    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');

    function openLightbox(src) {
        lbImg.src = src;
        lightbox.style.display = 'flex';
    }

    function closeLightbox(e) {
        if (!e || e.target.classList.contains('lightbox') || e.target.classList.contains('close-btn')) {
            lightbox.style.display = 'none';
            lbImg.src = '';
        }
    }

    // click sur l'image
    document.querySelectorAll('.activite-card img').forEach(img => {
        img.addEventListener('click', e => {
            e.stopPropagation();
            openLightbox(img.src);
        });
    });

    // click sur l'overlay (récupère l'image du parent)
    document.querySelectorAll('.activite-card .overlay').forEach(overlay => {
        overlay.addEventListener('click', e => {
            e.stopPropagation();
            const card = overlay.closest('.activite-card');
            const img = card ? card.querySelector('img') : null;
            if (img) openLightbox(img.src);
        });
    });

    // ferme lightbox au clic sur le fond ou la croix
    lightbox.addEventListener('click', closeLightbox);
    document.querySelectorAll('.close-btn').forEach(b => b.addEventListener('click', closeLightbox));
});
function scrollToAbonnements() {
    const section = document.querySelector('.Abonnements');
    if (section) {
        const offset = 200; // marge souhaitée
        const top = section.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({
            top: top,
            behavior: 'smooth'
        });
    }
}
function scrollToSection(selector, offset = 0) {
    const section = document.querySelector(selector);
    if (section) {
        const top = section.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({
            top: top,
            behavior: 'smooth'
        });
    }
}


document.addEventListener('DOMContentLoaded', () => {
    const slider = document.querySelector('.slider');
    if (!slider) return;
    const slides = slider.querySelector('.slides');
    const imgs = Array.from(slides.querySelectorAll('img'));
    const prev = slider.querySelector('.prev');
    const next = slider.querySelector('.next');
    const indicatorsContainer = slider.querySelector('.indicators');
    const count = imgs.length;
    let idx = 0;

    // build indicators
    indicatorsContainer.innerHTML = '';
    const indicators = [];
    for (let i = 0; i < count; i++) {
        const btn = document.createElement('button');
        btn.className = 'indicator';
        btn.setAttribute('aria-label', `Aller à l'image ${i+1}`);
        btn.dataset.index = i;
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            show(i);
            restartAutoplay();
        });
        indicatorsContainer.appendChild(btn);
        indicators.push(btn);
    }

    function updateIndicators() {
        indicators.forEach((b, i) => b.classList.toggle('active', i === idx));
    }

    function slideWidth() {
        return slider.clientWidth;
    }

    function setTranslate(x, animate = true) {
        if (animate) slides.style.transition = 'transform .45s ease';
        else slides.style.transition = 'none';
        slides.style.transform = `translateX(${x}px)`;
    }

    function show(i) {
        idx = ((i % count) + count) % count;
        const x = -idx * slideWidth();
        setTranslate(x, true);
        updateIndicators();
    }

    // prev / next
    prev.addEventListener('click', (e) => {
        e.preventDefault(); e.stopPropagation();
        show(idx - 1);
        restartAutoplay();
    });
    next.addEventListener('click', (e) => {
        e.preventDefault(); e.stopPropagation();
        show(idx + 1);
        restartAutoplay();
    });

    // Drag / swipe support (pointer events)
    let isDragging = false;
    let startX = 0;
    let currentTranslate = 0;
    let animationFrame = null;

    function pointerDown(e) {
        isDragging = true;
        startX = e.clientX;
        currentTranslate = -idx * slideWidth();
        setTranslate(currentTranslate, false);
        slider.classList.add('grabbing');
        // prevent image drag
        e.target.setPointerCapture && e.target.setPointerCapture(e.pointerId);
    }
    function pointerMove(e) {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        const translate = currentTranslate + dx;
        setTranslate(translate, false);
    }
    function pointerUp(e) {
        if (!isDragging) return;
        isDragging = false;
        slider.classList.remove('grabbing');
        const dx = e.clientX - startX;
        const threshold = slideWidth() * 0.18; // swipe threshold
        if (dx < -threshold) {
            show(idx + 1);
        } else if (dx > threshold) {
            show(idx - 1);
        } else {
            show(idx);
        }
        restartAutoplay();
    }

    // attach pointer events on the slider
    slider.addEventListener('pointerdown', pointerDown);
    window.addEventListener('pointermove', pointerMove);
    window.addEventListener('pointerup', pointerUp);
    // also handle pointercancel
    window.addEventListener('pointercancel', pointerUp);

    // keyboard navigation
    slider.setAttribute('tabindex','0');
    slider.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') { show(idx - 1); restartAutoplay(); }
        if (e.key === 'ArrowRight') { show(idx + 1); restartAutoplay(); }
    });

    // autoplay with restart
    let autoplay = setInterval(() => show(idx + 1), 5000);
    function restartAutoplay() {
        clearInterval(autoplay);
        autoplay = setInterval(() => show(idx + 1), 5000);
    }

    // update on resize
    window.addEventListener('resize', () => show(idx));

    // initialize: ensure slides width works by forcing images to load
    let loaded = 0;
    imgs.forEach(img => {
        if (img.complete) {
            loaded++;
        } else {
            img.addEventListener('load', () => {
                loaded++;
                if (loaded === imgs.length) show(0);
            });
        }
    });
    // if all already loaded
    if (loaded === imgs.length) show(0);
});
document.addEventListener('DOMContentLoaded', () => {
  const avisSlider = document.querySelector('.avis-slider');
  if (!avisSlider) return;

  const slidesWrap = avisSlider.querySelector('.slides');
  const slideEls = Array.from(slidesWrap.querySelectorAll('.slide'));
  const prev = avisSlider.querySelector('.prev');
  const next = avisSlider.querySelector('.next');
  const indicatorsContainer = avisSlider.querySelector('.indicators');
  const count = slideEls.length;
  let idx = 0;

  // build indicators
  indicatorsContainer.innerHTML = '';
  const indicators = [];
  for (let i = 0; i < count; i++) {
    const btn = document.createElement('button');
    btn.className = 'indicator';
    btn.setAttribute('aria-label', `Aller à l'avis ${i+1}`);
    btn.dataset.index = i;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      show(i);
      restartAutoplay();
    });
    indicatorsContainer.appendChild(btn);
    indicators.push(btn);
  }

  function updateIndicators() { indicators.forEach((b, i) => b.classList.toggle('active', i === idx)); }
  function slideWidth() { return avisSlider.clientWidth; }
  function setTranslate(x, animate = true) {
    slidesWrap.style.transition = animate ? 'transform .45s ease' : 'none';
    slidesWrap.style.transform = `translateX(${x}px)`;
  }
  function show(i) {
    idx = ((i % count) + count) % count;
    const x = -idx * slideWidth();
    setTranslate(x, true);
    updateIndicators();
  }

  prev.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); show(idx - 1); restartAutoplay(); });
  next.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); show(idx + 1); restartAutoplay(); });

  // drag support
  let isDragging = false, startX = 0, currentTranslate = 0;
  function pointerDown(e) {
    isDragging = true; startX = e.clientX; currentTranslate = -idx * slideWidth(); setTranslate(currentTranslate, false);
    avisSlider.classList.add('grabbing'); if (e.target.setPointerCapture) e.target.setPointerCapture(e.pointerId);
  }
  function pointerMove(e) { if (!isDragging) return; const dx = e.clientX - startX; setTranslate(currentTranslate + dx, false); }
  function pointerUp(e) {
    if (!isDragging) return; isDragging = false; avisSlider.classList.remove('grabbing');
    const dx = e.clientX - startX; const threshold = slideWidth() * 0.15;
    if (dx < -threshold) show(idx + 1); else if (dx > threshold) show(idx - 1); else show(idx);
    restartAutoplay();
  }
  avisSlider.addEventListener('pointerdown', pointerDown);
  window.addEventListener('pointermove', pointerMove);
  window.addEventListener('pointerup', pointerUp);
  window.addEventListener('pointercancel', pointerUp);

  // keyboard
  avisSlider.setAttribute('tabindex','0');
  avisSlider.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { show(idx - 1); restartAutoplay(); }
    if (e.key === 'ArrowRight') { show(idx + 1); restartAutoplay(); }
  });

  // autoplay
  let autoplay = setInterval(() => show(idx + 1), 5000);
  function restartAutoplay() { clearInterval(autoplay); autoplay = setInterval(() => show(idx + 1), 5000); }

  // init
  // no image loading required — just show(0)
  show(0);
  window.addEventListener('resize', () => show(idx));
});

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.icon-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetSelector = btn.dataset.target;
            if (!targetSelector) return;
            const target = document.querySelector(targetSelector);
            if (!target) return;
            // scroll to section smoothly
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            // optional: focus first activity card for accessibility
            const firstCard = target.querySelector('.activite-card');
            if (firstCard) firstCard.focus({ preventScroll: true });
        });
    });
});
/* Responsive hamburger toggle (ajoute/replace si déjà présent) */
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const nav = document.getElementById('main-nav') || document.querySelector('.nav-list');
  if (!hamburger || !nav) return;

  function setMenuOpen(open) {
    hamburger.setAttribute('aria-expanded', String(!!open));
    nav.classList.toggle('open', !!open);
    document.body.classList.toggle('nav-open', !!open);
    // move focus for accessibility when opened
    if (open) {
      const first = nav.querySelector('a, button');
      if (first) first.focus();
    } else {
      hamburger.focus();
    }
  }

  // toggle on hamburger click
  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  // close when clicking a nav link
  Array.from(nav.querySelectorAll('a')).forEach(a => {
    a.addEventListener('click', (e) => {
      // allow other handlers to manage smooth scroll / preventDefault
      // just close menu immediately
      setMenuOpen(false);
    });
  });

  // close when clicking outside
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !hamburger.contains(e.target)) setMenuOpen(false);
  });

  // close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenuOpen(false);
  });
});
