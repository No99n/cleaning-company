export function initHomeEffects(root = document) {
  const cleanups = [];

  initBubbleCanvas(root, cleanups);
  initCounters(root, cleanups);
  initBeforeAfter(root, cleanups);
  initMagneticButtons(root, cleanups);
  initHeroParallax(root, cleanups);
  animateHeroHeading(root);

  return () => cleanups.forEach((cleanup) => cleanup());
}

function initBubbleCanvas(root, cleanups) {
  const canvas = root.querySelector('#bubble-canvas');
  const hero = root.querySelector('#hero');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canvas || !hero || reducedMotion) return;

  const context = canvas.getContext('2d');
  if (!context) return;

  const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.6);
  const pointer = { x: -1000, y: -1000, active: false };
  const bubbles = [];
  const bursts = [];
  const bubbleCount = window.matchMedia('(max-width: 700px)').matches ? 12 : 24;
  let width = 0;
  let height = 0;
  let frameId = 0;
  let running = true;
  let inViewport = true;
  let visible = !document.hidden;
  let previousFrame = 0;

  const random = (min, max) => Math.random() * (max - min) + min;

  function resize() {
    const bounds = hero.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }

  function makeBubble(startBelow = false) {
    return {
      x: random(0, width),
      y: startBelow ? height + random(10, 80) : random(0, height),
      radius: random(7, 23),
      speed: random(0.16, 0.5),
      drift: random(-0.2, 0.2),
      phase: random(0, Math.PI * 2),
      opacity: random(0.12, 0.3),
    };
  }

  function drawBubble(bubble) {
    const gradient = context.createRadialGradient(
      bubble.x - bubble.radius * 0.35,
      bubble.y - bubble.radius * 0.4,
      bubble.radius * 0.05,
      bubble.x,
      bubble.y,
      bubble.radius,
    );
    gradient.addColorStop(0, `rgba(255,255,255,${bubble.opacity + 0.5})`);
    gradient.addColorStop(0.4, `rgba(197,244,232,${bubble.opacity})`);
    gradient.addColorStop(1, 'rgba(89, 208, 192, 0.03)');

    context.beginPath();
    context.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
    context.fillStyle = gradient;
    context.fill();
    context.strokeStyle = `rgba(255,255,255,${bubble.opacity + 0.6})`;
    context.lineWidth = 1;
    context.stroke();

    context.beginPath();
    context.ellipse(
      bubble.x - bubble.radius * 0.28,
      bubble.y - bubble.radius * 0.38,
      bubble.radius * 0.2,
      bubble.radius * 0.09,
      -0.55,
      0,
      Math.PI * 2,
    );
    context.fillStyle = 'rgba(186, 231, 230, 0.75)';
    context.fill();
  }

  function draw(timestamp) {
    if (!running || !visible) return;

    const delta = Math.min(32, timestamp - previousFrame || 16);
    previousFrame = timestamp;
    context.clearRect(0, 0, width, height);

    bubbles.forEach((bubble, index) => {
      bubble.phase += 0.012 * delta;
      bubble.y -= bubble.speed * delta * 0.07;
      bubble.x += (bubble.drift + Math.sin(bubble.phase) * 0.12) * delta * 0.08;

      if (pointer.active) {
        const dx = bubble.x - pointer.x;
        const dy = bubble.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 0 && distance < 105) {
          const push = (105 - distance) / 105;
          bubble.x += (dx / distance) * push * 1.3;
          bubble.y += (dy / distance) * push * 1.3;
        }
      }

      drawBubble(bubble);
      if (bubble.y < -bubble.radius - 8) bubbles[index] = makeBubble(true);
    });

    for (let index = bursts.length - 1; index >= 0; index -= 1) {
      const burst = bursts[index];
      burst.radius += 0.75 * delta * 0.06;
      burst.opacity -= 0.025 * delta * 0.06;
      context.beginPath();
      context.arc(burst.x, burst.y, burst.radius, 0, Math.PI * 2);
      context.strokeStyle = `rgba(255,255,255,${Math.max(0, burst.opacity)})`;
      context.lineWidth = 1.5;
      context.stroke();
      if (burst.opacity <= 0) bursts.splice(index, 1);
    }

    frameId = requestAnimationFrame(draw);
  }

  function start() {
    if (!running || !visible) return;
    previousFrame = 0;
    cancelAnimationFrame(frameId);
    frameId = requestAnimationFrame(draw);
  }

  function onPointerMove(event) {
    const bounds = canvas.getBoundingClientRect();
    pointer.x = event.clientX - bounds.left;
    pointer.y = event.clientY - bounds.top;
    pointer.active = true;
  }

  function onPointerLeave() {
    pointer.active = false;
  }

  function onPointerDown(event) {
    const bounds = canvas.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const index = bubbles.findIndex((bubble) => Math.hypot(bubble.x - x, bubble.y - y) < bubble.radius + 7);
    if (index < 0) return;

    const bubble = bubbles[index];
    bursts.push({ x: bubble.x, y: bubble.y, radius: bubble.radius * 0.3, opacity: 0.9 });
    bubbles[index] = makeBubble(true);
  }

  function onVisibilityChange() {
    visible = inViewport && !document.hidden;
    if (visible) start();
    else cancelAnimationFrame(frameId);
  }

  const observer = 'IntersectionObserver' in window
    ? new IntersectionObserver(([entry]) => {
      inViewport = entry.isIntersecting;
      visible = inViewport && !document.hidden;
      if (visible) start();
      else cancelAnimationFrame(frameId);
    }, { threshold: 0.02 })
    : null;

  resize();
  for (let index = 0; index < bubbleCount; index += 1) bubbles.push(makeBubble());
  observer?.observe(hero);
  canvas.addEventListener('pointermove', onPointerMove, { passive: true });
  canvas.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('pointerdown', onPointerDown);
  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('resize', resize, { passive: true });
  start();

  cleanups.push(() => {
    running = false;
    cancelAnimationFrame(frameId);
    observer?.disconnect();
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerleave', onPointerLeave);
    canvas.removeEventListener('pointerdown', onPointerDown);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    window.removeEventListener('resize', resize);
    context.clearRect(0, 0, width, height);
  });
}

