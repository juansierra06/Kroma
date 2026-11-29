/* Lógica de la página. */
const state = {
  completed: [false, false, false, false, false],
  current: 0,
  matches: {},
  symbol: "✿",
  brandName: "Raíces",
  brandColor: "#4036b3",
  palette: "natural",
  font: "redonda",
  personality: "natural",
  template: "tarjeta",
  description: "Una marca cercana que conecta con lo natural.",
  socialText: "Hecho con cariño y naturaleza",
};
const palettes = {
  natural: {
    name: "Natural",
    colors: ["#315b45", "#d8e6c7", "#f2ead8"],
    desc: "Tonos tranquilos y orgánicos",
  },
  alegre: {
    name: "Alegre",
    colors: ["#f06b58", "#f7d821", "#4036b3"],
    desc: "Colores vivos y expresivos",
  },
  elegante: {
    name: "Elegante",
    colors: ["#25233a", "#c8b58b", "#f4f0e8"],
    desc: "Tonos sobrios y equilibrados",
  },
  fresca: {
    name: "Fresca",
    colors: ["#287c91", "#a8dfe0", "#f5f4e8"],
    desc: "Tonos ligeros y luminosos",
  },
};
const personalities = {
  natural: { label: "Natural", palette: "natural", font: "redonda" },
  divertida: { label: "Divertida", palette: "alegre", font: "juguetona" },
  elegante: { label: "Elegante", palette: "elegante", font: "serif" },
  moderna: { label: "Moderna", palette: "fresca", font: "simple" },
};
const symbols = ["✿", "☕", "✦", "❋", "◈", "♧", "●", "★", "❀", "⬟"];
const card = document.getElementById("activityCard");
function goTo(n) {
  if (n > 0 && !state.completed[n - 1]) return;
  state.current = n;
  render();
}
document
  .querySelectorAll(".step")
  .forEach((b) => b.addEventListener("click", () => goTo(+b.dataset.step)));
