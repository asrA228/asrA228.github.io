/* TexStudio — новорічний декор. Підключено ДО app.js, щоб слайдер рахував уже остаточні слайди.
   Сезон: з 1 грудня по 14 січня. Перевірка: ?ny=1 (увімкнути) або ?ny=0 (вимкнути). */
(() => {
  const root = document.documentElement;
  const q = new URLSearchParams(location.search).get('ny');
  const d = new Date(), m = d.getMonth(), day = d.getDate();
  const season = m === 11 || (m === 0 && day <= 14);
  const on = q === '1' ? true : q === '0' ? false : season;
  const KEY = 'ts-nybar-' + (m === 11 ? d.getFullYear() + 1 : d.getFullYear());

  if (on) {
    root.classList.add('ny');
    try { if (localStorage.getItem(KEY)) root.classList.add('ny-hidebar'); } catch (e) {}
    const x = document.querySelector('[data-nybar-close]');
    if (x) x.addEventListener('click', () => {
      root.classList.add('ny-hidebar');
      try { localStorage.setItem(KEY, '1'); } catch (e) {}
      const h = document.querySelector('.header a, .header button'); if (h) h.focus({ preventScroll: true });
    });
    // повторити гойдання, коли курсор наводять на ілюстрацію (користувач сам ініціює рух)
    const art = document.querySelector('.nyart');
    if (art && art.getAnimations) art.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse') return;
      art.getAnimations({ subtree: true }).forEach(a => { if (a.playState === 'finished') { a.currentTime = 0; a.play(); } });
    });
    return;
  }

  // поза сезоном: прибираємо розмітку, щоб слайдер, точки й зчитувачі екрана її не бачили
  document.querySelectorAll('.nybar').forEach(n => n.remove());
  const ny = document.querySelector('.slide--ny');
  if (!ny) return;
  ny.remove();
  const nyDot = document.querySelector('[data-go][data-ny]'); if (nyDot) nyDot.remove();
  const slides = [...document.querySelectorAll('#slides .slide')], n = slides.length;
  slides.forEach((s, i) => s.setAttribute('aria-label', s.getAttribute('aria-label').replace(/^\d+/, i + 1).replace(/\d+$/, n)));
  document.querySelectorAll('[data-go]').forEach((b, i) => {
    b.dataset.go = i; b.setAttribute('aria-current', i === 0);
    b.setAttribute('aria-label', b.getAttribute('aria-label').replace(/\d+$/, i + 1));
  });
})();
