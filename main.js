'use strict';

/* Portfolio site for Mohamed Ahmed Esmat.
   Vanilla JavaScript: theme switch, mobile navigation, scroll reveals,
   project cards rendered from data, and a validated contact form. */

const THEME_KEY = 'portfolio.theme';
const EMAIL = 'esmat6701@gmail.com';

const PROJECTS = [
  {
    name: 'Algo Lab',
    badge: 'Algorithms',
    description:
      'Six sorting algorithms and four pathfinding algorithms recorded as primitive operations and replayed on a canvas. Step forward and back through a run, change the speed, and compare the measured comparison counts against the textbook complexity.',
    tags: ['JavaScript', 'Canvas', 'Generators', 'Algorithms'],
    repo: 'https://github.com/mohamed-esmat-soliman/algo-lab',
    live: 'https://mohamed-esmat-soliman.github.io/algo-lab/'
  },
  {
    name: 'Data Lens',
    badge: 'Data',
    description:
      'Drop a CSV and get column types, missing values, duplicates, outliers, correlations and charts, all parsed and computed in the browser. It copes with currency strings, percent values, three date formats in one column and labels that differ only in capitalisation.',
    tags: ['JavaScript', 'CSV parsing', 'Canvas', 'Statistics'],
    repo: 'https://github.com/mohamed-esmat-soliman/data-lens',
    live: 'https://mohamed-esmat-soliman.github.io/data-lens/'
  },
  {
    name: 'Field Notes',
    badge: 'PWA',
    description:
      'An installable, offline-first notebook: notes in IndexedDB, the app shell in a service-worker cache, an install prompt, an honest update flow and JSON export. It opens and edits with the network switched off.',
    tags: ['PWA', 'Service worker', 'IndexedDB', 'Offline'],
    repo: 'https://github.com/mohamed-esmat-soliman/field-notes',
    live: 'https://mohamed-esmat-soliman.github.io/field-notes/'
  },
  {
    name: 'Pulse',
    badge: 'Front-end',
    description:
      'A personal finance dashboard: add income and expenses, filter the list, and see spending split by category in a canvas donut chart, with monthly budgets and CSV export.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Canvas', 'localStorage'],
    repo: 'https://github.com/mohamed-esmat-soliman/pulse-dashboard',
    live: 'https://mohamed-esmat-soliman.github.io/pulse-dashboard/'
  },
  {
    name: 'This portfolio',
    badge: 'Front-end',
    description:
      'The site you are reading. Responsive layout, a light and dark theme that remembers your choice, scroll-reveal sections and a contact form with client-side validation.',
    tags: ['HTML', 'CSS', 'JavaScript', 'IntersectionObserver'],
    repo: 'https://github.com/mohamed-esmat-soliman/nova-portfolio',
    live: 'https://mohamed-esmat-soliman.github.io/nova-portfolio/'
  },
  {
    name: 'Todo web app',
    badge: 'Practice',
    description:
      'A small task list that keeps items in localStorage: add, complete and delete tasks, with the list rebuilt from the DOM on every change.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/mohamed-esmat-soliman/todo-web-app'
  },
  {
    name: 'Data analysis with Python',
    badge: 'Data',
    description:
      'A Jupyter notebook that loads a 244-row dataset with pandas, cleans it and draws summary charts with matplotlib.',
    tags: ['Python', 'pandas', 'matplotlib', 'Jupyter'],
    repo: 'https://github.com/mohamed-esmat-soliman/data-analysis-python'
  },
  {
    name: 'C++ library system',
    badge: 'OOP',
    description:
      'A console library manager built while studying object-oriented design: abstract classes, smart pointers, exceptions and file input and output.',
    tags: ['C++', 'OOP', 'File I/O'],
    repo: 'https://github.com/mohamed-esmat-soliman/cpp-library-system'
  }
];

const SKILLS = [
  {
    title: 'Front-end',
    items: [
      ['HTML', 'semantic markup'],
      ['CSS', 'Grid, Flexbox, responsive'],
      ['JavaScript', 'DOM, events, fetch basics'],
      ['Accessibility', 'labels, focus, ARIA basics']
    ]
  },
  {
    title: 'Programming',
    items: [
      ['C++', 'OOP, classes, STL basics'],
      ['Python', 'scripts and data work'],
      ['Git', 'commits, branches, GitHub']
    ]
  },
  {
    title: 'Data and design',
    items: [
      ['Excel', 'analysis and formulas'],
      ['pandas', 'loading and cleaning data'],
      ['Adobe Animate', '2D animation']
    ]
  }
];

