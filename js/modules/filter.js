/*
  Project filter: All / Build / Test / Analyze.
  Each project has data-lens="build data" etc.; a project matches if its list contains the filter.
  A hidden live region tells screen-reader users how many projects are now shown.
*/
export function initFilter() {
  const buttons = [...document.querySelectorAll('.filter')];
  if (!buttons.length) return;

  const projects = [...document.querySelectorAll('.projects .project')];
  const more = document.querySelector('[data-more-projects]');
  const status = document.querySelector('[data-filter-status]');

  function apply(filter) {
    let shown = 0;
    projects.forEach((project) => {
      const matches = filter === 'all' || project.dataset.lens.split(' ').includes(filter);
      project.hidden = !matches;
      if (matches) shown += 1;
    });

    // hide the "More projects" heading when none of its projects match
    if (more) more.hidden = !more.querySelector('.project:not([hidden])');

    // the sentence comes from the HTML, so it can be translated there
    if (status) {
      const template = shown === 1 ? status.dataset.one : status.dataset.many;
      status.textContent = template.replace('{n}', shown);
    }
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      apply(button.dataset.filter);
    });
  });
}
