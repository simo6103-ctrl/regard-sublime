// Menu sur téléphone
(function () {
  var b = document.getElementById('burger'), f = document.getElementById('fermer'), p = document.getElementById('panneau');
  if (!b || !p) return;
  function ouvrir(o) { p.classList.toggle('ouvert', o); b.setAttribute('aria-expanded', o ? 'true' : 'false'); document.body.style.overflow = o ? 'hidden' : ''; }
  b.addEventListener('click', function () { ouvrir(true); f.focus(); });
  f.addEventListener('click', function () { ouvrir(false); b.focus(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') ouvrir(false); });
})();
// Sous-menu Prestations : se ferme quand on clique ailleurs
(function () {
  var d = document.querySelector('.menu details');
  if (!d) return;
  document.addEventListener('click', function (e) { if (!d.contains(e.target)) d.removeAttribute('open'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') d.removeAttribute('open'); });
})();
// Demande de rendez-vous : prépare le message WhatsApp
(function () {
  var form = document.getElementById('rdv');
  if (!form) return;
  var nom = document.getElementById('rdv-nom'), presta = document.getElementById('rdv-presta'), moment = document.getElementById('rdv-moment'), err = document.getElementById('rdv-erreur');
  [nom, presta].forEach(function (c) { c.addEventListener('input', function () { err.textContent = ''; }); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!nom.value.trim()) { err.textContent = 'Indiquez votre prénom.'; nom.focus(); return; }
    if (!presta.value) { err.textContent = 'Choisissez une prestation.'; presta.focus(); return; }
    var t = 'Bonjour Regard Sublime, je suis ' + nom.value.trim() + '. Je souhaite un rendez-vous.\nPrestation : ' + presta.value + '\nMoment préféré : ' + moment.value;
    window.open('https://wa.me/212611563582?text=' + encodeURIComponent(t), '_blank', 'noopener');
  });
})();
// Apparition douce des blocs au défilement
(function () {
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js');
  var blocs = document.querySelectorAll('main section > .cadre > *, .cartes li, .galerie a, .grille figure');
  var obs = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vu'); obs.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
  blocs.forEach(function (b, i) { b.classList.add('apparait'); obs.observe(b); });
})();
