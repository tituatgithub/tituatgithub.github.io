// GitHub Pages source settings. Set repository for a custom domain.
(() => {
  const branch = 'main';
  const folder = ''; // Use 'docs/' if Pages publishes from /docs.
  const root = new URL('.', document.currentScript.src);
  const pagesOwner = root.hostname.match(/^([^.]+)\.github\.io$/i)?.[1];
  const project = root.pathname.split('/').filter(Boolean)[0];
  const repository = pagesOwner
    ? pagesOwner + '/' + (project || root.hostname)
    : 'tituatgithub/tituatgithub.github.io';

  const storageKey = 'show-edit:' + repository;
  const toolbar = document.createElement('aside');
  toolbar.className = 'edit-tools';
  toolbar.setAttribute('aria-label', 'Page editing');

  const edit = document.createElement('a');
  edit.textContent = 'Edit on GitHub';
  edit.target = '_blank';
  edit.rel = 'noopener noreferrer';
  const file = document.body.dataset.source;
  edit.href = 'https://github.com/' + repository + '/edit/' + branch + '/' + folder + file;

  const hide = document.createElement('button');
  hide.type = 'button';
  hide.textContent = 'Hide';
  hide.addEventListener('click', () => {
    show(false);
    if (location.hash === '#edit') history.replaceState(null, '', location.pathname + location.search);
  });

  toolbar.append(edit, hide);
  document.body.append(toolbar);

  // This only controls visibility. GitHub checks permissions when committing.
  function show(visible) {
    toolbar.hidden = !visible;
    try {
      if (visible) localStorage.setItem(storageKey, 'yes');
      else localStorage.removeItem(storageKey);
    } catch {
      // #edit still works on this page with browser storage disabled.
    }
  }

  let enabled = false;
  try {
    enabled = localStorage.getItem(storageKey) === 'yes';
  } catch {}
  show(enabled || location.hash === '#edit');
  window.addEventListener('hashchange', () => {
    if (location.hash === '#edit') show(true);
  });
})();