function initCounters(root, cleanups) {
  const counters = root.querySelectorAll('[data-count]');
  if (!counters.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    counters.forEach((item) => { item.textContent = `${item.dataset.count}${item.dataset.suffix || ''}`; });
    return;
  }

  const animationFrames = new Set();
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      currentObserver.unobserve(element);

      const target = Number(element.dataset.count);
      const suffix = element.dataset.suffix || '';
      const start = performance.now();
      const duration = 1000;

      let frameId = 0;
      function animate(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - (1 - progress) ** 3;
        const value = Number.isInteger(target) ? Math.round(target * eased) : (target * eased).toFixed(1);
        element.textContent = `${value}${suffix}`;
        if (progress < 1) {
          frameId = requestAnimationFrame(animate);
          animationFrames.add(frameId);
        } else {
          animationFrames.delete(frameId);
        }
      }

      frameId = requestAnimationFrame(animate);
      animationFrames.add(frameId);
    });
  }, { threshold: 0.5 });

  counters.forEach((counter) => observer.observe(counter));
  cleanups.push(() => {
    observer.disconnect();
    animationFrames.forEach((frameId) => cancelAnimationFrame(frameId));
  });
}

function initBeforeAfter(root, cleanups) {
  const slider = root.querySelector('#before-after-range');
  const cleanLayer = root.querySelector('#before-after-clean');
  const divider = root.querySelector('#before-after-divider');
  if (!slider || !cleanLayer || !divider) return;

  function update() {
    const value = Number(slider.value);
    cleanLayer.style.clipPath = `inset(0 0 0 ${value}%)`;
    divider.style.left = `${value}%`;
  }

  slider.addEventListener('input', update);
  update();
  cleanups.push(() => slider.removeEventListener('input', update));
}

function initMagneticButtons(root, cleanups) {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  root.querySelectorAll('.magnetic').forEach((button) => {
    function move(event) {
      const bounds = button.getBoundingClientRect();
      const x = event.clientX - (bounds.left + bounds.width / 2);
      const y = event.clientY - (bounds.top + bounds.height / 2);
      button.style.transform = `translate3d(${x * 0.08}px, ${y * 0.12}px, 0)`;
    }
    function reset() { button.style.transform = ''; }

    button.addEventListener('pointermove', move);
    button.addEventListener('pointerleave', reset);
    button.addEventListener('pointerdown', reset);
    cleanups.push(() => {
      button.removeEventListener('pointermove', move);
      button.removeEventListener('pointerleave', reset);
      button.removeEventListener('pointerdown', reset);
    });
  });
}


function initHeroParallax(root, cleanups) {
  const hero = root.querySelector('#hero');
  const visual = hero?.querySelector('.hero-visual');
  if (!hero || !visual) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function onPointerMove(event) {
    const bounds = hero.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
    visual.style.transform = `translate3d(${horizontal * -9}px, ${vertical * -8}px, 0)`;
    hero.style.backgroundPosition = `${50 + horizontal * 2}% ${50 + vertical * 2}%`;
  }

  function reset() {
    visual.style.transform = '';
    hero.style.backgroundPosition = '';
  }

  hero.addEventListener('pointermove', onPointerMove, { passive: true });
  hero.addEventListener('pointerleave', reset);
  cleanups.push(() => {
    hero.removeEventListener('pointermove', onPointerMove);
    hero.removeEventListener('pointerleave', reset);
  });
}

function animateHeroHeading(root) {
  const heading = root.querySelector('#hero-title');
  if (!heading || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const originalText = heading.innerHTML;
  const accent = heading.querySelector('.accent-text');
  if (!accent) return;

  const beforeAccent = heading.childNodes[0]?.textContent || '';
  const accentText = accent.textContent;
  const afterAccent = accent.nextSibling?.textContent || '';
  heading.innerHTML = '';

  let delay = 0;
  function addWords(text, className = '') {
    text.split(/(\s+)/).forEach((word) => {
      if (!word) return;
      const span = document.createElement('span');
      span.className = `word-reveal ${className}`.trim();
      span.style.animationDelay = `${delay}s`;
      span.textContent = word;
      heading.append(span);
      if (!/^\s+$/.test(word)) delay += 0.065;
    });
  }

  addWords(beforeAccent);
  addWords(accentText, 'accent-text');
  addWords(afterAccent);
  if (!heading.textContent.trim()) heading.innerHTML = originalText;
}
