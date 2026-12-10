document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Fluid Island Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  const toggleMenu = (forceClose = false) => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    const nextState = forceClose ? false : !isExpanded;
    menuToggle.setAttribute('aria-expanded', String(nextState));
    mobileMenu.classList.toggle('is-open', nextState);
    document.body.style.overflow = nextState ? 'hidden' : '';
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => toggleMenu());
    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => toggleMenu(true));
    });
  }

  // 2. IntersectionObserver Scroll Reveals
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // 3. Event Category Filter Pills
  const filterPills = document.querySelectorAll('.filter-pill');
  const eventCards = document.querySelectorAll('.event-card');

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.dataset.filter;

      filterPills.forEach((p) => {
        p.classList.remove('bg-[#173B70]', 'text-white', 'active');
        p.classList.add('bg-white', 'text-[#173B70]', 'ring-1', 'ring-[#173B70]/15');
      });
      pill.classList.add('bg-[#173B70]', 'text-white', 'active');
      pill.classList.remove('bg-white', 'text-[#173B70]', 'ring-1', 'ring-[#173B70]/15');

      eventCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.display = match ? '' : 'none';
      });
    });
  });

  // 4. Event Photograph Lightbox Modal
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxDate = document.getElementById('lightboxDate');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxClose = document.getElementById('lightboxClose');
  const triggers = document.querySelectorAll('.event-photo-trigger');

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      lightboxImg.src = btn.dataset.img;
      lightboxImg.alt = btn.dataset.title;
      lightboxDate.textContent = btn.dataset.date;
      lightboxTitle.textContent = btn.dataset.title;
      lightboxDesc.textContent = btn.dataset.desc;
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });
});
