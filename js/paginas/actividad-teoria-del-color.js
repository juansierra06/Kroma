/* Lógica de la página. */
const placed = { warm: [], cool: [] };
let selectedSwatch = null,
  analogSelected = new Set(),
  complementSelected = null,
  completed = [false, false, false];
const zones = document.querySelectorAll(".dropzone");
function makeMini(button) {
  const dot = button.querySelector(".dot").cloneNode(true),
    span = document.createElement("span");
  span.className = "mini";
  span.append(dot, document.createTextNode(button.dataset.color));
  return span;
}
function removeFromZones(name) {
  zones.forEach((z) =>
    z.querySelectorAll(".mini").forEach((x) => {
      if (x.textContent.trim() === name) x.remove();
    }),
  );
  placed.warm = placed.warm.filter((x) => x !== name);
  placed.cool = placed.cool.filter((x) => x !== name);
}
function placeColor(button, zone) {
  const name = button.dataset.color;
  removeFromZones(name);
  placed[zone].push(name);
  zones.forEach((z) => {
    if (z.dataset.zone === zone)
      z.querySelector(".placed").appendChild(makeMini(button));
  });
  button.classList.add("selected");
  selectedSwatch = null;
  document
    .querySelectorAll(".swatch")
    .forEach((b) => b.classList.remove("selected"));
}
document.querySelectorAll(".swatch").forEach((b) => {
  b.addEventListener("dragstart", (e) =>
    e.dataTransfer.setData("text/plain", b.dataset.color),
  );
  b.addEventListener("click", () => {
    document
      .querySelectorAll(".swatch")
      .forEach((x) => x.classList.remove("selected"));
    b.classList.add("selected");
    selectedSwatch = b;
  });
});
zones.forEach((z) => {
  z.addEventListener("dragover", (e) => {
    e.preventDefault();
    z.classList.add("over");
  });
  z.addEventListener("dragleave", () => z.classList.remove("over"));
  z.addEventListener("drop", (e) => {
    e.preventDefault();
    z.classList.remove("over");
    const b = [...document.querySelectorAll(".swatch")].find(
      (x) => x.dataset.color === e.dataTransfer.getData("text/plain"),
    );
    if (b) placeColor(b, z.dataset.zone);
  });
  z.addEventListener("click", () => {
    if (selectedSwatch) placeColor(selectedSwatch, z.dataset.zone);
  });
});
document.querySelectorAll(".color-choice").forEach((b) =>
  b.addEventListener("click", () => {
    const n = b.dataset.color;
    if (analogSelected.has(n)) {
      analogSelected.delete(n);
      b.classList.remove("selected");
    } else if (analogSelected.size < 3) {
      analogSelected.add(n);
      b.classList.add("selected");
    }
    document.getElementById("feedback2").textContent =
      `Colores seleccionados: ${analogSelected.size} de 3`;
  }),
);
document.querySelectorAll(".pair").forEach((b) =>
  b.addEventListener("click", () => {
    document
      .querySelectorAll(".pair")
      .forEach((x) => x.classList.remove("selected"));
    b.classList.add("selected");
    complementSelected = b.dataset.answer;
    document.getElementById("feedback3").textContent = "";
  }),
);
function progress() {
  const n = completed.filter(Boolean).length;
  document.getElementById("progressBar").style.width = (n / 3) * 100 + "%";
  document.getElementById("progressLabel").textContent =
    `${n} de 3 retos completados`;
}
document.getElementById("checkButton").addEventListener("click", () => {
  const warm =
    ["Rojo", "Naranja", "Amarillo"].every((x) => placed.warm.includes(x)) &&
    placed.warm.length === 3 &&
    ["Azul", "Verde", "Violeta"].every((x) => placed.cool.includes(x)) &&
    placed.cool.length === 3;
  completed[0] = warm;
  const analog =
    analogSelected.size === 3 &&
    ["Rojo", "Naranja", "Amarillo"].every((x) => analogSelected.has(x));
  completed[1] = analog;
  const comp = complementSelected === "correct";
  completed[2] = comp;
  [
    [
      "feedback1",
      warm,
      "¡Muy bien! Clasificaste correctamente los colores cálidos y fríos.",
      "Revisa: rojo, naranja y amarillo son cálidos; azul, verde y violeta son fríos.",
    ],
    [
      "feedback2",
      analog,
      "¡Excelente! Seleccionaste tres colores análogos.",
      "Inténtalo otra vez: selecciona rojo, naranja y amarillo, que son colores vecinos.",
    ],
    [
      "feedback3",
      comp,
      "¡Correcto! El verde es el complementario del rojo en el círculo cromático tradicional.",
      "Busca el color que está frente al rojo en el círculo cromático.",
    ],
  ].forEach(([id, ok, yes, no]) => {
    const f = document.getElementById(id);
    f.textContent = ok ? yes : no;
    f.className = "feedback " + (ok ? "good" : "bad");
  });
  progress();
  const score = completed.filter(Boolean).length,
    r = document.getElementById("result");
  r.classList.add("show");
  r.innerHTML = `<strong>${score} de 3 retos completados</strong><p>${score === 3 ? "¡Felicitaciones! Terminaste el Laboratorio del color." : "Revisa la retroalimentación y vuelve a intentarlo para completar los tres retos."}</p>`;
});
document.getElementById("resetButton").addEventListener("click", () => {
  placed.warm = [];
  placed.cool = [];
  selectedSwatch = null;
  analogSelected.clear();
  complementSelected = null;
  completed = [false, false, false];
  zones.forEach((z) => (z.querySelector(".placed").innerHTML = ""));
  document
    .querySelectorAll(".swatch,.color-choice,.pair")
    .forEach((b) => b.classList.remove("selected"));
  document.querySelectorAll(".feedback").forEach((f) => {
    f.textContent = "";
    f.className = "feedback";
  });
  document.getElementById("result").classList.remove("show");
  progress();
});

/* Puente con la plataforma KROMA: avisa a la página principal del progreso del estudiante. */
(function () {
  var K = "color",
    last = "";
  function send(d, t, c) {
    var s = d + "/" + t + "/" + c;
    if (s === last) return;
    last = s;
    parent.postMessage(
      { kroma: 1, type: "progress", key: K, done: d, total: t, complete: c },
      "*",
    );
  }
  function read() {
    try {
      var d = completed.filter(Boolean).length;
      send(d, 3, d === 3);
    } catch (e) {}
  }
  read();
  setInterval(read, 600);
})();
