// =========================================================
// Purple Smurple Media — site behavior
// =========================================================

document.getElementById('year').textContent = new Date().getFullYear();

/* ---------------- loading screen ---------------- */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 900);
});
// Safety net: never let the loader trap a visitor if load fires late
setTimeout(() => document.getElementById('loader').classList.add('hidden'), 4000);

/* ---------------- header scroll state ---------------- */
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ---------------- mobile nav ---------------- */
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
navToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mainNav.classList.remove('open')));

/* ---------------- scroll reveal ---------------- */
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

/* ---------------- ambient particle field (hero) ---------------- */
(function particles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particlesArr;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }
  function makeParticles() {
    const count = Math.min(70, Math.floor((w * h) / 18000));
    particlesArr = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 0.4,
      speed: Math.random() * 0.3 + 0.05,
      drift: (Math.random() - 0.5) * 0.15,
      alpha: Math.random() * 0.5 + 0.1,
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    particlesArr.forEach(p => {
      p.y -= p.speed;
      p.x += p.drift;
      if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212,169,66,${p.alpha})`;
      ctx.fill();
    });
    if (!prefersReduced) requestAnimationFrame(draw);
  }
  resize();
  makeParticles();
  draw();
  window.addEventListener('resize', () => { resize(); makeParticles(); });
})();

/* ---------------- review carousel ---------------- */
(function reviewCarousel() {
  const track = document.getElementById('reviewTrack');
  if (!track) return;
  const cards = track.querySelectorAll('.review-card');
  const dotsWrap = document.getElementById('reviewDots');
  const prevBtn = document.getElementById('reviewPrev');
  const nextBtn = document.getElementById('reviewNext');
  let index = 0;

  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });
  const dots = dotsWrap.querySelectorAll('button');

  function goTo(i) {
    index = (i + cards.length) % cards.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, di) => d.classList.toggle('active', di === index));
  }
  prevBtn.addEventListener('click', () => goTo(index - 1));
  nextBtn.addEventListener('click', () => goTo(index + 1));

  let auto = setInterval(() => goTo(index + 1), 6000);
  [prevBtn, nextBtn, ...dots].forEach(el => el.addEventListener('click', () => {
    clearInterval(auto);
    auto = setInterval(() => goTo(index + 1), 6000);
  }));
})();

/* ---------------- forms: newsletter / preorder / contact ----------------
   Wired to submit via Formspree (https://formspree.io). Create a free
   account, create one form per use (or reuse one endpoint for all three),
   and paste the endpoint IDs into analytics-config.js under FORM_ENDPOINTS.
   Until you do, submissions fall back to a friendly on-page message and a
   mailto link so nothing is silently lost.
------------------------------------------------------------------------ */
function wireForm(formId, statusId, trackName) {
  const form = document.getElementById(formId);
  const status = document.getElementById(statusId);
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const endpoint = (window.FORM_ENDPOINTS || {})[form.dataset.form];
    const data = new FormData(form);
    status.classList.remove('error');

    if (!endpoint) {
      status.textContent = 'Form not connected yet — add a Formspree endpoint in analytics-config.js. For now, reach us directly at beachside11@cox.net.';
      status.classList.add('error');
      return;
    }

    status.textContent = 'Sending…';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      if (res.ok) {
        status.textContent = 'Thank you! You are all set.';
        form.reset();
        if (window.trackEvent) window.trackEvent(trackName);
      } else {
        status.textContent = 'Something went wrong. Please try again or email beachside11@cox.net.';
        status.classList.add('error');
      }
    } catch (err) {
      status.textContent = 'Network error. Please try again or email beachside11@cox.net.';
      status.classList.add('error');
    }
  });
}
wireForm('newsletterForm', 'newsletterStatus', 'newsletter_signup');
wireForm('preorderForm', 'preorderStatus', 'preorder_signup');
wireForm('contactForm', 'contactStatus', 'contact_submit');

/* ---------------- outbound click tracking ---------------- */
document.querySelectorAll('[data-track]').forEach(el => {
  el.addEventListener('click', () => {
    if (window.trackEvent) window.trackEvent(el.dataset.track);
  });
});
