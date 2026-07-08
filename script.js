'use strict';

/* ── Navbar scroll glass effect ── */
const navbar = document.getElementById('navbar');
const onScroll = () => {
  const scrolled = window.scrollY > 55;
  navbar.style.cssText = scrolled
    ? 'background:rgba(8,8,8,0.92);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border-bottom:1px solid rgba(255,255,255,0.06);'
    : '';
};
window.addEventListener('scroll', onScroll, { passive: true });

/* ── Mobile menu ── */
const mobBtn  = document.getElementById('mob-btn');
const mobMenu = document.getElementById('mob-menu');

mobBtn.addEventListener('click', () => {
  const isOpen = !mobMenu.classList.contains('hidden');
  mobMenu.classList.toggle('hidden');
  mobBtn.setAttribute('aria-expanded', String(!isOpen));
  mobBtn.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
});

document.querySelectorAll('.mob-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mobMenu.classList.add('hidden');
    mobBtn.setAttribute('aria-expanded', 'false');
    mobBtn.setAttribute('aria-label', 'Open menu');
  });
});

/* ── Marquee (paused if user prefers reduced motion) ── */
(function initMarquee() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const track = document.getElementById('marquee');
  track.innerHTML += track.innerHTML; // duplicate for seamless loop
  let offset = 0;
  const half = () => track.scrollWidth / 2;
  function tick() {
    offset -= 0.55;
    if (Math.abs(offset) >= half()) offset = 0;
    track.style.transform = `translateX(${offset}px)`;
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

/* ── Toast ── */
let toastTimer = null;
function showToast(title, body, duration = 5500) {
  const el    = document.getElementById('toast');
  const inner = document.getElementById('toast-inner');
  document.getElementById('toast-title').textContent = title;
  document.getElementById('toast-body').textContent  = body;
  clearTimeout(toastTimer);
  inner.classList.remove('toast-out');
  el.classList.remove('hidden');
  void inner.offsetWidth; // force reflow so animation re-triggers
  inner.classList.add('toast-in');
  toastTimer = setTimeout(dismissToast, duration);
}
function dismissToast() {
  const inner = document.getElementById('toast-inner');
  inner.classList.remove('toast-in');
  inner.classList.add('toast-out');
  setTimeout(() => document.getElementById('toast').classList.add('hidden'), 380);
}
document.getElementById('toast-x').addEventListener('click', dismissToast);

/* ── Modal ── */
const modal = document.getElementById('modal');

function openModal(title, body) {
  document.getElementById('modal-heading').textContent = title;
  document.getElementById('modal-body').textContent    = body;
  modal.classList.remove('hidden');
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  document.getElementById('modal-x').focus();
}

function closeModal() {
  modal.classList.add('hidden');
  modal.style.display = '';
  document.body.style.overflow = '';
}

document.getElementById('modal-x').addEventListener('click', closeModal);
document.getElementById('modal-dismiss').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
document.getElementById('modal-cta').addEventListener('click', () => {
  closeModal();
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
});

/* Close modal on Escape key */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
});

/* ── View Details buttons ── */
document.querySelectorAll('.view-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    const prop  = this.dataset.prop;
    const price = this.dataset.price;
    openModal(
      prop,
      `Thank you for your interest in ${prop} (${price}). Your dedicated Aura advisor will reach out within 24 hours to arrange an exclusive private viewing at your convenience. All details remain strictly confidential.`
    );
  });
});

/* ── Search ── */
document.getElementById('search-btn').addEventListener('click', () => {
  const locEl   = document.getElementById('s-location');
  const typeEl  = document.getElementById('s-type');
  const locText = locEl.options[locEl.selectedIndex].text;
  const typeText = typeEl.options[typeEl.selectedIndex].text;
  const loc  = locEl.value  ? locText  : 'All Locations';
  const type = typeEl.value ? typeText : 'All Types';
  showToast('Searching the Collection', `${loc} · ${type} — Discovering your perfect residence…`, 4500);
  setTimeout(() => document.getElementById('properties').scrollIntoView({ behavior: 'smooth' }), 700);
});

/* ── Contact form ── */
const form      = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const btnLabel  = document.getElementById('btn-label');
const btnArrow  = document.getElementById('btn-arrow');
const btnSpin   = document.getElementById('btn-spin');

function setFieldError(id, isError) {
  document.getElementById(id).style.borderColor = isError ? '#ef4444' : '';
}

['f-name', 'f-email', 'f-phone'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('focus', () => setFieldError(id, false));
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name  = document.getElementById('f-name').value.trim();
  const email = document.getElementById('f-email').value.trim();

  let valid = true;
  if (!name)  { setFieldError('f-name',  true); valid = false; }
  if (!email) { setFieldError('f-email', true); valid = false; }
  if (!valid) {
    showToast('Required Fields Missing', 'Please enter your name and email to continue.', 4000);
    return;
  }

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailValid) {
    setFieldError('f-email', true);
    showToast('Invalid Email', 'Please enter a valid email address.', 4000);
    return;
  }

  // Loading state
  submitBtn.disabled = true;
  submitBtn.classList.add('opacity-75');
  btnLabel.textContent = 'Sending…';
  btnArrow.classList.add('hidden');
  btnSpin.classList.remove('hidden');

  // Simulated network request
  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.classList.remove('opacity-75');
    btnLabel.textContent = 'Request Private Consultation';
    btnArrow.classList.remove('hidden');
    btnSpin.classList.add('hidden');
    form.reset();

    const firstName = name.split(' ')[0];
    showToast(
      `Welcome, ${firstName}.`,
      'Your consultation request has been received. Your Aura advisor will contact you within 24 hours.',
      8000
    );
  }, 2000);
});

/* ── Scroll reveal (IntersectionObserver) ── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* Stagger property cards slightly */
document.querySelectorAll('.prop-card.reveal').forEach((card, i) => {
  card.style.transitionDelay = `${i * 90}ms`;
});
