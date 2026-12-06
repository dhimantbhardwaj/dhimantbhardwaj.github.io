const year = document.getElementById('year');
year.textContent = new Date().getFullYear();

const header = document.querySelector('.site-header');
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-navigation');
const compactLayout = window.matchMedia('(max-width: 820px)');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close menu' : 'Menu';
  navigation.hidden = compactLayout.matches && !open;
}

function syncLayout() {
  if (compactLayout.matches) {
    menu.hidden = false;
    if (navigation.contains(document.activeElement)) menu.focus();
    setMenu(false);
  } else {
    setMenu(false);
    if (document.activeElement === menu) navigation.querySelector('a').focus();
    menu.hidden = true;
  }
}

function menuIsOpen() {
  return menu.getAttribute('aria-expanded') === 'true';
}

menu.addEventListener('click', () => setMenu(!menuIsOpen()));

navigation.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link || !menuIsOpen()) return;

  if (link.hash && link.getAttribute('href').startsWith('#')) {
    const heading = document.getElementById(link.hash.slice(1))?.querySelector('h2');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      requestAnimationFrame(() => heading.focus({ preventScroll: true }));
    }
  } else if (navigation.contains(document.activeElement)) {
    menu.focus();
  }
  setMenu(false);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuIsOpen()) {
    if (header.contains(document.activeElement)) menu.focus();
    setMenu(false);
  }
});

document.addEventListener('click', event => {
  if (menuIsOpen() && !header.contains(event.target)) setMenu(false);
});

header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget) && menuIsOpen()) {
    setMenu(false);
  }
});

compactLayout.addEventListener('change', syncLayout);
syncLayout();

const sectionLinks = [...navigation.querySelectorAll('a[href^="#"]')].map(link => ({
  link,
  section: document.getElementById(link.hash.slice(1)),
}));
let activeLink;
let navFrame;

function updateActiveSection() {
  navFrame = undefined;
  const readingLine = header.getBoundingClientRect().bottom + 32;
  let nextLink;
  for (const { link, section } of sectionLinks) {
    if (section.getBoundingClientRect().top <= readingLine) nextLink = link;
  }
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
    nextLink = sectionLinks.at(-1).link;
  }
  if (activeLink === nextLink) return;
  activeLink?.removeAttribute('aria-current');
  nextLink?.setAttribute('aria-current', 'location');
  activeLink = nextLink;
}

function scheduleActiveSection() {
  navFrame ??= requestAnimationFrame(updateActiveSection);
}

window.addEventListener('scroll', scheduleActiveSection, { passive: true });
window.addEventListener('resize', scheduleActiveSection);
window.addEventListener('hashchange', scheduleActiveSection);
scheduleActiveSection();
