(() => {
  const toggle = document.querySelector('.site-menu-toggle');
  const navbar = document.querySelector('.ltx_page_navbar');
  toggle.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
  navbar.addEventListener('click', event => {
    if (event.target.closest('a')) {
      navbar.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  const infoToggle = document.querySelector('.site-document-info-toggle');
  const info = document.querySelector('.site-document-info');
  const sectionName = document.querySelector('#site-document-section');
  infoToggle.addEventListener('click', () => {
    const isOpen = info.classList.toggle('is-open');
    infoToggle.setAttribute('aria-expanded', String(isOpen));
  });
  document.addEventListener('click', event => {
    if (!info.contains(event.target) && !infoToggle.contains(event.target)) {
      info.classList.remove('is-open');
      infoToggle.setAttribute('aria-expanded', 'false');
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      info.classList.remove('is-open');
      infoToggle.setAttribute('aria-expanded', 'false');
    }
  });

  navbar.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link) {
      const title = link.querySelector('.ltx_ref_title');
      if (title) sectionName.textContent = title.textContent.trim();
    }
  });
})();
