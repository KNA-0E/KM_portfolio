
const navLinks = [
  { label: 'Home',     href: 'index.html' },
  { label: 'Projects', href: 'projects.html' },
  { label: 'About',    href: 'about.html' },
  { label: 'Contact',  href: 'contact.html' },
];


function getActivePage() {
 
  const path = window.location.pathname;
  const page = path.split('/').pop();

  return page === '' ? 'index.html' : page;
}


function buildNav() {
  const activePage = getActivePage();

  const linksHTML = navLinks.map(link => {
    const isActive = link.href === activePage ? 'active' : '';
    return `<a href="${link.href}" class="${isActive}">${link.label}</a>`;
  }).join('');

  return `
    <span class="nav-logo">K.M</span>
    <nav class="nav-links" id="nav-links">
      ${linksHTML}
    </nav>
    <button class="nav-toggle" id="nav-toggle" aria-label="Toggle navigation">
      <span></span>
      <span></span>
      <span></span>
    </button>
  `;
}

function initNav() {
  const navEl = document.getElementById('main-nav');

  if (!navEl) return;

  navEl.innerHTML = buildNav();

  const toggle = document.getElementById('nav-toggle');
  const links  = document.getElementById('nav-links');

  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
  });

  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
    });
  });
}

document.addEventListener('DOMContentLoaded', initNav);