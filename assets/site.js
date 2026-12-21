/* Accessible, independent project galleries. No automatic rotation. */
document.querySelectorAll('[data-gallery]').forEach((gallery) => {
  const slides = [...gallery.querySelectorAll('[data-slide]')];
  const controls = gallery.querySelector('[data-controls]');
  const previous = gallery.querySelector('[data-previous]');
  const next = gallery.querySelector('[data-next]');
  const indicator = gallery.querySelector('[data-indicator]');
  let current = 0;
  if (!slides.length) return;
  const show = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    if (indicator) indicator.textContent = `${current + 1} of ${slides.length}`;
  };
  if (slides.length > 1 && controls && previous && next) {
    controls.hidden = false;
    previous.addEventListener('click', () => show(current - 1));
    next.addEventListener('click', () => show(current + 1));
    gallery.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); show(current + 1); }
    });
  }
  show(0);
});
