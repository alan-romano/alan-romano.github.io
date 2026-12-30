// <paper-links doi="10.x/y" pdf="/file.pdf"> — DOI and PDF row on a project page.
//   label    text for the second link (default "PDF Link")
// <pdf-link href="/file.pdf"> — a single inline link with the PDF icon.
(() => {
  const label = el => escapeHtml(el.getAttribute('label') || 'PDF Link');

  customElements.define('paper-links', class extends HTMLElement {
    connectedCallback() {
      const doi = this.getAttribute('doi');
      const pdf = this.getAttribute('pdf');
      this.innerHTML = `
        <footer class="card-footer" style="border-top: none;">
          ${doi ? `<a href="https://doi.org/${escapeHtml(doi)}" class="card-footer-item" target="_blank" rel="noopener noreferrer" style="word-break: break-word;">
            ${SiteIcons.doi}
            &nbsp;DOI: ${escapeHtml(doi)}
          </a>` : ''}
          ${pdf ? `<a href="${escapeHtml(pdf)}" class="card-footer-item" ${newTabAttrs(pdf)}>
            ${SiteIcons.pdf}
            &nbsp;${label(this)}
          </a>` : ''}
        </footer>`;
    }
  });

  customElements.define('pdf-link', class extends HTMLElement {
    connectedCallback() {
      const href = this.getAttribute('href');
      this.innerHTML = `<a href="${escapeHtml(href)}" ${newTabAttrs(href)}>
        ${SiteIcons.pdf}
        &nbsp;${label(this)}
      </a>`;
    }
  });
})();
