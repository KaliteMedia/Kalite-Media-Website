// Kalite Media site scripts

// ---------------------------------------------------------------------------
// Portfolio galleries. To add an image: put the file in /images and add a line
// here. `caption` is optional and shows under the image.
// ---------------------------------------------------------------------------
const GALLERIES = {
  print: {
    title: 'Print & Graphic Design',
    slides: [
      { src: 'images/print-design.webp', alt: 'Casa Sea La Vie business cards in pink and teal', caption: 'Business cards for Casa Sea La Vie, a vacation rental' },
      { src: 'images/hoh-brochure-outside.webp', alt: 'Outside panels of the Horses of Hope tri-fold brochure', caption: 'Horses of Hope tri-fold brochure (outside)' },
      { src: 'images/hoh-brochure-inside.webp', alt: 'Inside panels of the Horses of Hope brochure listing services and benefits', caption: 'Horses of Hope tri-fold brochure (inside)' },
      { src: 'images/hoh-gala-program.webp', alt: 'Gala de Esperanza event program in navy and gold', caption: 'Gala program for Horses of Hope' },
      { src: 'images/hoh-shirt.webp', alt: 'White t-shirt with a Horses of Hope, Isabela PR sunset logo', caption: 'Event shirt for Horses of Hope' },
    ],
  },
  website: {
    title: 'Website Design',
    slides: [
      {
        type: 'site', // shows a scrollable browser window
        src: 'images/ugc-portfolio-full.webp',
        url: 'laurakateugc.my.canva.site',
        alt: 'Full-page view of a Canva portfolio website for UGC creator Laura Kate Womack, with about, portfolio, brands, services, and contact sections',
        caption: 'Canva Portfolio Website for UGC Creator',
        description: 'A portfolio site for Laura Kate Womack, a UGC creator, built to show brands who she is, the content she makes, and who she has worked with, with a clear path to get in touch.',
      },
    ],
  },
  branding: {
    title: 'Branding',
    slides: [
      { src: 'images/branding-living-simplified.webp', alt: 'Living Simplified brand board with logo, Raleway and Nunito fonts, and a soft blue and gray palette', caption: 'Living Simplified brand board' },
      { src: 'images/branding-muslimah-meadows.webp', alt: 'Muslimah Meadows brand board with a dark green logo, serif fonts, and an earthy green palette', caption: 'Muslimah Meadows brand board' },
      { src: 'images/branding-kalite-media.webp', alt: 'Kalite Media brand board with the orange moon logo, Yeseva One and Josefin Sans fonts, and the brand palette', caption: 'Kalite Media brand board' },
    ],
  },
};

