// Register the service worker and handle auto-updates
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then(registration => {
      // Check for updates periodically
      setInterval(() => registration.update(), 60 * 60 * 1000); // hourly
    }).catch(err => {
      console.warn('SW registration failed:', err);
    });
  });
}
