/*
  Hero lens card: an accessible tabs widget (WAI-ARIA "Tabs" pattern).
  - Click a tab, or use ← → Home End on the keyboard, to switch panels.
  - Only the selected tab is in the Tab order (tabindex 0); the others have -1.
  - The chosen lens is written to <html data-lens="…">, which recolours the page
    accent in CSS, and announced with a "lens:change" event for the contour lines.
*/
export function initLens() {
  const tabs = [...document.querySelectorAll('.lens__tab')];
  if (!tabs.length) return;
  const filename = document.querySelector('.lens__filename');

  function select(tab, moveFocus) {
    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !selected;
    });

    if (filename) filename.textContent = tab.dataset.file;
    document.documentElement.dataset.lens = tab.dataset.lens;
    document.dispatchEvent(new CustomEvent('lens:change', { detail: { lens: tab.dataset.lens } }));
    if (moveFocus) tab.focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab, false));

    tab.addEventListener('keydown', (event) => {
      const targets = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 };
      if (!(event.key in targets)) return;
      event.preventDefault();
      // % wraps around: right from the last tab goes to the first
      const next = (targets[event.key] + tabs.length) % tabs.length;
      select(tabs[next], true);
    });
  });
}
