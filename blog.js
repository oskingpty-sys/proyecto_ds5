// Barra de progreso de lectura
const barra = document.getElementById('progreso');
addEventListener('scroll', () => {
  const h = document.documentElement;
  barra.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
});

// Conversor de cuotas
const $ = id => document.getElementById(id);
function fraccion(x) {
  let best = [1, 1], err = Infinity;
  for (let d = 1; d <= 20; d++) {
    const n = Math.round(x * d), e = Math.abs(x - n / d);
    if (n > 0 && e < err - 1e-9) { err = e; best = [n, d]; }
  }
  return best[0] + '/' + best[1];
}
function convertir() {
  const d = parseFloat($('dec').value);
  if (!(d > 1)) { $('convOut').textContent = 'Ingresa una cuota mayor que 1.00'; return; }
  const am = d >= 2 ? '+' + Math.round((d - 1) * 100) : '−' + Math.round(100 / (d - 1));
  $('convOut').innerHTML =
    `<div>Probabilidad implícita: <b>${(100 / d).toFixed(1)}%</b></div>
     <div>Fraccionaria: <b>${fraccion(d - 1)}</b></div>
     <div>Americana: <b>${am}</b></div>
     <div>Pago por 10 apostados: <b>${(d * 10).toFixed(2)}</b></div>`;
}
$('dec').addEventListener('input', convertir);
convertir();

// Animación al hacer scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } }), { threshold: .1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
