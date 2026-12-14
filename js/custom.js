(function () {
  'use strict';

  var html = document.documentElement;
  var themeButton = document.getElementById('theme-toggle');
  var scrollButton = document.getElementById('scrollup');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function updateThemeButton() {
    var isLight = html.dataset.theme === 'light';
    themeButton.setAttribute('aria-label', isLight ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro');
    themeButton.innerHTML = isLight ? '<i class="fa fa-moon-o" aria-hidden="true"></i>' : '<i class="fa fa-sun-o" aria-hidden="true"></i>';
  }

  themeButton.addEventListener('click', function () {
    var nextTheme = html.dataset.theme === 'light' ? 'dark' : 'light';
    html.dataset.theme = nextTheme;
    try { localStorage.setItem('theme', nextTheme); } catch (error) {}
    updateThemeButton();
  });
  updateThemeButton();

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      var target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    });
  });

  function updateScrollButton() {
    scrollButton.classList.toggle('is-visible', window.scrollY > 500);
  }
  window.addEventListener('scroll', updateScrollButton, { passive: true });
  scrollButton.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  });
  updateScrollButton();

  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    var observer = new IntersectionObserver(function (entries, currentObserver) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  }

  window.dataLayer = window.dataLayer || [];
  function track(eventName, data) {
    window.dataLayer.push(Object.assign({ event: eventName }, data || {}));
  }
  document.querySelectorAll('a[href^="mailto:"]').forEach(function (link) {
    link.addEventListener('click', function () { track('mailto_click', { location: link.id || 'contact' }); });
  });
  document.getElementById('cta-primary').addEventListener('click', function () { track('cta_primary_click', { location: 'hero' }); });
  document.getElementById('cta-secondary').addEventListener('click', function () { track('cta_secondary_click', { location: 'hero' }); });
}());
