// Profondimetro nella testata: mostra a che quota si trova chi legge.
{
  const q = document.getElementById('quota');
  const tappe = [...document.querySelectorAll('.art-bajkal [data-m]')];
  let atteso = false;
  const segna = () => {
    atteso = false;
    const y = innerHeight * 0.45;
    const pos = tappe.map(e => ({ y: e.getBoundingClientRect().top, m: +e.dataset.m }));
    const visibile = tappe[0].offsetParent !== null && pos[0].y < y && pos.at(-1).y > 0;
    q.hidden = !visibile;
    if (!visibile) return;
    let i = pos.findLastIndex(p => p.y <= y);
    const a = pos[i], b = pos[i + 1] || a;
    const t = b === a ? 0 : (y - a.y) / (b.y - a.y);
    const m = Math.round(a.m + (b.m - a.m) * t);
    q.textContent = (m > 0 ? '−' : '') + String(m).replace(/\B(?=(\d{3})+$)/g, '.') + ' m';
  };
  const chiedi = () => { if (!atteso) { atteso = true; requestAnimationFrame(segna); } };
  addEventListener('scroll', chiedi, { passive: true });
  addEventListener('resize', chiedi);
  segna();
}
