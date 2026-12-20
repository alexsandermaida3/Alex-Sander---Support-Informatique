document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const currentGroup = event.target.closest?.('.nav-group[open]');
  if (currentGroup) {
    currentGroup.removeAttribute('open');
    currentGroup.querySelector('summary')?.focus();
    return;
  }
  document.querySelectorAll('.nav-group[open]').forEach(item => item.removeAttribute('open'));
  const nav = document.querySelector('.nav');
  if (nav?.classList.contains('open')) {
    nav.classList.remove('open');
    const button = document.querySelector('.menu-toggle');
    button?.setAttribute('aria-expanded', 'false');
    button?.setAttribute('aria-label', 'Ouvrir le menu');
    button?.focus();
  }
});
document.querySelectorAll('.nav-group').forEach(group => group.addEventListener('toggle', () => {
  if (group.open) document.querySelectorAll('.nav-group').forEach(other => {
    if (other !== group) other.removeAttribute('open');
  });
}));
document.querySelectorAll('#main-nav a').forEach(link => link.addEventListener('click', () => {
  document.querySelectorAll('.nav-group[open]').forEach(group => group.removeAttribute('open'));
}));
document.addEventListener('pointerdown', event => {
  document.querySelectorAll('.nav-group[open]').forEach(group => {
    if (!group.contains(event.target)) group.removeAttribute('open');
  });
});
// The page remains fully readable when scripts or animations are unavailable.
const pageMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!pageMotion.matches && 'IntersectionObserver' in window) {
  const pageObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        pageObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .07 });
  document.querySelectorAll('.seo-section-heading, .seo-card-grid article, .seo-plan-grid article, .seo-home-method li, .seo-home-offers article').forEach(item => {
    item.classList.add('page-reveal');
    pageObserver.observe(item);
  });
  pageMotion.addEventListener('change', event => {
    if (event.matches) document.querySelectorAll('.page-reveal').forEach(item => item.classList.add('is-visible'));
  });
}
function trackContact(name) {
  let accepted = false;
  try { accepted = localStorage.getItem('alex-sander-analytics-consent') === 'accepted'; } catch {}
  if (accepted && window.umami?.track) window.umami.track(name);
}
document.querySelectorAll('a[href^="tel:"]').forEach(link => link.addEventListener('click', () => trackContact('contact-telephone')));
document.querySelectorAll('a[href^="mailto:"]').forEach(link => link.addEventListener('click', () => trackContact('contact-email')));
document.addEventListener('lead:sent', () => trackContact('contact-formulaire-envoye'));
// Préremplir le type de demande depuis les liens des guides et prestations.
const contactNeed = document.querySelector('#lead-form input[name="need_type"]');
if (contactNeed) {
  const needs = {
    maintenance: 'Maintenance informatique',
    renfort: 'Renfort informatique',
    projet: 'Projet technique',
    audit: 'Audit informatique'
  };
  const requestedNeed = new URLSearchParams(window.location.search).get('besoin');
  if (Object.prototype.hasOwnProperty.call(needs, requestedNeed)) {
    contactNeed.value = needs[requestedNeed];
  }
}
