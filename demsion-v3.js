(() => {
  const welcome = document.getElementById('welcome');
  if (welcome) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let alreadySeen = false;
    try { alreadySeen = sessionStorage.getItem('demsion-welcomed') === '1'; } catch (_) {}
    if (!alreadySeen && !reducedMotion) {
      let closing = false;
      const close = () => {
        if (closing) return;
        closing = true;
        welcome.classList.add('leaving');
        document.body.classList.remove('intro-open');
        document.removeEventListener('keydown', onKey);
        window.setTimeout(() => { welcome.hidden = true; }, 420);
        try { sessionStorage.setItem('demsion-welcomed', '1'); } catch (_) {}
      };
      const onKey = (event) => { if (event.key === 'Escape') close(); };
      welcome.hidden = false;
      document.body.classList.add('intro-open');
      document.getElementById('skip-welcome')?.addEventListener('click', close);
      document.addEventListener('keydown', onKey);
      window.setTimeout(close, 2350);
    } else {
      welcome.hidden = true;
    }
  }

  const form = document.getElementById('suggestion-form');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('suggestion-name').value.trim();
      const type = document.getElementById('suggestion-type').value;
      const message = document.getElementById('suggestion-message').value.trim();
      if (!message) {
        document.getElementById('suggestion-message').focus();
        return;
      }
      const lines = [
        'Bonjour DEMSION TECHNOLOGIE,',
        '',
        'Je vous contacte depuis votre site web.',
        name ? `Nom : ${name}` : '',
        `Objet : ${type}`,
        '',
        'Message :',
        message
      ].filter(Boolean);
      const url = 'https://wa.me/2266691051?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }
})();