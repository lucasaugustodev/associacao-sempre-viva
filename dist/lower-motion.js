(() => {
  const section = document.querySelector('.svl-about');
  if (!section || !('IntersectionObserver' in window)) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const wide = matchMedia('(min-width: 900px) and (min-height: 560px)');
  const photo = section.querySelector('.svl-photo');
  const caption = section.querySelector('.svl-story-name');
  const pillars = Array.from(section.querySelectorAll('.svl-pillars li'));
  const headlines = pillars.map(pillar => pillar.querySelector('h3').textContent);
  let frame = 0;
  let current = -1;
  let captionMotion;
  const limit = value => Math.max(0, Math.min(1, value));

  function paintStory() {
    frame = 0;
    const area = section.getBoundingClientRect();
    if (area.bottom < -100 || area.top > window.innerHeight + 100) return;
    if (!wide.matches) {
      const bounds = photo.getBoundingClientRect();
      const traveled = limit((window.innerHeight - bounds.top) / (window.innerHeight + bounds.height));
      photo.style.setProperty('--svl-mobile-zoom', 1.02 + traveled * .09);
      return;
    }
    const focus = window.innerHeight * .54;
    const centers = pillars.map(pillar => {
      const box = pillar.getBoundingClientRect();
      return box.top + box.height / 2;
    });
    const closest = centers.reduce((best, point, i) =>
      Math.abs(point - focus) < Math.abs(centers[best] - focus) ? i : best, 0);
    const progress = limit((focus - centers[0]) / (centers[centers.length - 1] - centers[0]));
    photo.style.setProperty('--svl-crop-x', (-2.7 * progress) + '%');
    photo.style.setProperty('--svl-crop-y', (2.5 * progress) + '%');
    photo.style.setProperty('--svl-zoom', 1.04 + .15 * progress);
    photo.style.setProperty('--svl-chapter', .08 + .92 * progress);
    if (closest === current) return;

    pillars.forEach((pillar, i) => pillar.classList.toggle('svl-current', i === closest));
    caption.textContent = headlines[closest];
    if (current !== -1 && caption.animate) {
      captionMotion?.cancel();
      captionMotion = caption.animate(
        [{opacity: .3, transform: 'translateY(9px)'}, {opacity: 1, transform: 'translateY(0)'}],
        {duration: 390, easing: 'ease-out'}
      );
    }
    current = closest;
  }

  function scheduleStory() {
    const animated = wide.matches && !reduced.matches;
    section.classList.toggle('svl-story-active', animated);
    if (animated) {
      paintStory();
    } else if (!reduced.matches && !frame) {
      frame = requestAnimationFrame(paintStory);
    }
  }

  scheduleStory();
  window.addEventListener('scroll', scheduleStory, {passive: true});
  window.addEventListener('resize', scheduleStory, {passive: true});
  wide.addEventListener('change', scheduleStory);

  const revealMotion = new Set();
  const reveal = new IntersectionObserver(entries => {
    const arriving = entries.filter(entry => entry.isIntersecting);
    arriving.forEach(({target}, i) => {
      reveal.unobserve(target);
      if (reduced.matches || !target.animate || target.contains(document.activeElement)) return;
      const distance = wide.matches ? 23 : 14;
      const animation = target.animate(
        [{opacity: .58, transform: 'translateY(' + distance + 'px)'}, {opacity: 1, transform: 'translateY(0)'}],
        {duration: wide.matches ? 680 : 440, delay: Math.min(i * 45, 110), fill: 'backwards', easing: 'cubic-bezier(.17,.72,.22,1)'}
      );
      revealMotion.add(animation);
      animation.onfinish = () => revealMotion.delete(animation);
    });
  }, {threshold: .12});
  document.querySelectorAll('.svl-pillars li, .svl-transparency .svl-split > div:first-child, .svl-details details, .svl-join-copy > *, .svl-steps li')
    .forEach(item => reveal.observe(item));

  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      captionMotion?.cancel();
      revealMotion.forEach(animation => animation.cancel());
      revealMotion.clear();
    }
    scheduleStory();
  });
})();
