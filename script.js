// --- Simulador interactivo de cuotas ---
const $ = id => document.getElementById(id);
const nombres = ['Local', 'Empate', 'Visitante'];
const idsProbabilidad = ['pH', 'pD', 'pA'];

function actualizarProbabilidades(idModificado) {
  const modificado = $(idModificado);
  const otros = idsProbabilidad.filter(id => id !== idModificado);

  // El valor seleccionado se conserva y los otros dos comparten
  // proporcionalmente el porcentaje restante hasta completar 100%.
  const valorFijo = Number(modificado.value);
  const restante = 100 - valorFijo;
  const valoresAnteriores = otros.map(id => Number($(id).value));
  const sumaOtros = valoresAnteriores.reduce((a, b) => a + b, 0);

  let primero;
  if (sumaOtros === 0) {
    primero = Math.round(restante / 2);
  } else {
    primero = Math.round(restante * valoresAnteriores[0] / sumaOtros);
  }

  // Cada resultado debe tener al menos 1%.
  primero = Math.max(1, Math.min(restante - 1, primero));
  $(otros[0]).value = primero;
  $(otros[1]).value = restante - primero;

  calcular();
}

function calcular() {
  const porcentajes = idsProbabilidad.map(id => Number($(id).value));
  const m = Number($('m').value) / 100;

  $('oH').textContent = porcentajes[0];
  $('oD').textContent = porcentajes[1];
  $('oA').textContent = porcentajes[2];
  $('oM').textContent = $('m').value;

  let impl = 0;
  let html = '';

  porcentajes.forEach((porcentaje, i) => {
    const p = porcentaje / 100;
    const justa = 1 / p;
    const casa = 1 / (p * (1 + m));
    impl += 1 / casa;

    html += `
      <div class="row">
        <span>${nombres[i]} (${porcentaje}%)</span>
        <span>Justa ${justa.toFixed(2)} → Casa <b>${casa.toFixed(2)}</b></span>
      </div>
      <div class="bar">
        <i style="width: ${porcentaje}%"></i>
      </div>`;
  });

  const total = porcentajes.reduce((a, b) => a + b, 0);
  html += `<div class="tot">
    Total de probabilidades: <b>${total}%</b><br>
    Suma de probabilidades implícitas: <b>${(impl * 100).toFixed(1)}%</b><br>
    Margen de la casa: <b>${((impl - 1) * 100).toFixed(1)}%</b>
  </div>`;

  $('res').innerHTML = html;
}

idsProbabilidad.forEach(id => {
  $(id).addEventListener('input', () => actualizarProbabilidades(id));
});
$('m').addEventListener('input', calcular);

// Ajusta los valores iniciales para que sumen exactamente 100%.
actualizarProbabilidades('pH');

// --- Animación al hacer scroll ---
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    e.target.classList.add('show');
    io.unobserve(e.target);
  }
}), { threshold: .15 });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));
