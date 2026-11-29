/* Lógica de la página. */
const titles = [
  "¿Qué pieza necesitas?",
  "Diseña un volante",
  "Publica tu idea",
  "Arregla la pieza",
  "Crea tu pequeña campaña",
];
let current = 0,
  completed = [false, false, false, false, false],
  answers = {},
  selected = null,
  objects = [],
  history = [],
  drag = null,
  canvasKind = "flyer";
const $ = (id) => document.getElementById(id);
function nav() {
  $("steps").innerHTML = titles
    .map(
      (t, i) =>
        `<div class="step ${i === current ? "active" : ""} ${completed[i] ? "done" : ""} ${i > 0 && !completed[i - 1] ? "locked" : ""}" onclick="go(${i})"><span class="num">${completed[i] ? "✓" : i + 1}</span><span class="stepname">${t}</span></div>`,
    )
    .join("");
  $("progressText").textContent =
    completed.filter(Boolean).length + " de 5 actividades";
  $("progressBar").style.width = completed.filter(Boolean).length * 20 + "%";
}
function go(i) {
  if (i > 0 && !completed[i - 1]) return;
  current = i;
  selected = null;
  nav();
  render();
}
function finish() {
  completed[current] = true;
  nav();
  render();
}
function frame(kicker, title, desc, body) {
  $("main").innerHTML =
    `<div class="eyebrow">Actividad ${current + 1} de 5 · ${kicker}</div><h1 class="title">${title}</h1><p class="intro">${desc}</p>${body}`;
}
function render() {
  nav();
  if (current === 0) activity1();
  if (current === 1) activity2();
  if (current === 2) activity3();
  if (current === 3) activity4();
  if (current === 4) activity5();
}
const examples = [
  [
    "AFICHE",
    "Evento cultural",
    "#6b4bb8",
    "Un concierto, exposición o evento.",
    "../assets/img/iconos/tarjeta-pieza-1.svg",
  ],
  [
    "VOLANTE",
    "Promoción de producto",
    "linear-gradient(135deg,#ef8b40,#d84d45)",
    "Una oferta con información concreta.",
    "../assets/img/iconos/tarjeta-pieza-2.svg",
  ],
  [
    "TARJETA",
    "Presentación personal",
    "linear-gradient(135deg,#253b55,#5686a4)",
    "Datos de contacto o identidad.",
    "../assets/img/iconos/tarjeta-pieza-3.svg",
  ],
  [
    "REDES",
    "Publicación digital",
    "linear-gradient(135deg,#e84e85,#8e54c8)",
    "Contenido pensado para una comunidad.",
    "../assets/img/iconos/tarjeta-pieza-4.svg",
  ],
  [
    "INVITACIÓN",
    "Celebración especial",
    "linear-gradient(135deg,#368d79,#9dbd78)",
    "Convocar a una reunión o celebración.",
    "../assets/img/iconos/tarjeta-pieza-5.svg",
  ],
];
function activity1() {
  let body = `<section class="panel"><h3>Reto: identifica la pieza por su propósito</h3><p class="mini">Observa las pistas visuales de cada ejemplo y asígnale el tipo de pieza que mejor corresponde. Debes clasificar las cinco.</p><div class="gridcards">${examples.map((e, i) => `<div class="piece ${answers[i] ? "selected" : ""}"><div class="art visual-clue"><img src="${e[4]}" alt="Ejemplo visual de ${e[0].toLowerCase()}" loading="lazy"></div><strong>${e[1]}</strong><small>${e[3]}</small><div class="control"><label for="a${i}">¿Qué pieza es?</label><select id="a${i}" onchange="answers[${i}]=this.value"><option value="">Selecciona...</option>${["Afiche", "Volante", "Tarjeta", "Publicación para redes", "Invitación"].map((x) => `<option ${answers[i] === x ? "selected" : ""}>${x}</option>`).join("")}</select></div></div>`).join("")}</div><div class="feedback" id="fb"></div><div class="actions"><span class="mini">Consejo: piensa en qué necesita hacer el público al ver el diseño.</span><button class="primary" onclick="check1()">Comprobar respuestas</button></div></section>`;
  frame(
    "Reconocer y clasificar",
    "¿Qué pieza necesitas?",
    "Antes de diseñar, identifica qué formato comunica mejor una idea. Cada pieza gráfica tiene una intención y un público.",
    body,
  );
}
function check1() {
  let correct = [
    "Afiche",
    "Volante",
    "Tarjeta",
    "Publicación para redes",
    "Invitación",
  ];
  let n = correct.filter((v, i) => answers[i] === v).length;
  if (n === 5) {
    $("fb").className = "feedback success";
    $("fb").textContent =
      "¡Excelente! Reconociste las cinco piezas. Actividad completada.";
    finish();
  } else {
    $("fb").className = "feedback error";
    $("fb").textContent =
      `Tienes ${n} de 5 correctas. Revisa las que faltan o no coinciden y vuelve a intentarlo.`;
  }
}
function baseEditor(kind) {
  canvasKind = kind;
  objects = [];
  history = [];
  selected = null;
}
function snapshot() {
  history.push(JSON.stringify(objects));
  if (history.length > 30) history.shift();
}
function addObj(type, text, color = "#392b5c") {
  snapshot();
  let o = {
    id: Date.now() + Math.random(),
    type,
    text,
    color,
    x: type === "text" ? 12 : 35,
    y: type === "text" ? 12 : 35,
    size: type === "text" ? 30 : 90,
    bold: true,
  };
  objects.push(o);
  selected = o.id;
  drawCanvas();
}
function drawCanvas(id = "canvas") {
  let c = $(id);
  if (!c) return;
  c.innerHTML = objects
    .map(
      (o) =>
        `<div class="obj ${o.type === "shape" ? "shape" : ""} ${selected === o.id ? "sel" : ""}" data-id="${o.id}" style="left:${o.x}%;top:${o.y}%;color:${o.color};font-size:${o.size}px;font-weight:${o.bold ? 900 : 500};${o.type === "shape" ? `background:${o.color};border-radius:${o.shape === "circle" ? "50%" : o.shape === "triangle" ? "0" : "4px"};clip-path:${o.shape === "triangle" ? "polygon(50% 0,0 100%,100% 100%)" : "none"};` : ""}">${o.type === "text" ? o.text : ""}</div>`,
    )
    .join("");
  c.querySelectorAll(".obj").forEach((el) => {
    el.onpointerdown = (e) => {
      let id = +el.dataset.id;
      selected = id;
      let o = objects.find((x) => x.id === id),
        r = c.getBoundingClientRect();
      drag = {
        id,
        sx: e.clientX,
        sy: e.clientY,
        x: o.x,
        y: o.y,
        w: r.width,
        h: r.height,
      };
      el.setPointerCapture(e.pointerId);
      drawCanvas();
    };
    el.onpointermove = (e) => {
      if (!drag || drag.id !== +el.dataset.id) return;
      let o = objects.find((x) => x.id === drag.id),
        r = c.getBoundingClientRect();
      o.x = Math.max(
        0,
        Math.min(90, drag.x + ((e.clientX - drag.sx) / r.width) * 100),
      );
      o.y = Math.max(
        0,
        Math.min(90, drag.y + ((e.clientY - drag.sy) / r.height) * 100),
      );
      el.style.left = o.x + "%";
      el.style.top = o.y + "%";
    };
    el.onpointerup = () => {
      drag = null;
      updateControls();
    };
  });
  updateControls();
}
function updateControls() {
  let o = objects.find((x) => x.id === selected);
  if ($("editText")) $("editText").value = o?.text || "";
  if ($("editColor")) $("editColor").value = o?.color || "#392b5c";
  if ($("editSize")) $("editSize").value = o?.size || 30;
}
function editObj(field, val) {
  let o = objects.find((x) => x.id === selected);
  if (!o) return;
  snapshot();
  o[field] = field === "size" ? +val : val;
  drawCanvas();
}
function deleteObj() {
  if (!selected) return;
  snapshot();
  objects = objects.filter((o) => o.id !== selected);
  selected = null;
  drawCanvas();
}
function undo() {
  if (!history.length) return;
  objects = JSON.parse(history.pop());
  selected = null;
  drawCanvas();
}
function editorUI(title, description, canvasClass = "") {
  return `<section class="panel"><h3>${title}</h3><p class="mini">${description}</p><div class="editor"><div><div class="tools"><button onclick="addObj('text','Tu título aquí')">＋ Agregar texto</button><button onclick="addObj('shape','','#7254d8');objects.at(-1).shape='rect';drawCanvas()">＋ Rectángulo</button><button onclick="addObj('shape','','#ef8b40');objects.at(-1).shape='circle';drawCanvas()">＋ Círculo</button><button onclick="addObj('shape','','#39a58b');objects.at(-1).shape='triangle';drawCanvas()">＋ Triángulo</button><button class="secondary" onclick="undo()">↶ Deshacer</button><button class="danger" onclick="deleteObj()">Eliminar seleccionado</button></div><hr style="border:0;border-top:1px solid var(--line);margin:15px 0"><div class="control"><label>Texto seleccionado</label><input id="editText" placeholder="Selecciona un texto" oninput="editObj('text',this.value)"></div><div class="control"><label>Color</label><input id="editColor" type="color" value="#392b5c" oninput="editObj('color',this.value)"></div><div class="control"><label>Tamaño</label><input id="editSize" type="range" min="12" max="64" value="30" oninput="editObj('size',this.value)"></div><div class="mini">Arrastra los elementos dentro del lienzo para ubicarlos.</div></div><div class="canvas-area"><div class="canvas ${canvasClass}" id="canvas"></div></div></div><div class="actions"><button class="secondary" onclick="downloadCanvas()">Descargar diseño PNG</button><span class="mini">Selecciona y mueve los elementos para organizar tu composición.</span></div></section>`;
}
function downloadCanvas() {
  let c = $("canvas");
  if (!c) return;
  let w = 1000,
    h = 750,
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 100 75"><rect width="100" height="75" fill="white"/>${objects.map((o) => (o.type === "text" ? `<text x="${o.x}" y="${o.y + (o.size / 30) * 2}" fill="${o.color}" font-size="${o.size / 10}" font-weight="${o.bold ? 900 : 500}">${escapeXML(o.text)}</text>` : `<rect x="${o.x}" y="${o.y}" width="${o.size / 2}" height="${o.size / 2}" fill="${o.color}" rx="2"/>`)).join("")}</svg>`;
  let blob = new Blob([svg], { type: "image/svg+xml" }),
    url = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.href = url;
  a.download = "mi-pieza-kroma.svg";
  a.click();
  URL.revokeObjectURL(url);
}
function escapeXML(s) {
  return String(s || "").replace(
    /[<>&"]/g,
    (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" })[c],
  );
}
function activity2() {
  if (!answers.flyerInit) {
    baseEditor("flyer");
    answers.flyerInit = true;
    addObj("text", "¡OFERTA ESPECIAL!", "#392b5c");
    addObj("text", "Producto o servicio", "#e87536");
    addObj("text", "$ 00.000", "#21865b");
  }
  let body = `<section class="panel"><h3>Tu encargo</h3><p>Crea un volante para promocionar un producto o servicio. Incluye un título llamativo, qué ofreces, precio o beneficio y una forma de contacto.</p><div class="hint">💡 Un buen volante responde rápido: ¿qué ofreces?, ¿por qué me interesa? y ¿cómo puedo obtenerlo?</div><div class="rubric"><label><input type="checkbox" id="r1"> Tiene un título que llama la atención.</label><label><input type="checkbox" id="r2"> Explica el producto o servicio.</label><label><input type="checkbox" id="r3"> Incluye precio o beneficio.</label><label><input type="checkbox" id="r4"> Tiene datos de contacto o llamado a la acción.</label></div></section>${editorUI("Mesa de diseño: volante", "Personaliza los textos, agrega formas y organiza los elementos. Selecciona los elementos para editarlos.")}<div class="actions"><button class="secondary" onclick="go(0)">← Actividad anterior</button><button class="primary" onclick="completeEditor([ 'r1','r2','r3','r4' ],'flyer')">Terminar volante y continuar →</button></div><div class="feedback" id="fb"></div>`;
  frame(
    "Aplicar",
    "Diseña un volante",
    "Ahora eres diseñador/a: construye una pieza clara y atractiva para promocionar una oferta.",
    body,
  );
  drawCanvas();
}
function completeEditor(ids, key) {
  let missing = ids.some((id) => !$(id)?.checked);
  if (objects.filter((o) => o.type === "text" && o.text.trim()).length < 2) {
    $("fb").className = "feedback error";
    $("fb").textContent =
      "Agrega al menos dos textos para que tu diseño comunique una idea.";
    return;
  }
  if (missing) {
    $("fb").className = "feedback error";
    $("fb").textContent =
      "Revisa la lista de requisitos y marca cada punto cuando esté presente en tu diseño.";
    return;
  }
  answers[key + "Done"] = true;
  completed[current] = true;
  go(current + 1);
}
function activity3() {
  if (!answers.socialInit) {
    baseEditor("social");
    answers.socialInit = true;
    addObj("text", "¡NO TE LO PIERDAS!", "#8b2c67");
    addObj("text", "Una idea para compartir", "#392b5c");
  }
  let body = `<section class="panel"><h3>Tu encargo</h3><p>Diseña una publicación cuadrada para redes sociales. Puede promocionar un evento, producto o actividad. Adapta el mensaje para que se entienda en pocos segundos.</p><div class="hint">💡 En redes, el mensaje debe ser breve, visual y fácil de recordar. Prioriza una idea principal.</div><div class="rubric"><label><input type="checkbox" id="s1"> El formato es cuadrado y está bien organizado.</label><label><input type="checkbox" id="s2"> Hay una frase principal breve.</label><label><input type="checkbox" id="s3"> El diseño tiene un elemento visual que acompaña el mensaje.</label><label><input type="checkbox" id="s4"> Se entiende qué se promociona.</label></div></section>${editorUI("Mesa de diseño: publicación", "Crea una publicación visual. Mantén una jerarquía clara entre frase principal y detalles.", "square")}<div class="actions"><button class="secondary" onclick="go(1)">← Actividad anterior</button><button class="primary" onclick="completeEditor(['s1','s2','s3','s4'],'social')">Terminar publicación y continuar →</button></div><div class="feedback" id="fb"></div>`;
  frame(
    "Aplicar",
    "Publica tu idea",
    "Transforma una idea en una publicación digital pensada para captar la atención.",
    body,
  );
  drawCanvas();
}
function activity4() {
  let body = `<section class="panel"><h3>Diagnóstico: este diseño necesita ayuda</h3><p>Observa los problemas de esta pieza: demasiados mensajes compiten entre sí, el texto tiene poco contraste y los elementos están desordenados.</p><div style="max-width:570px;margin:15px auto;padding:20px;background:#f0c7c7;color:#c7b2b2;min-height:210px;display:grid;gap:8px;text-align:center;transform:rotate(-1deg);box-shadow:0 4px 12px #0002"><div style="font-size:34px;color:#c9b6b6;font-weight:900">¡¡¡GRAN EVENTO!!!</div><div style="font-size:25px;color:#e2d1d1">MÚSICA / COMIDA / PREMIOS / BAILE</div><div style="font-size:14px;color:#c6baba">NO TE LO PIERDAS COMPRA YA VEN CON TODOS HABRÁ MUCHAS COSAS</div><div style="font-size:30px;color:#d6caca">SÁBADO 6 PM</div></div><div class="hint">💡 No tienes que añadir más elementos: mejora la pieza tomando decisiones. ¿Qué debe leerse primero? ¿Qué información sobra? ¿Cómo aumentas el contraste?</div></section><section class="panel"><h3>Reto de mejora</h3><p>Recrea una versión mejorada en el lienzo. Elimina el ruido visual y crea una jerarquía clara.</p><div class="rubric"><label><input type="checkbox" id="e1"> Dejé un solo mensaje principal.</label><label><input type="checkbox" id="e2"> Organicé la información en orden de importancia.</label><label><input type="checkbox" id="e3"> Usé colores con buen contraste.</label><label><input type="checkbox" id="e4"> Eliminé información repetida o innecesaria.</label></div></section>${editorUI("Rediseña la pieza", "Usa el lienzo para construir una versión más legible. Agrega textos y formas, cambia colores y distribuye los elementos.")}<div class="actions"><button class="secondary" onclick="go(2)">← Actividad anterior</button><button class="primary" onclick="completeEditor(['e1','e2','e3','e4'],'repair')">Entregar mejora y continuar →</button></div><div class="feedback" id="fb"></div>`;
  if (!answers.repairInit) {
    baseEditor("repair");
    answers.repairInit = true;
    addObj("text", "FESTIVAL DE MÚSICA", "#392b5c");
    addObj("text", "Sábado · 6:00 p. m.", "#21865b");
    addObj("text", "Entrada libre · ¡Te esperamos!", "#e87536");
  }
  frame(
    "Analizar y evaluar",
    "Arregla la pieza",
    "Detecta errores de comunicación visual y toma decisiones para que el diseño funcione mejor.",
    body,
  );
  drawCanvas();
}
function activity5() {
  let body = `<section class="panel"><h3>Desafío final: una campaña, dos formatos</h3><p>Imagina que debes promover una jornada cultural en tu institución. Crea dos piezas que compartan nombre, colores y mensaje: un afiche y una publicación cuadrada para redes.</p><div class="hint">💡 Una campaña se reconoce porque sus piezas parecen parte de una misma familia, aunque tengan formatos distintos.</div><div class="rubric"><label><input type="checkbox" id="c1"> El afiche comunica el nombre y propósito de la jornada.</label><label><input type="checkbox" id="c2"> La publicación conserva el mismo estilo visual.</label><label><input type="checkbox" id="c3"> Ambas piezas comparten colores y mensaje.</label><label><input type="checkbox" id="c4"> La información principal se entiende fácilmente.</label></div></section><section class="panel"><h3>Pieza 1 · Afiche</h3><p class="mini">Crea la versión principal de tu campaña.</p><div class="canvas-area"><div class="canvas" id="canvas"></div></div><div class="tools" style="display:grid;grid-template-columns:repeat(3,1fr);margin-top:12px"><button onclick="addObj('text','JORNADA CULTURAL')">＋ Texto</button><button onclick="addObj('shape','','#7254d8')">＋ Forma</button><button onclick="deleteObj()">Eliminar</button></div><div class="control"><label>Editar texto seleccionado</label><input id="editText" oninput="editObj('text',this.value)"></div><div class="control"><label>Color seleccionado</label><input id="editColor" type="color" oninput="editObj('color',this.value)"></div></section><section class="panel"><h3>Pieza 2 · Publicación para redes</h3><p class="mini">Repite el nombre, los colores y la idea central en un formato cuadrado.</p><div class="canvas-area"><div class="canvas square" id="canvas2"></div></div><div class="tools" style="display:grid;grid-template-columns:repeat(2,1fr);margin-top:12px"><button onclick="canvasTarget='canvas2';addObj('text','JORNADA CULTURAL')">＋ Texto para publicación</button><button onclick="canvasTarget='canvas2';addObj('shape','','#7254d8')">＋ Forma para publicación</button></div></section><div class="actions"><button class="secondary" onclick="go(3)">← Actividad anterior</button><button class="primary" onclick="completeCampaign()">Entregar campaña y finalizar ✓</button></div><div class="feedback" id="fb"></div>`;
  if (!answers.campaignInit) {
    baseEditor("campaign");
    answers.campaignInit = true;
    answers.campaign2 = [];
    addObj("text", "JORNADA CULTURAL", "#392b5c");
    addObj("text", "Arte · Música · Comunidad", "#e87536");
  }
  frame(
    "Crear",
    "Crea tu pequeña campaña",
    "Integra lo aprendido: diseña dos piezas coherentes para comunicar una misma campaña.",
    body,
  );
  drawCanvas("canvas");
  drawSecond();
}
let canvasTarget = "canvas";
function drawSecond() {
  let c = $("canvas2");
  if (!c) return;
  c.innerHTML = (answers.campaign2 || [])
    .map(
      (o) =>
        `<div class="obj" style="left:${o.x}%;top:${o.y}%;color:${o.color};font-size:${o.size}px;font-weight:900">${o.text || ""}</div>`,
    )
    .join("");
}
function completeCampaign() {
  if (["c1", "c2", "c3", "c4"].some((id) => !$(id).checked)) {
    $("fb").className = "feedback error";
    $("fb").textContent =
      "Antes de entregar, revisa los cuatro criterios de tu campaña.";
    return;
  }
  if (objects.filter((o) => o.type === "text").length < 2) {
    $("fb").className = "feedback error";
    $("fb").textContent = "Completa el afiche con al menos dos textos.";
    return;
  }
  completed[4] = true;
  nav();
  $("fb").className = "feedback success";
  $("fb").textContent =
    "¡Felicitaciones! Has completado el taller de creación de piezas gráficas.";
  $("main").insertAdjacentHTML(
    "beforeend",
    '<section class="panel" style="text-align:center"><div style="font-size:42px">🏆</div><h2>¡Taller completado!</h2><p>Reconociste formatos, diseñaste piezas, mejoraste una composición y creaste una campaña visual.</p><button class="secondary" onclick="go(0)">Volver a revisar el taller</button></section>',
  );
}
nav();
render();

/* Puente con la plataforma KROMA: avisa a la página principal del progreso del estudiante. */
(function () {
  var K = "piezas",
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
      send(d, 5, d === 5);
    } catch (e) {}
  }
  read();
  setInterval(read, 600);
})();
