const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');
const form = document.querySelector('.contact-form');
const formMessage = document.querySelector('.form-message');
const reveals = document.querySelectorAll('.reveal');
const counters = document.querySelectorAll('.count');
const testimonials = document.querySelectorAll('.testimonial');
const carouselButtons = document.querySelectorAll('.carousel-btn');
let testimonialIndex = 0;

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 12);
});

menuButton?.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  menu?.classList.toggle('open');
});

document.querySelectorAll('.menu a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    menu?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach((item) => observer.observe(item));

const animateCounter = (counter) => {
  const target = Number(counter.dataset.target);
  let current = 0;
  const increment = Math.max(1, Math.floor(target / 45));

  const tick = () => {
    current += increment;
    if (current >= target) {
      counter.textContent = `${target}%`;
      return;
    }
    counter.textContent = `${current}%`;
    requestAnimationFrame(tick);
  };

  tick();
};

const counterObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

counters.forEach((counter) => counterObserver.observe(counter));

const showTestimonial = (index) => {
  testimonials.forEach((item, i) => {
    item.classList.toggle('active', i === index);
  });
};

carouselButtons.forEach((button) => {
  button.addEventListener('click', () => {
    testimonialIndex += button.dataset.direction === 'next' ? 1 : -1;
    if (testimonialIndex < 0) testimonialIndex = testimonials.length - 1;
    if (testimonialIndex >= testimonials.length) testimonialIndex = 0;
    showTestimonial(testimonialIndex);
  });
});

setInterval(() => {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  showTestimonial(testimonialIndex);
}, 7000);

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const email = String(data.get('email') || '').trim();
  const company = String(data.get('company') || '').trim();

  if (!email || !company || !email.includes('@')) {
    formMessage.textContent = 'Please enter a valid work email and company name.';
    formMessage.style.color = '#9f2f2f';
    return;
  }

  formMessage.textContent = 'Thanks! Your AI assessment request is received. We will respond within one business day.';
  formMessage.style.color = '#136a56';
  form.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();
