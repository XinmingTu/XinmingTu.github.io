(function () {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const icons = {
    Pause: '<path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z"/>',
    Play: '<path d="M4 2v12l10-6z"/>',
    Replay: '<path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" d="M3 3v4h4M3 7a5.5 5.5 0 1 1 .5 4"/>'
  };
  document.querySelectorAll('figure.bf[data-stage]').forEach(function (fig) {
    const buttons = Array.from(fig.querySelectorAll('[data-step]'));
    const multi = fig.classList.contains('bf-change');
    const play = fig.querySelector('.bf-play');
    const last = multi ? 3 : buttons.length - 1;
    const classes = ['bf-understand', 'bf-acquire', 'bf-invent'];
    let stage = 0, mask = 0, timer, visible = false, running = false, started = false;

    function draw() {
      fig.dataset.stage = String(stage);
      if (multi) {
        fig.dataset.mask = String(mask);
        classes.forEach((c, i) => fig.classList.toggle(c, !!(mask & (1 << i))));
      }
      buttons.forEach((btn, i) => {
        btn.setAttribute('aria-pressed', String(multi ? !!(mask & (1 << i)) : i === stage));
      });
      const label = running ? 'Pause' : stage === last || stage === -1 ? 'Replay' : 'Play';
      if (play.getAttribute('aria-label') !== label) {
        play.setAttribute('aria-label', label);
        play.innerHTML = '<svg aria-hidden="true" viewBox="0 0 16 16">' + icons[label] + '</svg><span>' + label + '</span>';
      }
    }
    function schedule() {
      clearTimeout(timer);
      if (!running || !visible || document.hidden) return;
      timer = setTimeout(function () {
        stage += 1;
        if (multi) mask = (1 << stage) - 1;
        if (stage === last) running = false;
        draw();
        schedule();
      }, stage === 0 ? 2100 : 2800);
    }
    function sync() {
      if (visible && !document.hidden && !started && !reduced.matches) {
        running = true;
        started = true;
      }
      draw();
      schedule();
    }
    play.addEventListener('click', function () {
      started = true;
      if (stage === last || stage < 0) { stage = 0; mask = 0; }
      running = !running;
      if (!('IntersectionObserver' in window)) visible = true;
      sync();
    });
    buttons.forEach((btn, i) => btn.addEventListener('click', function () {
      started = true;
      running = false;
      if (multi) {
        mask ^= (1 << i);
        stage = [0, 1, 3, 7].indexOf(mask);
      } else {
        stage = i;
      }
      sync();
    }));
    fig.classList.add('bf-ready');
    draw();
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(function (entries) {
        const entry = entries[entries.length - 1];
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.45;
        sync();
      }, {threshold: [0, 0.45]});
      observer.observe(fig);
    }
    document.addEventListener('visibilitychange', sync);
    const onMotionChange = function () {
      if (reduced.matches) running = false;
      sync();
    };
    if (reduced.addEventListener) reduced.addEventListener('change', onMotionChange);
    else reduced.addListener(onMotionChange);
  });
})();