const byId = (id) => document.getElementById(id);

/* ---------- theme ---------- */

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const toggle = byId('theme-toggle');
  if (toggle) {
    toggle.textContent = theme === 'dark' ? '\u263E' : '\u2600';
    toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    /* the theme still applies for this visit if storage is blocked */
  }
}

/* ---------- rendering ---------- */

function renderProjects() {
  const grid = byId('project-grid');
  if (!grid) return;

  PROJECTS.forEach((project, index) => {
    const card = document.createElement('article');
    card.className = 'card';

    const top = document.createElement('div');
    top.className = 'card__top';

    const number = document.createElement('span');
    number.className = 'card__index';
    number.textContent = String(index + 1).padStart(2, '0');

    const badge = document.createElement('span');
    badge.className = 'card__badge';
    badge.textContent = project.badge;

    top.append(number, badge);

    const title = document.createElement('h3');
    title.textContent = project.name;

    const text = document.createElement('p');
    text.textContent = project.description;

    const tags = document.createElement('ul');
    tags.className = 'tags';
    project.tags.forEach((tag) => {
      const item = document.createElement('li');
      item.textContent = tag;
      tags.append(item);
    });

    const links = document.createElement('div');
    links.className = 'card__links';

    if (project.live) {
      const live = document.createElement('a');
      live.href = project.live;
      live.target = '_blank';
      live.rel = 'noopener';
      live.textContent = 'Live site';
      links.append(live);
    }

    const repo = document.createElement('a');
    repo.href = project.repo;
    repo.target = '_blank';
    repo.rel = 'noopener';
    repo.textContent = 'Source';
    links.append(repo);

    card.append(top, title, text, tags, links);
    grid.append(card);
  });
}

function renderSkills() {
  const list = byId('skill-list');
  if (!list) return;

  SKILLS.forEach((group) => {
    const block = document.createElement('div');
    block.className = 'skill-group';

    const heading = document.createElement('h3');
    heading.textContent = group.title;

    const items = document.createElement('ul');
    group.items.forEach(([name, note]) => {
      const row = document.createElement('li');
      const label = document.createElement('strong');
      label.textContent = name;
      const detail = document.createElement('span');
      detail.textContent = note;
      row.append(label, detail);
      items.append(row);
    });

    block.append(heading, items);
    list.append(block);
  });
}

/* ---------- interactions ---------- */

function setupTheme() {
  let stored = null;
  try {
    stored = localStorage.getItem(THEME_KEY);
  } catch (error) {
    stored = null;
  }
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  applyTheme(stored || (prefersLight ? 'light' : 'dark'));

  const toggle = byId('theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }
}

function setupNav() {
  const toggle = byId('nav-toggle');
  const nav = byId('nav');
  const header = document.querySelector('.site-header');
  if (!toggle || !nav) return;

  const close = () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  };

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });

  const onScroll = () => {
    if (header) header.classList.toggle('is-stuck', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function setupReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((target) => target.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );

  targets.forEach((target) => observer.observe(target));
}

function setupActiveLinks() {
  const links = Array.from(document.querySelectorAll('.nav a'));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (!sections.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

function setupContactForm() {
  const form = byId('contact-form');
  if (!form) return;

  const error = byId('form-error');
  const success = byId('form-success');

  const fail = (message) => {
    error.textContent = message;
    error.hidden = false;
    success.hidden = true;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();

    if (name.length < 2) return fail('Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fail('That email address does not look right.');
    if (message.length < 10) return fail('Please write at least a sentence so I can reply properly.');

    error.hidden = true;

    const subject = encodeURIComponent('Message from ' + name + ' via your portfolio');
    const body = encodeURIComponent(message + '\n\n' + name + '\n' + email);
    window.location.href = 'mailto:' + EMAIL + '?subject=' + subject + '&body=' + body;

    success.hidden = false;
    form.reset();
  });
}

function setupYear() {
  const year = byId('year');
  if (year) year.textContent = String(new Date().getFullYear());
}

function init() {
  renderProjects();
  renderSkills();
  setupTheme();
  setupNav();
  setupReveal();
  setupActiveLinks();
  setupContactForm();
  setupYear();
}

document.addEventListener('DOMContentLoaded', init);

