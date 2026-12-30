(() => {
  const welcome = document.getElementById('welcome');
  if (!welcome || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  try {
    if (sessionStorage.getItem('demsion-welcomed')) return;
    sessionStorage.setItem('demsion-welcomed', '1');
  } catch (_) {}
  let closing = false;
  const close = () => {
    if (closing) return;
    closing = true;
    welcome.classList.add('leaving');
    document.body.classList.remove('intro-open');
    document.removeEventListener('keydown', onKey);
    window.setTimeout(() => { welcome.hidden = true; }, 360);
  };
  const onKey = (event) => { if (event.key === 'Escape') close(); };
  welcome.hidden = false;
  document.body.classList.add('intro-open');
  document.getElementById('skip-welcome').addEventListener('click', close);
  document.addEventListener('keydown', onKey);
  window.setTimeout(close, 1700);
})();
