const skills = [
  { name: 'HTML', level: 95 },
  { name: 'CSS', level: 93 },
  { name: 'Bootstrap', level: 90 },
  { name: 'PHP', level: 84 },
  { name: 'Photoshop', level: 80 },
];

const categoryLabels = { web: 'Web Design', graphic: 'Graphic Design', photo: 'Photography' };

const projects = [
  { title: 'Agency Landing', category: 'web', image: './images/work-web-1.png', alt: 'Dark agency landing page with team section' },
  { title: 'Music Company', category: 'web', image: './images/work-web-2.png', alt: 'Music company website with black hero banner' },
  { title: 'Sneaker Store', category: 'web', image: './images/work-web-3.png', alt: 'Minimal grey fashion e-commerce site' },
  { title: 'Katoot Tags', category: 'graphic', image: './images/work-graphic-1.png', alt: 'Kraft hang tags with a script logo' },
  { title: 'Freesia Handmade', category: 'graphic', image: './images/work-graphic-2.png', alt: 'Shopping bag with Freesia Handmade floral logo' },
  { title: 'Vector Portrait', category: 'graphic', image: './images/work-graphic-3.png', alt: 'Framed vector portrait surrounded by flowers' },
  { title: 'Old Facade', category: 'photo', image: './images/work-photo-1.png', alt: 'Black and white photo of a historic building facade' },
  { title: 'Corniche', category: 'photo', image: './images/work-photo-2.png', alt: 'Black and white photo of a seaside corniche' },
  { title: 'Lantern Alley', category: 'photo', image: './images/work-photo-3.png', alt: 'Black and white photo of a narrow stone alley with a lantern' },
];

const links = [
  { label: 'Phone / WhatsApp', value: '+20 1123674929', href: 'https://wa.me/201123674929' },
  { label: 'LinkedIn', value: 'Eslam kamar', href: 'https://www.linkedin.com/' },
  { label: 'GitHub', value: 'Weam-Waheed2', href: 'https://github.com/Weam-Waheed2' },
  { label: 'Behance / Upwork', value: 'Eslam kamar', href: 'https://www.upwork.com/' },
  { label: 'Instagram', value: '@we2o_w', href: 'https://www.instagram.com/' },
];

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Typed role */
(function typedRole() {
  const el = document.getElementById('typed');
  if (!el || reduceMotion) return;
  const roles = ['Designer', 'Developer', 'Photographer'];
  let roleIndex = 0;
  let length = roles[0].length;
  let deleting = false;

  function tick() {
    const word = roles[roleIndex];
    let delay = deleting ? 60 : 110;

    if (!deleting && length === word.length) {
      deleting = true;
      delay = 1800;
    } else if (deleting && length === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 300;
    } else {
      length += deleting ? -1 : 1;
    }

    el.textContent = roles[roleIndex].slice(0, length);
    setTimeout(tick, delay);
  }

  setTimeout(tick, 1800);
})();

/* Skills */
(function renderSkills() {
  const list = document.querySelector('.skills');
  list.innerHTML = skills
    .map(
      (s) => `
      <li class="skill">
        <div class="skill-row">
          <span class="skill-name">${s.name}</span>
          <span class="skill-level">${s.level}%</span>
        </div>
        <div class="skill-track" role="progressbar" aria-label="${s.name}" aria-valuenow="${s.level}" aria-valuemin="0" aria-valuemax="100">
          <div class="skill-bar" data-level="${s.level}"></div>
        </div>
      </li>`
    )
    .join('');

  const bars = list.querySelectorAll('.skill-bar');
  const fill = () => bars.forEach((bar) => (bar.style.width = bar.dataset.level + '%'));

  if (!('IntersectionObserver' in window)) return fill();
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        fill();
        observer.disconnect();
      }
    },
    { threshold: 0.3 }
  );
  observer.observe(list);
})();

/* Portfolio filter */
(function portfolio() {
  const list = document.querySelector('.projects');
  const buttons = document.querySelectorAll('.filter');

  function render(filter) {
    const visible = filter === 'all' ? projects : projects.filter((p) => p.category === filter);
    list.innerHTML = visible
      .map(
        (p) => `
        <li class="project">
          <figure>
            <div class="project-media">
              <img src="${p.image}" alt="${p.alt}" loading="lazy" width="600" height="600" />
            </div>
            <figcaption>
              <span class="project-title">${p.title}</span>
              <span class="project-cat">${categoryLabels[p.category]}</span>
            </figcaption>
          </figure>
        </li>`
      )
      .join('');
  }

  buttons.forEach((btn) =>
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      render(btn.dataset.filter);
    })
  );

  render('all');
})();

/* Contact links */
(function renderLinks() {
  document.querySelector('.links').innerHTML = links
    .map(
      (l) => `
      <li>
        <a class="link" href="${l.href}" target="_blank" rel="noopener noreferrer">
          <span class="link-text">
            <span class="link-label">${l.label}</span>
            <span class="link-value">${l.value}</span>
          </span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>
        </a>
      </li>`
    )
    .join('');
})();

/* Mobile menu */
(function mobileMenu() {
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('mobile-nav');

  function setOpen(open) {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.hidden = !open;
  }

  btn.addEventListener('click', () => setOpen(nav.hidden));
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
})();

/* Active nav link on scroll */
(function activeNav() {
  const navLinks = document.querySelectorAll('[data-nav]');
  const setActive = (id) =>
    navLinks.forEach((a) => {
      const isActive = a.dataset.nav === id;
      a.classList.toggle('active', isActive);
      if (isActive) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });

  setActive('home');
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
    { rootMargin: '-45% 0px -50% 0px' }
  );
  ['home', 'about', 'services', 'work', 'contact'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
})();

document.getElementById('year').textContent = new Date().getFullYear();
