// Bootstraps the page once DOM is ready, using window.SITE_CONFIG
document.addEventListener('DOMContentLoaded', () => {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  applyBranding(cfg.branding);
  initThemeToggle();
  renderHero(cfg.hero);
  renderGallery(cfg.gallery);
  renderEducation(cfg.education);
  renderExperience(cfg.experiences);
  wireContact(cfg.contact);
  wireSectionChips();
});

function applyBranding(branding) {
  if (branding?.useCarnegieVariant) {
    document.documentElement.style.setProperty('--banner', 'var(--carnegie-red)');
    document.documentElement.style.setProperty('--accent', 'var(--carnegie-red)');
    document.documentElement.style.setProperty('--accent-strong', 'var(--carnegie-red)');
  }
}

function initThemeToggle() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  const saved = localStorage.getItem('theme');
  if (saved) document.documentElement.setAttribute('data-theme', saved);
  btn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
}

function renderHero(hero = {}) {
  const heroSection = document.getElementById('hero');
  const heroName = document.getElementById('heroName');
  const heroSubtitle = document.getElementById('heroSubtitle');
  const heroBg = document.getElementById('heroBg');
  const portrait = document.getElementById('heroPortrait');
  const linkedin = document.getElementById('linkedinLink');
  const instagram = document.getElementById('instagramLink');
  const heroLinkedIn = document.getElementById('heroLinkedIn');
  const heroInstagram = document.getElementById('heroInstagram');

  if (heroName) heroName.textContent = hero.name || '';
  if (heroSubtitle) heroSubtitle.textContent = hero.subtitle || '';

  // Set hero background image on both the img element and the section itself
  if (heroBg && hero.backgroundImage) {
    heroBg.src = hero.backgroundImage;
    heroBg.alt = hero.subtitle || 'Hero background';
  }
  if (portrait) {
    if (hero.fullBodyImage) {
      portrait.src = hero.fullBodyImage;
      portrait.alt = hero.fullBodyAlt || hero.name || 'Portrait';
      portrait.parentElement.style.display = '';
    } else {
      portrait.parentElement.style.display = 'none';
    }
  }
  if (linkedin) linkedin.href = hero.links?.linkedin || '#';
  if (instagram) instagram.href = hero.links?.instagram || '#';
  if (heroLinkedIn) heroLinkedIn.href = hero.links?.linkedin || '#';
  if (heroInstagram) heroInstagram.href = hero.links?.instagram || '#';
}

function renderGallery(gallery = {}) {
  const galleryBg = document.getElementById('galleryBg');
  if (galleryBg && gallery.backgroundImage) {
    galleryBg.src = gallery.backgroundImage;
    galleryBg.alt = 'Gallery background';
  }

  const carousel = document.getElementById('carousel');
  if (!carousel || !Array.isArray(gallery.images)) return;

  const track = document.createElement('div');
  track.className = 'carousel-track';
  gallery.images.forEach((src, idx) => {
    const slide = document.createElement('div');
    slide.className = 'carousel-slide';
    slide.innerHTML = `<img src="${src}" alt="Showcase image ${idx + 1}">`;
    track.appendChild(slide);
  });
  carousel.innerHTML = '';
  carousel.appendChild(track);

  if (gallery.images.length > 1) {
    let current = 0;
    setInterval(() => {
      current = (current + 1) % gallery.images.length;
      track.style.transform = `translateX(-${current * 100}%)`;
    }, gallery.autoplayMs || 3000);
  }
}

function renderEducation(education = []) {
  const root = document.getElementById('educationList');
  if (!root) return;
  root.innerHTML = '';
  education.forEach((ed) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-header">
        ${ed.logo ? `<img class="logo" src="${ed.logo}" alt="${ed.institution} logo">` : '<div></div>'}
        <div>
          <div class="card-title">${ed.institution}</div>
          <div class="card-subtitle">${ed.degree} ${ed.gpa ? `<span class="badge">GPA ${ed.gpa}</span>` : ''}</div>
          <div class="card-subtitle">${ed.details || ''}</div>
          <div class="card-subtitle">${ed.dates || ''}</div>
        </div>
      </div>`;
    root.appendChild(card);
  });
}

function renderExperience(experiences = []) {
  const root = document.getElementById('experienceList');
  if (!root) return;
  root.innerHTML = '';
  experiences.forEach((xp) => {
    const card = document.createElement('article');
    card.className = 'card';
    const header = document.createElement('div');
    header.className = 'card-header';
    header.innerHTML = `
      ${xp.logo ? `<img class="logo" src="${xp.logo}" alt="${xp.company} logo">` : '<div></div>'}
      <div>
        <div class="card-title">${xp.company}</div>
        <div class="card-subtitle">${xp.location || ''}</div>
      </div>`;

    const roles = document.createElement('div');
    xp.roles?.forEach((r) => {
      const role = document.createElement('div');
      role.className = 'role';
      role.innerHTML = `
        <div class="role-title">${r.title}</div>
        <div class="role-dates">${r.dates || ''}</div>
        ${Array.isArray(r.bullets) ? `<ul>${r.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>` : ''}
      `;
      roles.appendChild(role);
    });

    card.appendChild(header);
    card.appendChild(roles);
    root.appendChild(card);
  });
}

function wireContact(contact = {}) {
  const emailLink = document.getElementById('contactEmail');
  const li = document.getElementById('contactLinkedIn');
  if (emailLink) {
    emailLink.textContent = contact.email || '';
    emailLink.href = contact.email ? `mailto:${contact.email}` : '#';
  }
  if (li) li.href = contact.linkedin || '#';
}

function wireSectionChips() {
  document.querySelectorAll('.chip[data-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.querySelector(btn.dataset.target);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}
