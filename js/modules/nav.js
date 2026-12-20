/*
  Navigation:
  1. The menu button opens and closes the full-screen menu on small screens.
  2. "Scroll spy": the link for the section you are reading gets .is-active.
*/
export function initNav() {
  const toggle = document.querySelector('.nav__toggle');
  const panel = document.getElementById('site-menu');
  if (!toggle || !panel) return;

  const behindMenu = [document.querySelector('main'), document.querySelector('.site-footer')];
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    panel.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('menu-open', open);
    // inert = the page behind the menu can't be clicked or reached with Tab
    behindMenu.forEach((el) => { if (el) el.inert = open; });
  }

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  // choosing a link closes the menu
  panel.addEventListener('click', (event) => {
    if (event.target.closest('a') && isOpen()) setOpen(false);
  });

  // Escape closes the menu and puts focus back on the button
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  // if the window grows past the mobile breakpoint, reset the menu
  window.matchMedia('(min-width: 1080px)').addEventListener('change', () => setOpen(false));

  // Scroll spy: a section counts as "current" when it crosses the middle of the screen
  const links = [...document.querySelectorAll('.nav__link')];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sections.forEach((section) => observer.observe(section));

  // back at the top: no link is active
  const hero = document.getElementById('top');
  if (hero) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) links.forEach((link) => link.classList.remove('is-active'));
    }, { rootMargin: '-45% 0px -50% 0px' }).observe(hero);
  }
}
