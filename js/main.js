// Mobile nav toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navCta = document.querySelector('.nav-cta');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    if (navCta) navCta.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      if (navCta) navCta.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

// FAQ accordion
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const answer = btn.nextElementSibling;
    const isOpen = btn.classList.contains('active');

    document.querySelectorAll('.faq-question').forEach(q => {
      q.classList.remove('active');
      q.setAttribute('aria-expanded', 'false');
      const a = q.nextElementSibling;
      if (a) a.style.maxHeight = null;
    });

    if (!isOpen) {
      btn.classList.add('active');
      btn.setAttribute('aria-expanded', 'true');
      if (answer) answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

// Nav scroll shadow
const nav = document.querySelector('nav');
if (nav) {
  const onScroll = () => {
    nav.style.boxShadow = window.scrollY > 10
      ? '0 2px 20px rgba(0,0,0,0.45)'
      : '0 2px 10px rgba(0,0,0,0.3)';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}
