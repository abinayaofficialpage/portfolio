document.addEventListener('DOMContentLoaded', () => {
  const cursorGlow = document.getElementById('cursor-glow');
  if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });
  }

  const typingElement = document.getElementById('typing-text');
  const phrases = [
    'Full Stack Web Applications',
    'Responsive React.js Interfaces',
    'RESTful Node & Express APIs',
    'Structured MongoDB Schemas'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    if (!typingElement) return;
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentPhrase.length) {
      speed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      speed = 400;
    }

    setTimeout(typeLoop, speed);
  }

  typeLoop();

  const tiltCards = document.querySelectorAll('.tilt-card');
  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;

      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });

  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav__link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
      navToggle.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.innerHTML = '<i class="fas fa-bars"></i>';
      });
    });
  }

  const sections = document.querySelectorAll('section[id]');
  const backToTopBtn = document.getElementById('back-to-top');

  function onScroll() {
    const scrollY = window.scrollY + 150;

    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      const link = document.querySelector(`.nav__link[href="#${id}"]`);

      if (link) {
        if (scrollY >= top && scrollY < top + height) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      }
    });

    if (backToTopBtn) {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }
  }

  window.addEventListener('scroll', onScroll);

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const revealItems = document.querySelectorAll('.reveal-up, .reveal-scale');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry, idx) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, idx * 80);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }

  const certModal = document.getElementById('cert-modal');
  const certModalTitle = document.getElementById('cert-modal-title');
  const certModalMeta = document.getElementById('cert-modal-meta');
  const certModalPdf = document.getElementById('cert-modal-pdf');
  const certModalImg = document.getElementById('cert-modal-image');
  const certModalFallback = document.getElementById('cert-modal-fallback');
  const certMissingFilename = document.getElementById('cert-missing-filename');
  const certModalClose = document.getElementById('cert-modal-close');
  const certButtons = document.querySelectorAll('.btn-cert-view');

  function openCertModal(title, meta, fileSrc) {
    if (!certModal) return;
    certModalTitle.textContent = title;
    certModalMeta.textContent = meta;
    certMissingFilename.textContent = fileSrc;

    certModalFallback.hidden = true;
    certModalPdf.hidden = true;
    certModalImg.hidden = true;
    certModalPdf.src = '';
    certModalImg.src = '';

    const isPdf = /\.pdf(\?|#|$)/i.test(fileSrc);

    if (isPdf) {
      certModalPdf.hidden = false;
      certModalPdf.src = fileSrc;
    } else {
      certModalImg.hidden = false;
      certModalImg.src = fileSrc;
      certModalImg.onerror = () => {
        certModalImg.hidden = true;
        certModalFallback.hidden = false;
      };
    }

    certModal.classList.add('open');
    certModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCertModal() {
    if (!certModal) return;
    certModal.classList.remove('open');
    certModal.setAttribute('aria-hidden', 'true');
    certModalPdf.src = '';
    document.body.style.overflow = '';
  }

  certButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      openCertModal(
        btn.getAttribute('data-cert-title'),
        btn.getAttribute('data-cert-meta'),
        btn.getAttribute('data-cert-img')
      );
    });
  });

  if (certModalClose) {
    certModalClose.addEventListener('click', closeCertModal);
  }

  if (certModal) {
    certModal.addEventListener('click', (e) => {
      if (e.target === certModal) {
        closeCertModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && certModal && certModal.classList.contains('open')) {
      closeCertModal();
    }
  });

  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      ['name', 'email', 'subject', 'message'].forEach((id) => {
        document.getElementById(`${id}-error`).textContent = '';
      });
      formFeedback.textContent = '';
      formFeedback.className = 'form-feedback';

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();

      let valid = true;

      if (name.length < 2) {
        document.getElementById('name-error').textContent = 'Please enter your name.';
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById('email-error').textContent = 'Please enter a valid email.';
        valid = false;
      }
      if (subject.length < 3) {
        document.getElementById('subject-error').textContent = 'Please enter a subject.';
        valid = false;
      }
      if (message.length < 10) {
        document.getElementById('message-error').textContent = 'Message must be at least 10 characters.';
        valid = false;
      }

      if (valid) {
        formFeedback.textContent = `Thanks, ${name}! Your message passed validation. Connect Formspree or a Node.js backend to deliver real emails.`;
        formFeedback.classList.add('success');
        contactForm.reset();
      }
    });
  }
});
