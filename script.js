function leerNotas() {
  const notas = [];
  while (true) {
    const entrada = prompt("Ingresa una nota del 1 al 10 (0 para terminar):");
    if (entrada === null) break;

    const valor = Number(String(entrada).trim().replace(",", "."));
    if (valor === 0) break;

    if (Number.isFinite(valor) && valor >= 1 && valor <= 10) {
      notas.push(valor);
    } else {
      alert("Valor inválido. Ingresa un número entre 1 y 10, o 0 para terminar.");
    }
  }
  return notas;
}

function promedio(arr) {
  if (arr.length === 0) return NaN;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

function clasificarPromedio(p) {
  if (!Number.isFinite(p)) return "Sin datos (no se ingresaron notas)";
  if (p < 0 || p > 10) return "ERROR EN PROMEDIO";
  if (p > 7 && p <= 10) return "PROMOCIONADO";
  if (p >= 4 && p < 7) return "REGULAR";
  if (p > 0 && p < 4) return "REPROBADO";
  if (p === 7) return "REGULAR";
  if (p === 0) return "ERROR EN PROMEDIO";
  return "Clasificación no definida";
}

function contarRangos(notas) {
  let mayores7 = 0, entre4y7 = 0, menores4 = 0;
  for (const n of notas) {
    if (n > 7) mayores7++;
    else if (n >= 4 && n < 7) entre4y7++;
    else if (n < 4) menores4++;
  }
  return { mayores7, entre4y7, menores4 };
}

function mostrarResultados(notas) {
  const salida = document.getElementById("salida");
  if (notas.length === 0) {
    salida.innerHTML = "<p>No se ingresaron notas.</p>";
    return;
  }

  const p = promedio(notas);
  const clasificacion = clasificarPromedio(p);
  const { mayores7, entre4y7, menores4 } = contarRangos(notas);

  salida.innerHTML = `
    <p><strong>Notas ingresadas:</strong> [${notas.join(", ")}]</p>
    <p><strong>Promedio:</strong> ${p.toFixed(2)}</p>
    <p><strong>Mensaje:</strong> ${clasificacion}</p>
    <hr>
    <ol>
      <li><strong>¿Cuántas notas son mayores a 7?</strong> ${mayores7}</li>
      <li><strong>¿Cuántas notas son mayores o iguales a 4 y menores a 7?</strong> ${entre4y7}</li>
      <li><strong>¿Cuántas notas son menores a 4?</strong> ${menores4}</li>
    </ol>
  `;
}

document.getElementById("btnIniciar").addEventListener("click", () => {
  const notas = leerNotas();
  mostrarResultados(notas);
});
