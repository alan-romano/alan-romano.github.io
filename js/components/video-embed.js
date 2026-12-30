// <video-embed youtube="VIDEO_ID" frame-title="..." alt="..."> — inline player on
// larger screens, linked thumbnail on phones.
//   transition-name  optional view-transition name shared with a project card image
customElements.define('video-embed', class extends HTMLElement {
  connectedCallback() {
    const id = escapeHtml(this.getAttribute('youtube'));
    const transition = this.getAttribute('transition-name');
    this.innerHTML = `
      <div class="video-embed"${transition ? ` style="view-transition-name: ${escapeHtml(transition)};"` : ''}>
        <div class="is-hidden-mobile">
          <iframe title="${escapeHtml(this.getAttribute('frame-title'))}" src="https://www.youtube-nocookie.com/embed/${id}" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        </div>
        <div class="is-hidden-tablet" style="margin: 10px 0;">
          <a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener noreferrer">
            <img src="https://img.youtube.com/vi/${id}/0.jpg" alt="${escapeHtml(this.getAttribute('alt'))}">
          </a>
        </div>
      </div>`;
  }
});
