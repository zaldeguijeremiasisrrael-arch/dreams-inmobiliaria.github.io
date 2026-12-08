
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('menuToggle');
  if (toggle && nav) toggle.addEventListener('click', () => nav.classList.toggle('open'));
  document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => nav?.classList.remove('open')));


  document.querySelectorAll('.property-card[data-detail-url]').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', event => {
      if (event.target.closest('a')) return;
      window.location.href = card.dataset.detailUrl;
    });
    card.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        window.location.href = card.dataset.detailUrl;
      }
    });
  });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (window.gsap && window.ScrollTrigger && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);
    const intro = gsap.timeline({defaults:{ease:'power3.out'}});
    intro.from('.nav', {y:-24, opacity:0, duration:.7})
      .from('.hero-kicker', {y:18, opacity:0, duration:.55}, '-=.25')
      .from('.hero-title', {y:38, opacity:0, duration:.9}, '-=.22')
      .from('.hero-desc', {y:18, opacity:0, duration:.7}, '-=.45')
      .from('.hero-stats', {y:20, opacity:0, duration:.65}, '-=.5')
      .from('.search-panel', {y:35, opacity:0, duration:.8}, '-=.35')
      .from('.hero-bg', {scale:1.12, duration:2.2, ease:'power2.out'}, 0);

    gsap.utils.toArray('.reveal').forEach(el => gsap.to(el, {
      opacity:1, y:0, duration:.9, ease:'power3.out',
      scrollTrigger:{trigger:el, start:'top 88%', once:true}
    }));
    gsap.utils.toArray('[data-parallax]').forEach(el => {
      const amount = parseFloat(el.dataset.parallax || '.05');
      gsap.to(el, {yPercent:amount * -100, ease:'none',
        scrollTrigger:{trigger:el.closest('section') || el, start:'top bottom', end:'bottom top', scrub:1.2}});
    });
    if (document.querySelector('.hero-bg')) gsap.to('.hero-bg', {
      yPercent:12, ease:'none',
      scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:1.1}
    });
  } else {
    document.querySelectorAll('.reveal').forEach(el => {el.style.opacity=1;el.style.transform='none';});
  }
});
