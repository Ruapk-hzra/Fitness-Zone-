/* Main interactivity: mobile menu, theme, smooth scroll, forms, gallery lightbox, testimonials slider, back-to-top, fade-in */
document.addEventListener('DOMContentLoaded', () => {
  // elements
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');
  const themeToggle = document.getElementById('theme-toggle');
  const header = document.getElementById('header');
  const backToTop = document.getElementById('backToTop');
  const gallery = document.getElementById('gallery-grid') || document.getElementById('gallery');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.querySelector('.lb-img');
  const lbClose = document.querySelector('.lb-close');
  const lbNext = document.querySelector('.lb-next');
  const lbPrev = document.querySelector('.lb-prev');
  const slides = document.querySelectorAll('.testimonial');
  const slider = document.getElementById('testimonials-slider');

  // ========== MOBILE MENU ==========
  hamburger.addEventListener('click', () => {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!expanded));
    navLinks.classList.toggle('show');
  });

  // Close nav when link clicked
  document.querySelectorAll('.nav-link').forEach(a => {
    a.addEventListener('click', (e) => {
      document.querySelectorAll('.nav-link').forEach(x => x.classList.remove('active'));
      e.currentTarget.classList.add('active');
      navLinks.classList.remove('show');
      hamburger.setAttribute('aria-expanded', 'false');
      // smooth scroll handled below
    });
  });

  // ========== THEME TOGGLE ==========
  const savedTheme = localStorage.getItem('fz_theme');
  if (savedTheme === 'dark') document.body.classList.add('dark');
  themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('fz_theme', isDark ? 'dark' : 'light');
  });

  // ========== SMOOTH SCROLL WITH HEADER OFFSET ==========
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = header.offsetHeight + 14;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ========== HEADER SCROLL EFFECT & BACK TO TOP ==========
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
    backToTop.classList.toggle('show', window.scrollY > 500);
  });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // ========== SIGNUP FORM (hero) ==========
  document.getElementById('signup-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('trial-name').value.trim();
    const phone = document.getElementById('trial-phone').value.trim();
    const email = document.getElementById('trial-email').value.trim();
    if (!name || !phone || !email) return alert('Please fill name, phone and email.');
    // For demo: open mailto
    const subject = encodeURIComponent(`Free Trial - ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nEmail: ${email}`);
    window.location.href = `mailto:arnab.saha@fitnesszone.com?subject=${subject}&body=${body}`;
  });

  // ========== CONTACT FORM ==========
  document.getElementById('contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if (!name || !email || !message) return alert('Please complete required fields.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return alert('Enter a valid email.');
    // Simulate sending
    alert('Thank you! Your message was prepared. We will contact you soon.');
    e.target.reset();
  });

  // ========== SUBSCRIBE (mock) ==========
  document.getElementById('subscribe-button')?.addEventListener('click', () => {
    const email = prompt('Enter your email to subscribe to our newsletter:');
    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert('Thanks! Subscribed: ' + email);
    } else if (email) {
      alert('Please enter a valid email.');
    }
  });

  // ========== GALLERY LIGHTBOX ==========
  const galleryImgs = document.querySelectorAll('.gallery-grid img');
  let galleryIndex = 0;
  const imgArray = Array.from(galleryImgs).map(img => img.dataset.full || img.src);

  const openLightbox = (index) => {
    galleryIndex = index;
    lbImg.src = imgArray[galleryIndex];
    lightbox.classList.add('active'); lightbox.setAttribute('aria-hidden','false');
  };
  galleryImgs.forEach((img, i) => img.addEventListener('click', () => openLightbox(i)));

  lbClose.addEventListener('click', () => {
    lightbox.classList.remove('active'); lightbox.setAttribute('aria-hidden','true');
  });
  lbNext.addEventListener('click', () => openLightbox((galleryIndex + 1) % imgArray.length));
  lbPrev.addEventListener('click', () => openLightbox((galleryIndex - 1 + imgArray.length) % imgArray.length));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) { lightbox.classList.remove('active'); } });

  // keyboard
  document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('active')) {
      if (e.key === 'Escape') lbClose.click();
      if (e.key === 'ArrowRight') lbNext.click();
      if (e.key === 'ArrowLeft') lbPrev.click();
    }
  });

  // ========== TESTIMONIALS SLIDER (simple) ==========
  let testIndex = 0;
  const prevBtn = document.querySelector('.slide-btn.prev');
  const nextBtn = document.querySelector('.slide-btn.next');
  const showSlide = (idx) => {
    const width = slider.clientWidth;
    slider.style.transform = `translateX(-${idx * width}px)`;
  };
  const resizeObserver = new ResizeObserver(() => showSlide(testIndex));
  resizeObserver.observe(slider);

  prevBtn?.addEventListener('click', () => { testIndex = (testIndex - 1 + slides.length) % slides.length; showSlide(testIndex); });
  nextBtn?.addEventListener('click', () => { testIndex = (testIndex + 1) % slides.length; showSlide(testIndex); });

  // autoplay
  setInterval(() => { testIndex = (testIndex + 1) % slides.length; showSlide(testIndex); }, 6000);

  // ========== SCROLL FADE-IN (IntersectionObserver) ==========
  const faders = document.querySelectorAll('.scroll-fade-in');
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('visible');
        en.target.classList.add('is-visible');
        obs.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  faders.forEach(f => io.observe(f));

  // ========== Active nav highlight on scroll ==========
  const sections = document.querySelectorAll('section[id]');
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.id;
      const link = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (entry.isIntersecting) {
        document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active'));
        link?.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -40% 0px' });
  sections.forEach(s => navObserver.observe(s));

  // ========== footer year ==========
  document.getElementById('year').textContent = new Date().getFullYear();
});
