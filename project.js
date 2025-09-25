document.getElementById('year').textContent = new Date().getFullYear();
gsap.registerPlugin(ScrollTrigger);

// Parallax hero
gsap.to('.hero-bleed img', {
  scale: 1.1, yPercent: 8, ease: 'none',
  scrollTrigger: { trigger: '.hero-bleed', start: 'top top', end: 'bottom top', scrub: true }
});

// Reveal sections
gsap.utils.toArray('.reveal').forEach(el => {
  gsap.fromTo(el, {opacity:0, y:18}, {opacity:1, y:0, duration:.7, ease:'power2.out',
    scrollTrigger:{trigger:el, start:'top 85%', toggleActions:'play none none reverse'}});
});

// Count-up KPIs
gsap.utils.toArray('.kpi .num').forEach(el=>{
  const sign = el.textContent.strip?.startsWith('-') ? -1 : (el.textContent[0] == '-' ? -1 : 1);
  const end = parseInt(el.textContent.replace(/[^0-9]/g,''),10) || 0;
  gsap.fromTo(el, {textContent: 0}, {
    textContent: end,
    duration: 1.2,
    ease: 'power1.out',
    snap: {textContent: 1},
    scrollTrigger: { trigger: el, start: 'top 90%' },
    onUpdate: () => el.textContent = (sign<0?'-':'+') + Math.round(el.textContent)
  });
});
