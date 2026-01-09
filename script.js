const SHEET_URL = "https://script.google.com/macros/s/AKfycbwkhU79FCMhALpIb7TYht7YezXmY3ZgxlROyBBAA9s0-jK4cCkbMMYLjQRjCa4m_Jc7/exec";

const partidosData = [
  "Milan vs Florentina",
  "Inter de Milán vs Napoli",
  "Heerenveen vs Feyenoord",
  "SC Telstar vs Ajax",
  "Bayern de Múnich vs Wolfsburgo",
  "Pumas vs Querétaro",
  "Atl. San Luis vs Tigres"
];

let quinielas = [];
let seleccionActual = [];

const cont = document.getElementById("partidos");

partidosData.forEach((p, i) => {
  cont.innerHTML += `
    <div class="partido">
      <span>${p.split(" vs ")[0]}</span>
      <div>
        <button onclick="sel(${i},'L',this)">L</button>
        <button onclick="sel(${i},'E',this)">E</button>
        <button onclick="sel(${i},'V',this)">V</button>
      </div>
      <span>${p.split(" vs ")[1]}</span>
    </div>
  `;
});

function sel(i, v, btn) {
  seleccionActual[i] = v;
  btn.parentNode.querySelectorAll("button").forEach(b => b.classList.remove("seleccionado"));
  btn.classList.add("seleccionado");
}

function agregar() {
  const nombre = document.getElementById("nombre").value;
  const telefono = document.getElementById("telefono").value;

  if (!nombre || !telefono) {
    alert("Ingresa nombre y teléfono");
    return;
  }

  quinielas.push({ nombre, telefono, seleccionActual: [...seleccionActual] });

  guardarEnSheet(nombre, telefono);
  actualizar();
  mostrarRegistros();
  limpiar();
}

function calcularTotal(c) {
  if (c >= 6) return Math.floor(c / 6) * 100 + (c % 6) * 10;
  if (c >= 3) return Math.floor(c / 3) * 50 + (c % 3) * 10;
  return c * 10;
}

function actualizar() {
  document.getElementById("totalQ").innerText = quinielas.length;
  document.getElementById("totalP").innerText = calcularTotal(quinielas.length);
}

function mostrarRegistros() {
  const r = document.getElementById("registros");
  r.innerHTML = "";
  quinielas.forEach((q, i) => {
    r.innerHTML += `<p>${i+1}. ${q.nombre} (${q.telefono}) → ${q.seleccionActual.join(" - ")}</p>`;
  });
}

function limpiar() {
  seleccionActual = [];
  document.querySelectorAll(".partido button").forEach(b => b.classList.remove("seleccionado"));
}

function aleatorio() {
  seleccionActual = [];
  document.querySelectorAll(".partido").forEach((p, i) => {
    const r = Math.floor(Math.random() * 3);
    seleccionActual[i] = ["L","E","V"][r];
    p.querySelectorAll("button")[r].classList.add("seleccionado");
  });
}

function reiniciar() {
  quinielas = [];
  actualizar();
  document.getElementById("registros").innerHTML = "";
}

function guardarEnSheet(nombre, telefono) {
  fetch(SHEET_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nombre,
      telefono,
      pronosticos: [...seleccionActual],
      totalP: calcularTotal(quinielas.length)
    })
  })
  .then(res => res.json())
  .then(data => {
    alert("Registro exitoso ✅\nParticipante #: " + data.numero);
  })
  .catch(err => console.error("Error guardando:", err));
}