document.addEventListener('DOMContentLoaded', () => {
  // Footer year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // ---------------- Mobile menu ----------------
  const menuButton = document.getElementById('menuButton');
  const mobileMenu = document.getElementById('mobileMenu');
  const setMenu = (open) => {
    mobileMenu.classList.toggle('hidden', !open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    menuButton.querySelector('use').setAttribute('href', open ? '#i-x' : '#i-menu');
  };
  menuButton.addEventListener('click', () => setMenu(mobileMenu.classList.contains('hidden')));
  mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));

  // ---------------- Service cards ----------------
  document.querySelectorAll('.service-card').forEach((card) => {
    const button = card.querySelector('button');
    button.addEventListener('click', () => {
      const open = card.classList.toggle('open');
      button.setAttribute('aria-expanded', String(open));
    });
  });

  // ---------------- Testimonials ----------------
  const slides = [...document.querySelectorAll('.testimonial-slide')];
  const dots = [...document.querySelectorAll('.dot')];
  let current = 0;
  let timer;
  const showSlide = (i) => {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (i + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  };
  const restart = () => { clearInterval(timer); timer = setInterval(() => showSlide(current + 1), 5000); };
  document.getElementById('nextTestimonial').addEventListener('click', () => { showSlide(current + 1); restart(); });
  document.getElementById('prevTestimonial').addEventListener('click', () => { showSlide(current - 1); restart(); });
  dots.forEach((dot) => dot.addEventListener('click', () => { showSlide(Number(dot.dataset.slide)); restart(); }));
  restart();

  // ---------------- Portfolio gallery pop-up ----------------
  const modal = document.getElementById('portfolioModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalImage = document.getElementById('modalImage');
  const modalCaption = document.getElementById('modalCaption');
  const modalDesc = document.getElementById('modalDesc');
  const modalSite = document.getElementById('modalSite');
  const modalSiteImage = document.getElementById('modalSiteImage');
  const modalSiteUrl = document.getElementById('modalSiteUrl');
  const viewport = document.getElementById('modalSiteViewport');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let autoScroll = null;
  const stopAutoScroll = () => { if (autoScroll) { cancelAnimationFrame(autoScroll); autoScroll = null; } };
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((evt) => viewport.addEventListener(evt, stopAutoScroll, { passive: true }));
  // Gently scroll the website preview so visitors see there is more below
  const startAutoScroll = () => {
    stopAutoScroll();
    viewport.scrollTop = 0;
    if (reduceMotion) return;
    let last = null;
    let pos = 0;
    const step = (t) => {
      if (last === null) last = t;
      pos += (t - last) * 0.06; // pixels per millisecond
      last = t;
      viewport.scrollTop = pos;
      if (pos < viewport.scrollHeight - viewport.clientHeight) autoScroll = requestAnimationFrame(step);
      else autoScroll = null;
    };
    setTimeout(() => { if (!modal.classList.contains('hidden')) autoScroll = requestAnimationFrame(step); }, 900);
  };
  const modalNav = document.getElementById('modalNav');
  const modalDots = document.getElementById('modalDots');
  const closeButton = document.getElementById('closeModal');
  let gallery = null;
  let index = 0;
  let lastFocus = null;

  const render = () => {
    const slide = gallery.slides[index];
    const isSite = slide.type === 'site';
    modalImage.classList.toggle('hidden', isSite);
    modalSite.classList.toggle('hidden', !isSite);
    stopAutoScroll();
    if (isSite) {
      modalImage.src = '';
      modalSiteImage.src = slide.src;
      modalSiteImage.alt = slide.alt;
      modalSiteUrl.textContent = slide.url || '';
      startAutoScroll();
    } else {
      modalImage.src = slide.src;
      modalImage.alt = slide.alt;
    }
    modalCaption.textContent = slide.caption || '';
    modalCaption.classList.toggle('hidden', !slide.caption);
    modalDesc.textContent = slide.description || '';
    modalDesc.classList.toggle('hidden', !slide.description);
    modalDots.querySelectorAll('button').forEach((d, i) => {
      d.classList.toggle('bg-ink', i === index);
      d.classList.toggle('bg-ink/30', i !== index);
      d.setAttribute('aria-current', i === index ? 'true' : 'false');
    });
  };
  const go = (i) => { index = (i + gallery.slides.length) % gallery.slides.length; render(); };

  const openGallery = (key, trigger) => {
    gallery = GALLERIES[key];
    if (!gallery) return;
    index = 0;
    lastFocus = trigger;
    modalTitle.textContent = gallery.title;
    const multiple = gallery.slides.length > 1;
    modalNav.classList.toggle('hidden', !multiple);
    modalDots.innerHTML = '';
    if (multiple) {
      gallery.slides.forEach((_, i) => {
        const d = document.createElement('button');
        d.type = 'button';
        d.className = 'h-2.5 w-2.5 rounded-full transition bg-ink/30 focus-ring';
        d.setAttribute('aria-label', `Show image ${i + 1} of ${gallery.slides.length}`);
        d.addEventListener('click', () => go(i));
        modalDots.appendChild(d);
      });
    }
    render();
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    closeButton.focus();
  };

  const closeGallery = () => {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    modalImage.src = '';
    stopAutoScroll();
    if (lastFocus) lastFocus.focus();
  };

  document.querySelectorAll('[data-gallery]').forEach((card) => {
    card.addEventListener('click', () => openGallery(card.dataset.gallery, card));
  });
  document.getElementById('modalPrev').addEventListener('click', () => go(index - 1));
  document.getElementById('modalNext').addEventListener('click', () => go(index + 1));
  closeButton.addEventListener('click', closeGallery);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeGallery(); });

  document.addEventListener('keydown', (e) => {
    if (modal.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeGallery();
    else if (e.key === 'ArrowLeft' && gallery.slides.length > 1) go(index - 1);
    else if (e.key === 'ArrowRight' && gallery.slides.length > 1) go(index + 1);
    else if (e.key === 'Tab') {
      // Keep keyboard focus inside the pop-up while it is open
      const focusable = [...modal.querySelectorAll('button')].filter((el) => el.offsetParent !== null);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // ---------------- Contact form ----------------
  // See the CONTACT FORM SETUP note in index.html.
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const CONTACT_EMAIL = 'kalitemediagroup@gmail.com';
  const setStatus = (msg, ok) => {
    status.textContent = msg;
    status.style.color = ok ? '#2f7a4b' : '#b3261e';
  };

  // Pre-fill the form when someone arrives from The Vibe Check or The Batch Plan
  const params = new URLSearchParams(window.location.search);
  if (params.get('msg')) {
    form.querySelector('#project').value = params.get('msg');
    form.querySelector('#help').value = 'Social Media Management';
    const subj = form.querySelector('input[name="_subject"]');
    if (subj && params.get('from')) subj.value += ' (via ' + params.get('from') + ')';
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const data = new FormData(form);
    if (data.get('website')) return; // spam bot filled the hidden field

    const endpoint = form.getAttribute('action');
    const button = form.querySelector('button[type="submit"]');

    if (!endpoint) {
      // No form service connected yet: open the visitor's email app instead.
      const body = [
        `Name: ${data.get('name')}`,
        `Email: ${data.get('email')}`,
        `Business: ${data.get('business') || 'N/A'}`,
        `Needs help with: ${data.get('service')}`,
        '',
        data.get('message'),
      ].join('\n');
      const subject = `New inquiry: ${data.get('service')}`;
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus(`Your email app should open with your message ready to send. If it doesn't, email us at ${CONTACT_EMAIL}.`, true);
      return;
    }

    button.disabled = true;
    button.textContent = 'Sending...';
    try {
      const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      setStatus("Thanks! Your message is on its way. We'll be in touch soon.", true);
    } catch (err) {
      setStatus(`Something went wrong sending your message. Please email us at ${CONTACT_EMAIL}.`, false);
    } finally {
      button.disabled = false;
      button.textContent = 'Send It Over';
    }
  });
});
