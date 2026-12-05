// Scroll reveal animations; no external library required.
document.addEventListener('DOMContentLoaded', () => {
  const targets = document.querySelectorAll(
    '.family-copy, .garden-copy, .section-head, .event, .venue-copy, footer'
  );
  targets.forEach(el => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    targets.forEach(el => observer.observe(el));
  } else {
    targets.forEach(el => el.classList.add('is-visible'));
  }
});

// Music remains a placeholder until the exact track is confirmed.
const musicButton = document.getElementById('musicToggle');
if (musicButton) {
  musicButton.addEventListener('click', () => {
    alert('Wedding music will be connected after the exact track is confirmed.');
  });
}
