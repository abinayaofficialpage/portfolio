document.addEventListener('DOMContentLoaded', () => {
  const greetEl = document.getElementById('type-greeting');
  const roleEl = document.getElementById('type-role');
  const bioEl = document.getElementById('type-bio');

  const greetText = "Hi, I'm Abinaya R";
  const bioText =
    "I design and build clean MERN Stack applications, smooth user interfaces, and reliable REST APIs — while actively delivering complete final-year academic projects for college students.";

  const roles = [
    'Full Stack MERN Developer',
    'Frontend & React.js Builder',
    'Final-Year Student Project Developer'
  ];

  function typeText(el, text, speed, callback) {
    let i = 0;
    el.textContent = '';
    function step() {
      if (i < text.length) {
        el.textContent += text.charAt(i);
        i++;
        setTimeout(step, speed);
      } else if (callback) {
        callback();
      }
    }
    step();
  }

  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function loopRoles() {
    const current = roles[roleIdx];
    roleEl.textContent = deleting
      ? current.substring(0, charIdx - 1)
      : current.substring(0, charIdx + 1);
    charIdx = deleting ? charIdx - 1 : charIdx + 1;

    let delay = deleting ? 40 : 75;
    if (!deleting && charIdx === current.length) {
      delay = 1600;
      deleting = true;
    } else if (deleting && charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 350;
    }
    setTimeout(loopRoles, delay);
  }

  typeText(greetEl, greetText, 65, () => {
    loopRoles();
    typeText(bioEl, bioText, 18);
  });

  const animatedEls = document.querySelectorAll('.jump-in, .slide-left, .slide-right');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    },
    { threshold: 0.14 }
  );
  animatedEls.forEach((el) => observer.observe(el));

  const progress = document.getElementById('scroll-progress');
  const topBtn = document.getElementById('top-btn');
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${(window.scrollY / docHeight) * 100}%`;

    topBtn.classList.toggle('show', window.scrollY > 400);

    const pos = window.scrollY + 160;
    sections.forEach((sec) => {
      if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
        navAnchors.forEach((a) => a.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  });

  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const menuBtn = document.getElementById('menu-btn');
  const navLinks = document.getElementById('nav-links');
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navAnchors.forEach((a) => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  const modal = document.getElementById('cert-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalMeta = document.getElementById('modal-meta');
  const modalPdf = document.getElementById('modal-pdf');
  const modalImg = document.getElementById('modal-img');
  const modalFallback = document.getElementById('modal-fallback');
  const missingFile = document.getElementById('missing-file');

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    modalPdf.src = '';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.cert-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const file = btn.getAttribute('data-file');
      modalTitle.textContent = btn.getAttribute('data-title');
      modalMeta.textContent = btn.getAttribute('data-meta');
      missingFile.textContent = file;

      modalFallback.hidden = true;
      modalPdf.hidden = true;
      modalImg.hidden = true;

      if (/\.pdf$/i.test(file)) {
        modalPdf.hidden = false;
        modalPdf.src = file;
      } else {
        modalImg.hidden = false;
        modalImg.src = file;
        modalImg.onerror = () => {
          modalImg.hidden = true;
          modalFallback.hidden = false;
        };
      }

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  document.getElementById('modal-close').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    ['name', 'email', 'subject', 'message'].forEach((id) => {
      document.getElementById(`${id}-err`).textContent = '';
    });
    feedback.textContent = '';

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    let ok = true;
    if (name.length < 2) { document.getElementById('name-err').textContent = 'Enter your name.'; ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { document.getElementById('email-err').textContent = 'Enter a valid email.'; ok = false; }
    if (subject.length < 3) { document.getElementById('subject-err').textContent = 'Enter a topic.'; ok = false; }
    if (message.length < 10) { document.getElementById('message-err').textContent = 'Write at least 10 characters.'; ok = false; }

    if (ok) {
      feedback.textContent = `Thanks ${name}! Your message is ready — connect Formspree to receive emails directly.`;
      form.reset();
    }
  });
});
