// Nav scroll state
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });
}

// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
}

// Mark active nav link based on current page
(function markActive(){
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
    if (a.dataset.page === path) a.classList.add('active');
  });
})();

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));
}

// Plane follows path along the journey line (home page only)
const path = document.getElementById('journeyPath');
const plane = document.getElementById('plane');
if (path && plane) {
  function animatePlane(progress){
    const len = path.getTotalLength();
    const pt = path.getPointAtLength(len * progress);
    const pt2 = path.getPointAtLength(Math.min(len, len * progress + 1));
    const angle = Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180 / Math.PI;
    plane.setAttribute('transform', `translate(${pt.x},${pt.y}) rotate(${angle})`);
  }
  let planeProgress = 0;
  function loopPlane(){
    planeProgress += 0.0016;
    if (planeProgress > 1) planeProgress = 0;
    animatePlane(planeProgress);
    requestAnimationFrame(loopPlane);
  }
  requestAnimationFrame(loopPlane);
}

// Reservation form (no backend — friendly confirmation)
const resForm = document.getElementById('resForm');
if (resForm) {
  resForm.addEventListener('submit', function(e){
    e.preventDefault();
    const btn = this.querySelector('button');
    const original = btn.textContent;
    btn.textContent = 'Request received ✓';
    btn.style.background = '#356654';
    setTimeout(() => { btn.textContent = original; btn.style.background = ''; this.reset(); }, 2600);
  });
}
