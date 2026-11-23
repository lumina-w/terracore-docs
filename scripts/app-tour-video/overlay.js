// Injected into every page the recorder opens. Draws a fake cursor, a click
// ripple and a highlight ring, all appended to <html> (outside the app root)
// so React never touches them and the screencast captures them.
(() => {
  if (window.__tour) return;
  const css = `
    #__tour-cursor { position: fixed; left: 0; top: 0; z-index: 2147483647; pointer-events: none;
      width: 28px; height: 28px; transform: translate(-100px, -100px); transition: opacity .3s;
      filter: drop-shadow(0 2px 3px rgba(0,0,0,.35)); }
    #__tour-cursor.touch { width: 44px; height: 44px; margin: -22px 0 0 -22px; border-radius: 50%;
      background: rgba(27,67,50,.28); border: 2px solid rgba(255,255,255,.9); filter: none; }
    #__tour-cursor.touch svg { display: none; }
    .__tour-ripple { position: fixed; z-index: 2147483646; pointer-events: none; width: 44px; height: 44px;
      margin: -22px 0 0 -22px; border-radius: 50%; border: 3px solid #e07a1f;
      animation: __tour-ripple .6s ease-out forwards; }
    @keyframes __tour-ripple { from { transform: scale(.3); opacity: .9 } to { transform: scale(1.4); opacity: 0 } }
    #__tour-ring { position: fixed; z-index: 2147483645; pointer-events: none; border-radius: 12px;
      border: 3px solid #e07a1f; box-shadow: 0 0 0 6px rgba(224,122,31,.18);
      opacity: 0; transition: opacity .35s ease, left .45s cubic-bezier(.4,0,.2,1),
      top .45s cubic-bezier(.4,0,.2,1), width .45s cubic-bezier(.4,0,.2,1), height .45s cubic-bezier(.4,0,.2,1); }
  `;
  const arrow = `<svg viewBox="0 0 28 28" width="28" height="28"><path d="M5 3 L5 23 L10.5 18 L14.5 26 L18 24.5 L14 16.8 L21.5 16.8 Z"
    fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
  let cursor, ring;
  let pos = { x: -100, y: -100 };
  const mount = () => {
    if (cursor) return;
    const style = document.createElement('style');
    style.textContent = css;
    document.documentElement.appendChild(style);
    cursor = document.createElement('div');
    cursor.id = '__tour-cursor';
    cursor.innerHTML = arrow;
    ring = document.createElement('div');
    ring.id = '__tour-ring';
    document.documentElement.append(ring, cursor);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();

  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const place = (x, y) => {
    pos = { x, y };
    cursor.style.transform = `translate(${x - 4}px, ${y - 2}px)`;
  };

  window.__tour = {
    show(x, y, touch = false) {
      mount();
      cursor.classList.toggle('touch', touch);
      cursor.style.opacity = '1';
      place(x, y);
    },
    hide() {
      mount();
      cursor.style.opacity = '0';
    },
    move(x, y, ms) {
      mount();
      const from = { ...pos };
      const start = performance.now();
      return new Promise((resolve) => {
        const step = (now) => {
          const k = Math.min(1, (now - start) / ms);
          const e = ease(k);
          place(from.x + (x - from.x) * e, from.y + (y - from.y) * e);
          if (k < 1) requestAnimationFrame(step);
          else resolve();
        };
        requestAnimationFrame(step);
      });
    },
    ripple() {
      const r = document.createElement('div');
      r.className = '__tour-ripple';
      r.style.left = `${pos.x}px`;
      r.style.top = `${pos.y}px`;
      document.documentElement.appendChild(r);
      setTimeout(() => r.remove(), 700);
    },
    ring(box, pad = 6) {
      mount();
      if (!box) {
        ring.style.opacity = '0';
        return;
      }
      const hidden = ring.style.opacity !== '1';
      // A hidden ring jumps to the target instead of sliding in from its last place.
      if (hidden) ring.style.transition = 'opacity .35s ease';
      Object.assign(ring.style, {
        left: `${box.x - pad}px`,
        top: `${box.y - pad}px`,
        width: `${box.width + pad * 2}px`,
        height: `${box.height + pad * 2}px`,
      });
      if (hidden) {
        void ring.offsetWidth;
        ring.style.transition = '';
      }
      ring.style.opacity = '1';
    },
  };
})();