function updateProgress() {
  let done = state.completed.filter(Boolean).length;
  document.getElementById("progressLabel").textContent =
    `Actividad ${Math.min(state.current + 1, 5)} de 5 · ${done * 20} % completado`;
  document.getElementById("progressBar").style.width = done * 20 + "%";
  document.querySelectorAll(".step").forEach((b, i) => {
    b.disabled = i > 0 && !state.completed[i - 1];
    b.classList.toggle("current", i === state.current);
    b.classList.toggle("done", state.completed[i]);
  });
}
function header(n, title, desc) {
  return `<div class="activity-title"><div class="number">${n}</div><div><h2>${title}</h2><p>${desc}</p></div></div>`;
}
function feedback(id, msg, type = "warn") {
  let el = document.getElementById(id);
  el.className = "feedback show " + type;
  el.textContent = msg;
}
function finishStep(n) {
  state.completed[n] = true;
  if (n === 4) {
    document.getElementById("completion").classList.add("show");
  } else {
    state.current = n + 1;
  }
  render();
}
function render() {
  updateProgress();
  document.getElementById("completion").classList.remove("show");
  if (state.completed.every(Boolean) && state.current === 4) {
    document.getElementById("completion").classList.add("show");
  }
  const views = [activity1, activity2, activity3, activity4, activity5];
  card.style.display = "block";
  card.innerHTML = views[state.current]();
}
function activity1() {
  return (
    header(
      1,
      "¿De quién es esta marca?",
      "Relaciona cada símbolo con el negocio que podría utilizarlo. Observa las formas y piensa qué actividad representa mejor cada uno.",
    ) +
    `
<p class="hint">Selecciona una opción para cada símbolo. Cada negocio se utiliza una sola vez.</p>
<div class="grid-logos">
<div class="logo-choice"><span class="symbol" style="color:#a66b35">☕</span><small>Marca A</small></div>
<div class="logo-choice"><span class="symbol" style="color:#e65d76">🐾</span><small>Marca B</small></div>
<div class="logo-choice"><span class="symbol" style="color:#4036b3">✂</span><small>Marca C</small></div>
<div class="logo-choice"><span class="symbol" style="color:#55a68b">♧</span><small>Marca D</small></div>
</div>
<div class="match-grid">
${[
  ["a", "Marca A"],
  ["b", "Marca B"],
  ["c", "Marca C"],
  ["d", "Marca D"],
]
  .map(
    ([k, l]) =>
      `<div class="match"><label>${l}</label><select id="match-${k}"><option value="">Selecciona el negocio</option><option value="cafeteria">Cafetería</option><option value="veterinaria">Veterinaria</option><option value="peluqueria">Peluquería</option><option value="vivero">Vivero o tienda de plantas</option></select></div>`,
  )
  .join("")}
</div><p class="hint">Pista: piensa en los objetos, animales o formas que suelen relacionarse con cada negocio.</p>
<div id="f1" class="feedback"></div><div class="actions"><span></span><button class="primary" onclick="check1()">Comprobar respuestas</button></div>`
  );
}
function check1() {
  const correct = {
    a: "cafeteria",
    b: "veterinaria",
    c: "peluqueria",
    d: "vivero",
  };
  let vals = Object.keys(correct).map(
    (k) => document.getElementById("match-" + k).value,
  );
  if (vals.some((v) => !v)) {
    feedback("f1", "Completa las cuatro relaciones antes de continuar.");
    return;
  }
  if (new Set(vals).size !== 4) {
    feedback(
      "f1",
      "Cada negocio debe utilizarse una sola vez. Revisa tus selecciones.",
    );
    return;
  }
  let hits = Object.keys(correct).filter(
    (k) => document.getElementById("match-" + k).value === correct[k],
  ).length;
  if (hits === 4) {
    feedback(
      "f1",
      "¡Excelente! Reconociste cómo los símbolos pueden comunicar la actividad de una marca. La siguiente actividad te permitirá crear uno.",
      "good",
    );
    setTimeout(() => finishStep(0), 900);
  } else {
    feedback(
      "f1",
      `Tienes ${hits} de 4 relaciones correctas. Revisa los símbolos y vuelve a intentarlo.`,
    );
  }
}
function activity2() {
  return (
    header(
      2,
      "Diseña el símbolo",
      "Ahora crearás el símbolo de una marca ficticia. No necesitas dibujar desde cero: combina un ícono, un nombre y un color para construir una primera propuesta.",
    ) +
    `
<div class="builder"><div>
<div class="control-block"><label>1. Elige un símbolo</label><div class="icon-options">${symbols.map((s) => `<button class="icon-btn ${state.symbol === s ? "selected" : ""}" onclick="setSymbol('${s}')">${s}</button>`).join("")}</div></div>
<div class="control-block"><label for="brandName">2. Nombre de la marca</label><input class="field" id="brandName" maxlength="20" value="${escapeHtml(state.brandName)}" oninput="state.brandName=this.value;updateBrandPreview()"></div>
<div class="control-block"><label>3. Elige un color principal</label><div class="color-options">${["#4036b3", "#315b45", "#f06b58", "#287c91", "#25233a", "#d18a27"].map((c) => `<button class="color-btn ${state.brandColor === c ? "selected" : ""}" style="background:${c}" onclick="setBrandColor('${c}')" aria-label="Elegir color"></button>`).join("")}</div></div>
<p class="hint">Tu propuesta debe tener un símbolo reconocible y un nombre que se pueda leer con facilidad.</p>
</div><div><p class="hint"><strong>Vista previa</strong></p><div class="preview"><div class="brand-mark" id="brandPreview" style="background:${state.brandColor};color:white"><span class="mark-icon">${state.symbol}</span><span class="mark-name">${escapeHtml(state.brandName || "Tu marca")}</span></div></div></div></div>
<div id="f2" class="feedback"></div><div class="actions"><button class="secondary" onclick="goTo(0)">Volver</button><button class="primary" onclick="check2()">Guardar símbolo y continuar</button></div>`
  );
}
function setSymbol(s) {
  state.symbol = s;
  render();
}
function setBrandColor(c) {
  state.brandColor = c;
  render();
}
function updateBrandPreview() {
  let p = document.getElementById("brandPreview");
  if (p) {
    p.querySelector(".mark-name").textContent = state.brandName || "Tu marca";
  }
}
function check2() {
  state.brandName = document.getElementById("brandName").value.trim();
  if (state.brandName.length < 2) {
    feedback(
      "f2",
      "Escribe un nombre de al menos dos caracteres para tu marca.",
    );
    return;
  }
  finishStep(1);
}
function activity3() {
  return (
    header(
      3,
      "Dale personalidad a tu marca",
      "Toda marca busca transmitir una sensación. Elige una personalidad y después selecciona una paleta de colores y una tipografía que combinen con ella.",
    ) +
    `
<div class="control-block"><label>1. ¿Qué personalidad tendrá tu marca?</label><div class="choice-grid">
${[
  ["natural", "♧", "Natural", "Cercana y tranquila"],
  ["divertida", "✿", "Divertida", "Alegre y espontánea"],
  ["elegante", "◇", "Elegante", "Sobria y refinada"],
  ["moderna", "✦", "Moderna", "Fresca y actual"],
]
  .map(
    ([v, s, t, d]) =>
      `<button class="choice ${state.personality === v ? "selected" : ""}" onclick="setPersonality('${v}')"><span class="symbol">${s}</span><b>${t}</b><small>${d}</small></button>`,
  )
  .join("")}
</div></div>
<div class="control-block"><label>2. Escoge una paleta de colores</label><div class="choice-grid">
${Object.entries(palettes)
  .map(
    ([k, p]) =>
      `<button class="palette-card ${state.palette === k ? "selected" : ""}" onclick="setPalette('${k}')"><b>${p.name}</b><div class="swatches">${p.colors.map((c) => `<i style="background:${c}"></i>`).join("")}</div><small>${p.desc}</small></button>`,
  )
  .join("")}
</div></div>
<div class="control-block"><label>3. Escoge una tipografía</label><div class="choice-grid">
${[
  ["redonda", "Redondeada", "Amable y cercana", "Arial, sans-serif"],
  ["juguetona", "Expresiva", "Dinámica y divertida", "cursive"],
  ["serif", "Clásica", "Elegante y tradicional", "Georgia, serif"],
  ["simple", "Sencilla", "Limpia y moderna", "Arial, sans-serif"],
]
  .map(
    ([v, t, d, f]) =>
      `<button class="font-card ${state.font === v ? "selected" : ""}" onclick="setFont('${v}')"><b>${t}</b><div class="font-sample" style="font-family:${f}">Aa Bb</div><small class="hint">${d}</small></button>`,
  )
  .join("")}
</div></div>
<p class="hint">No hay una única respuesta obligatoria. Busca que tus elecciones tengan sentido con la personalidad que quieres comunicar.</p>
<div id="f3" class="feedback"></div><div class="actions"><button class="secondary" onclick="goTo(1)">Volver</button><button class="primary" onclick="check3()">Guardar personalidad y continuar</button></div>`
  );
}
function setPersonality(v) {
  state.personality = v;
  state.palette = personalities[v].palette;
  state.font = personalities[v].font;
  render();
}
function setPalette(v) {
  state.palette = v;
  render();
}
function setFont(v) {
  state.font = v;
  render();
}
function check3() {
  const expected = personalities[state.personality];
  if (state.palette !== expected.palette || state.font !== expected.font) {
    feedback(
      "f3",
      "Revisa la combinación: intenta elegir una paleta y una tipografía que acompañen la personalidad que seleccionaste. Puedes cambiar tus elecciones y volver a comprobar.",
    );
    return;
  }
  finishStep(2);
}
function activity4() {
  const p = palettes[state.palette],
    bg = p.colors[0],
    accent = p.colors[1],
    light = p.colors[2];
  return (
    header(
      4,
      "Tu marca en acción",
      "Una identidad visual debe reconocerse en distintos lugares. Aplica tu marca a dos piezas sencillas: una tarjeta y una publicación para redes sociales.",
    ) +
    `
<p class="hint">Elige una plantilla para cada pieza. La vista previa utilizará automáticamente el símbolo, nombre y colores que seleccionaste.</p>
<div class="application-grid">
<div class="mockup"><h3>Tarjeta de presentación</h3><div class="mock-card" id="cardMock" style="background:${bg};color:${light}"><div class="mock-logo"><span class="mock-symbol">${state.symbol}</span>${escapeHtml(state.brandName)}</div><div class="mock-message" id="cardMessage">Ideas que florecen</div><div class="mock-foot">Conoce más sobre nosotros</div></div><div class="template-options"><button class="${state.template === "tarjeta" ? "selected" : ""}" onclick="setTemplate('tarjeta')">Diseño clásico</button><button class="${state.template === "tarjeta2" ? "selected" : ""}" onclick="setTemplate('tarjeta2')">Diseño claro</button></div></div>
<div class="mockup"><h3>Publicación para redes</h3><div class="mock-card" id="socialMock" style="background:${light};color:${bg};border:5px solid ${accent}"><div class="mock-logo"><span class="mock-symbol">${state.symbol}</span>${escapeHtml(state.brandName)}</div><div class="mock-message">${escapeHtml(state.socialText)}</div><div class="mock-foot">Una marca con identidad propia</div></div><label class="hint" for="socialText">Texto de la publicación</label><input class="field" id="socialText" maxlength="55" value="${escapeHtml(state.socialText)}" oninput="state.socialText=this.value;updateSocialText()"></div>
</div>
<div class="control-block"><label>Elige cómo aplicar los colores</label><div class="template-options"><button class="${state.template === "tarjeta" ? "selected" : ""}" onclick="setTemplate('tarjeta')">Fondo principal</button><button class="${state.template === "tarjeta2" ? "selected" : ""}" onclick="setTemplate('tarjeta2')">Fondo claro</button></div></div>
<div id="f4" class="feedback"></div><div class="actions"><button class="secondary" onclick="goTo(2)">Volver</button><button class="primary" onclick="check4()">Guardar aplicaciones y continuar</button></div>`
  );
}
function setTemplate(v) {
  state.template = v;
  render();
}
function updateSocialText() {
  let e = document.querySelector("#socialMock .mock-message");
  if (e) e.textContent = state.socialText;
}
function check4() {
  if (state.socialText.trim().length < 5) {
    feedback("f4", "Escribe un mensaje breve para tu publicación.");
    return;
  }
  finishStep(3);
}
function activity5() {
  const p = palettes[state.palette];
  return (
    header(
      5,
      "Presenta tu creación",
      "¡Llegaste al último reto! Reúne los elementos de tu marca y escribe una breve descripción para explicar qué quieres comunicar.",
    ) +
    `
<div class="presentation" id="presentation"><div class="presentation-head"><div class="presentation-logo"><span class="presentation-symbol" style="color:${state.brandColor}">${state.symbol}</span>${escapeHtml(state.brandName)}</div><span class="hint">IDENTIDAD VISUAL</span></div><hr style="border:0;border-top:1px solid #e7e5f1;margin:15px 0"><div class="hint">PALETA DE COLORES · ${p.name.toUpperCase()}</div><div class="presentation-swatches">${p.colors.map((c) => `<i style="background:${c}"></i>`).join("")}</div><div class="presentation-meta"><div class="meta-box"><small>PERSONALIDAD</small><b>${personalities[state.personality].label}</b></div><div class="meta-box"><small>TIPOGRAFÍA</small><b>${fontName(state.font)}</b></div><div class="meta-box"><small>SÍMBOLO</small><b style="font-size:23px">${state.symbol}</b></div><div class="meta-box"><small>APLICACIONES</small><b>Tarjeta y publicación</b></div></div>
<div class="meta-box" style="margin-top:10px"><small>DESCRIPCIÓN DE LA MARCA</small><p id="descriptionPreview" style="font-size:13px;margin:0">${escapeHtml(state.description)}</p></div></div>
<div class="control-block" style="margin-top:16px"><label for="description">Describe brevemente tu marca</label><textarea id="description" class="field" rows="3" maxlength="180" oninput="state.description=this.value;document.getElementById('descriptionPreview').textContent=this.value">${escapeHtml(state.description)}</textarea><p class="hint">Puedes explicar qué ofrece tu marca y qué sensación quieres transmitir.</p></div>
<div id="f5" class="feedback"></div><div class="actions"><button class="secondary" onclick="goTo(3)">Volver</button><button class="primary" onclick="check5()">Finalizar taller</button></div>`
  );
}
function fontName(v) {
  return {
    redonda: "Redondeada",
    juguetona: "Expresiva",
    serif: "Clásica",
    simple: "Sencilla",
  }[v];
}
function check5() {
  if (document.getElementById("description").value.trim().length < 12) {
    feedback(
      "f5",
      "Escribe una descripción un poco más completa (al menos 12 caracteres).",
    );
    return;
  }
  state.completed[4] = true;
  updateProgress();
  card.style.display = "none";
  document.getElementById("completion").classList.add("show");
  document.getElementById("finalMini").innerHTML =
    `<div class="presentation-logo" style="justify-content:center"><span class="presentation-symbol" style="color:${state.brandColor}">${state.symbol}</span>${escapeHtml(state.brandName)}</div><p style="font-size:13px;color:#666">Personalidad: ${personalities[state.personality].label} · Paleta: ${palettes[state.palette].name} · Tipografía: ${fontName(state.font)}</p>`;
}
function escapeHtml(s) {
  return String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
render();

/* Puente con la plataforma KROMA: avisa a la página principal del progreso del estudiante. */
(function () {
  var K = "identidad",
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
      var d = state.completed.filter(Boolean).length;
      send(d, 5, d === 5);
    } catch (e) {}
  }
  read();
  setInterval(read, 600);
})();
