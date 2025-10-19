
document.addEventListener('click', e => {
  const t = e.target.closest('[data-view]');
  if(!t) return;
  const src = t.getAttribute('data-view');
  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.9);display:flex;align-items:center;justify-content:center;z-index:9999;padding:24px;';
  overlay.innerHTML = `<img src="${src}" style="max-width:96vw;max-height:92vh;object-fit:contain;border:1px solid rgba(255,255,255,.15);border-radius:12px;box-shadow:0 10px 50px rgba(0,0,0,.6)"/><button aria-label="close" style="position:absolute;top:18px;right:18px;background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.2);border-radius:999px;padding:8px 12px;cursor:pointer">✕</button>`;
  overlay.addEventListener('click', () => overlay.remove());
  document.body.appendChild(overlay);
});
