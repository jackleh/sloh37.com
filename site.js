(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // The red half of the logo turns over once when the page opens, then whenever it's pressed.
  const red = $('.red');
  let half = 0;
  const setRed = () => { red.style.transform = `rotate(${half * 180}deg)`; };
  if (!still) {
    half = -1;
    setRed();
    setTimeout(() => { half = 0; setRed(); }, 700);
  }
  $('.logo').addEventListener('click', () => { half++; setRed(); });

  // Both games sit on one sheet. The stage shows the top half, and turning the sheet swaps them.
  const stage = $('.stage'), turn = $('.turn'), seam = $('.seam');
  const faces = [$('.ff'), $('.us')];
  const names = ['Football Fixer', 'Unfortunate Sons'];
  let turns = 0;

  const fit = () => { stage.style.height = `${faces[0].offsetHeight + seam.offsetHeight}px`; };
  const show = () => {
    const on = Math.abs(turns % 2);
    turn.style.transform = `rotate(${turns * 180}deg)`;
    turn.classList.toggle('over', on === 1);
    faces[on].inert = false;
    faces[1 - on].inert = true;
    seam.setAttribute('aria-label', `Flip to ${names[1 - on]}`);
    return on;
  };
  const flip = () => {
    turn.classList.add('moving');
    turns++;
    const on = show();
    history.replaceState(null, '', `#${faces[on].id}`);
    window.scrollTo({ top: stage.getBoundingClientRect().top + scrollY, behavior: still ? 'auto' : 'smooth' });
  };
  const fromHash = () => {
    const want = faces.findIndex(f => `#${f.id}` === location.hash);
    if (want < 0) return;
    if (want !== Math.abs(turns % 2)) { turns++; show(); }
    window.scrollTo(0, stage.getBoundingClientRect().top + scrollY);
  };
  new ResizeObserver(fit).observe(turn);
  fit();
  show();
  addEventListener('load', fromHash);
  addEventListener('hashchange', fromHash);
  seam.addEventListener('click', flip);

  const press = b => {
    for (const o of b.parentElement.children) o.setAttribute('aria-pressed', o === b);
  };
  for (const box of document.querySelectorAll('.shots')) {
    $('.thumbs', box).addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      press(b);
      const big = $('.big', box);
      big.src = b.dataset.src;
      big.alt = b.dataset.c;
      $('figcaption', box).textContent = b.dataset.c;
    });
  }
  for (const box of document.querySelectorAll('.pick')) {
    box.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      press(b);
      const said = box.nextElementSibling;
      $('b', said).textContent = b.dataset.h;
      $('span', said).textContent = b.dataset.t;
    });
  }
})();
