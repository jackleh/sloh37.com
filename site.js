(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // The sheet has two sides. The stage shows the top half, and turning the sheet swaps them.
  // Once a turn is over, the side nobody can see gets the next game.
  const stage = $('.stage'), turn = $('.turn'), seam = $('.seam');
  const faces = [...document.querySelectorAll('.face')];
  const names = faces.map(f => $('h2', f).textContent);
  let turns = 0, on = 0;

  const next = () => (on + 1) % faces.length;
  const fit = () => { stage.style.height = `${faces[on].offsetHeight + seam.offsetHeight}px`; };
  const label = () => {
    const [up, down] = turns % 2 ? ['.nb', '.na'] : ['.na', '.nb'];
    $(up, seam).textContent = names[on];
    $(down, seam).textContent = names[next()];
    seam.setAttribute('aria-label', `Flip to ${names[next()]}`);
  };
  const settle = () => {
    const over = turns % 2 === 1;
    faces.forEach((f, i) => {
      f.inert = i !== on;
      f.classList.toggle('under', (i === on) === over);
      f.classList.toggle('away', i !== on && i !== next());
    });
    label();
  };
  const flip = () => {
    settle();
    turn.classList.add('moving');
    faces[on].inert = true;
    on = next();
    faces[on].inert = false;
    turns++;
    turn.style.transform = `rotate(${turns * 180}deg)`;
    turn.classList.toggle('over', turns % 2 === 1);
    if (still) settle();
    else setTimeout(label, 450);
    history.replaceState(null, '', `#${faces[on].id}`);
    window.scrollTo({ top: stage.getBoundingClientRect().top + scrollY, behavior: still ? 'auto' : 'smooth' });
  };
  const fromHash = () => {
    const want = faces.findIndex(f => `#${f.id}` === location.hash);
    if (want < 0) return;
    on = want;
    settle();
    window.scrollTo(0, stage.getBoundingClientRect().top + scrollY);
  };
  turn.addEventListener('transitionend', e => { if (e.target === turn) settle(); });
  new ResizeObserver(fit).observe(turn);
  settle();
  fit();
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
      // One picture goes somewhere if you click the big one.
      const link = big.closest('a');
      if (link && b.dataset.to) link.href = b.dataset.to;
      else if (link) link.removeAttribute('href');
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
