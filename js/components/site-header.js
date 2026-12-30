// <site-header> — navigation bar, mobile menu and theme toggle.
// To add a project or tool to the menu, add one line to NAV below.
(() => {
  const NAV = [
    { href: '/', label: 'Home' },
    { href: '/resume.html', label: 'Resume' },
    { href: '/projects.html', label: 'Projects', children: [
      { href: '/function-inlining.html', label: 'WebAssembly Function Inlining' },
      { href: '/waspur.html', label: 'WASPur' },
      { href: '/wobfuscator.html', label: 'Wobfuscator' },
      { href: '/compiler-bugs.html', label: 'WebAssembly Compiler Bug Study' },
      { href: '/flakyui.html', label: 'Flaky UI Tests' },
      { href: '/minerray.html', label: 'MinerRay' },
      { href: '/wasim.html', label: 'WASim' },
      { href: '/wasmview.html', label: 'WasmView' },
    ] },
    { href: '/tools.html', label: 'Tools', children: [
      { href: '/setdiff.html', label: 'Set Diff' },
      { href: '/newline.html', label: 'Newline Escaping' },
    ] },
  ];

  // Some hosts serve /resume.html as /resume, so compare without the extension.
  const normalize = path => path.replace(/\.html$/, '').replace(/\/index$/, '/');

  const isCurrent = item => normalize(item.href) === normalize(location.pathname);

  const link = (item, classes, active) =>
    `<a class="${classes}${active ? ' is-active' : ''}" href="${item.href}">${item.label}</a>`;

  const menuItem = item => {
    if (!item.children) {
      return `<div class="navbar-item">${link(item, 'navbar-link is-arrowless', isCurrent(item))}</div>`;
    }
    const active = isCurrent(item) || item.children.some(isCurrent);
    return `
      <div class="navbar-item has-dropdown is-hoverable">
        ${link(item, 'navbar-link', active)}
        <div class="navbar-dropdown">
          ${item.children.map(child => link(child, 'navbar-link is-arrowless', isCurrent(child))).join('')}
        </div>
      </div>`;
  };

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  }

  class SiteHeader extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `
        <nav class="navbar has-shadow is-transparent borderXwidth" role="navigation" aria-label="main navigation">
          <div class="navbar-brand">
            <div class="navbar-item">
              <a class="title nav-link brand-link" href="/">
                <img src="/images/logo-96.png" alt="Logo" width="30" height="30" style="margin-right: 10px; margin-bottom: -2px;">
                Alan Romano
              </a>
            </div>
            <div role="button" class="navbar-burger burger" aria-label="menu" aria-expanded="false" data-target="navbarMenuItems">
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
            </div>
          </div>

          <div class="navbar-menu" id="navbarMenuItems">
            <div class="navbar-start">
              ${NAV.map(menuItem).join('')}
              <div class="navbar-item is-hidden-desktop" data-toggle-theme role="button" tabindex="0" style="cursor: pointer;">
                Switch Theme
              </div>
            </div>
          </div>

          <div class="navbar-end">
            <div class="navbar-item is-hidden-touch">
              <div class="field">
                <p class="control">
                  <button id="theme-toggle" class="button is-rounded is-small" title="Switch Theme" data-toggle-theme aria-label="Switch Theme">
                    <span class="icon">${SiteIcons.theme}</span>
                  </button>
                </p>
              </div>
            </div>
          </div>
        </nav>`;

      const burger = this.querySelector('.navbar-burger');
      const menu = this.querySelector('.navbar-menu');
      const setOpen = open => {
        burger.classList.toggle('is-active', open);
        menu.classList.toggle('is-active', open);
      };

      burger.addEventListener('click', () => setOpen(!menu.classList.contains('is-active')));
      menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
      // <main> is not parsed yet at this point, so listen on the document.
      document.addEventListener('click', event => {
        if (event.target.closest('main')) setOpen(false);
      });

      this.querySelectorAll('[data-toggle-theme]').forEach(el => el.addEventListener('click', toggleTheme));
    }
  }

  customElements.define('site-header', SiteHeader);
})();
