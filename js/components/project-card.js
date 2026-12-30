// <project-card heading="..." href="/page.html" description="..."> — one tile in a grid.
//   image, image-alt   optional preview picture
//   transition-name    optional view-transition name for that picture
//   pdf, pdf-label     optional footer link (label defaults to "PDF Link")
customElements.define('project-card', class extends HTMLElement {
  connectedCallback() {
    const attr = name => escapeHtml(this.getAttribute(name));
    const image = this.getAttribute('image');
    const pdf = this.getAttribute('pdf');
    const transition = this.getAttribute('transition-name');
    this.innerHTML = `
      <div class="card">
        <a href="${attr('href')}">
          ${image ? `<div class="card-image">
            <figure class="image">
              <img src="${attr('image')}" alt="${attr('image-alt')}"${transition ? ` style="view-transition-name: ${escapeHtml(transition)};"` : ''}>
            </figure>
          </div>` : ''}
          <div class="card-content">
            <p class="title is-4">${attr('heading')}</p>
            <br>
            <div class="content">${attr('description')}</div>
          </div>
        </a>
        ${pdf ? `<footer class="card-footer">
          <a href="${attr('pdf')}" class="card-footer-item" ${newTabAttrs(pdf)}>
            ${SiteIcons.pdf}
            &nbsp;${escapeHtml(this.getAttribute('pdf-label') || 'PDF Link')}
          </a>
        </footer>` : ''}
      </div>`;
  }
});
