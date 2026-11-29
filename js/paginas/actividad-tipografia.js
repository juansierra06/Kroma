/* Lógica de la página. */
const completed = [false, false, false];
let current = 0;
function updateProgress() {
  const n = completed.filter(Boolean).length;
  document.getElementById("progressText").textContent = n + " de 3";
  document.getElementById("progressFill").style.width = (n / 3) * 100 + "%";
}
function showActivity(n) {
  current = n;
  document
    .querySelectorAll(".activity")
    .forEach((el, i) => el.classList.toggle("hidden", i !== n));
  document.getElementById("completion").classList.add("hidden");
  for (let i = 0; i < 3; i++) {
    const s = document.getElementById("step" + (i + 1));
    s.classList.toggle("active", i === n);
    s.classList.toggle("done", completed[i]);
    s.querySelector(".num").textContent = completed[i] ? "✓" : i + 1;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function feedback(id, ok, msg) {
  const el = document.getElementById(id);
  el.className = "feedback show " + (ok ? "good" : "bad");
  el.textContent = msg;
}
function pass(n) {
  completed[n] = true;
  updateProgress();
  document.getElementById(
    n === 0 ? "next1" : n === 1 ? "next2" : "finishButton",
  ).disabled = false;
  document.getElementById("step" + (n + 1)).classList.add("done");
}
document.getElementById("next1").onclick = () => {
  if (completed[0]) showActivity(1);
};
document.getElementById("next2").onclick = () => {
  if (completed[1]) showActivity(2);
};
document.getElementById("finishButton").onclick = () => {
  if (completed[2]) {
    document
      .querySelectorAll(".activity")
      .forEach((x) => x.classList.add("hidden"));
    document.getElementById("completion").classList.remove("hidden");
    for (let i = 0; i < 3; i++)
      document.getElementById("step" + (i + 1)).classList.add("done");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

// Actividad 1: editor de anuncio
const posterTitle = document.getElementById("posterTitle"),
  posterSub = document.getElementById("posterSub"),
  posterInfo = document.getElementById("posterInfo");
function updatePoster() {
  posterTitle.style.fontFamily = document.getElementById("fontTitle").value;
  posterTitle.style.fontSize =
    document.getElementById("titleSize").value + "px";
  posterTitle.style.fontWeight = document.getElementById("weight").value;
  posterSub.style.fontFamily = document.getElementById("fontSub").value;
  document.getElementById("poster").style.textAlign =
    document.getElementById("alignment").value;
  document.getElementById("sizeOut").value =
    document.getElementById("titleSize").value + " px";
}
["fontTitle", "fontSub", "titleSize", "weight", "alignment"].forEach((id) =>
  document.getElementById(id).addEventListener("input", updatePoster),
);
document.getElementById("resetPoster").onclick = () => {
  document.getElementById("fontTitle").value = "Roboto";
  document.getElementById("fontSub").value = "Poppins";
  document.getElementById("titleSize").value = 42;
  document.getElementById("weight").value = 900;
  document.getElementById("alignment").value = "center";
  updatePoster();
  document.getElementById("feedback1").className = "feedback";
  document.getElementById("next1").disabled = true;
  completed[0] = false;
  updateProgress();
};
document.getElementById("checkPoster").onclick = () => {
  const size = +document.getElementById("titleSize").value,
    weight = +document.getElementById("weight").value,
    f1 = document.getElementById("fontTitle").value,
    f2 = document.getElementById("fontSub").value;
  let checks = [size >= 34, weight >= 700, f1 !== f2];
  let score = checks.filter(Boolean).length;
  if (score === 3) {
    feedback(
      "feedback1",
      true,
      "¡Buen trabajo! Tu anuncio tiene un título destacado, un peso tipográfico firme y contraste entre las familias elegidas. Has cumplido el reto.",
    );
    pass(0);
  } else {
    feedback(
      "feedback1",
      false,
      "Todavía puedes mejorar tu composición. Asegúrate de que el título tenga al menos 34 px, utiliza un peso negrita o extra negrita y combina dos familias tipográficas diferentes.",
    );
  }
};

// Actividad 2: ordenar tarjetas con drag/drop y selección táctil
const correctOrder = ["title", "place", "date", "detail"];
let selectedCard = null;
function attachCard(card) {
  card.addEventListener("dragstart", (e) => {
    selectedCard = card;
    card.classList.add("dragging");
    e.dataTransfer.setData("text/plain", card.dataset.id);
  });
  card.addEventListener("dragend", () => card.classList.remove("dragging"));
  card.addEventListener("click", () => {
    if (selectedCard === card) {
      card.style.outline = "";
      selectedCard = null;
      return;
    }
    document
      .querySelectorAll(".sort-card")
      .forEach((c) => (c.style.outline = ""));
    selectedCard = card;
    card.style.outline = "2px solid #5148c5";
  });
}
document.querySelectorAll(".sort-card").forEach(attachCard);
document.querySelectorAll(".drop-slot").forEach((slot) => {
  slot.addEventListener("dragover", (e) => {
    e.preventDefault();
    slot.classList.add("over");
  });
  slot.addEventListener("dragleave", () => slot.classList.remove("over"));
  slot.addEventListener("drop", (e) => {
    e.preventDefault();
    slot.classList.remove("over");
    const id = e.dataTransfer.getData("text/plain");
    const card = document.querySelector('.sort-card[data-id="' + id + '"]');
    if (card) placeCard(card, slot);
  });
  slot.addEventListener("click", () => {
    if (selectedCard) {
      placeCard(selectedCard, slot);
      selectedCard.style.outline = "";
      selectedCard = null;
    }
  });
});
function placeCard(card, slot) {
  const existing = slot.querySelector(".sort-card");
  if (existing) {
    document.getElementById("sortBank").appendChild(existing);
  }
  slot.querySelector(".slot-hint")?.remove();
  slot.appendChild(card);
}
function resetSort() {
  const bank = document.getElementById("sortBank");
  [...document.querySelectorAll(".sort-card")].forEach((c) =>
    bank.appendChild(c),
  );
  document.querySelectorAll(".drop-slot").forEach((s) => {
    s.innerHTML =
      '<span class="slot-number">' +
      s.dataset.slot +
      '</span><span class="slot-hint">' +
      [
        "Mayor importancia: título",
        "Información complementaria",
        "Dato del evento",
        "Detalle adicional",
      ][+s.dataset.slot - 1] +
      "</span>";
  });
  document.getElementById("feedback2").className = "feedback";
  document.getElementById("next2").disabled = true;
  completed[1] = false;
  updateProgress();
}
document.getElementById("resetSort").onclick = resetSort;
document.getElementById("checkSort").onclick = () => {
  const slots = [...document.querySelectorAll(".drop-slot")];
  const order = slots.map(
    (s) => s.querySelector(".sort-card")?.dataset.id || "",
  );
  if (order.every((v, i) => v === correctOrder[i])) {
    feedback(
      "feedback2",
      true,
      "¡Excelente! Organizaste el mensaje desde el elemento de mayor importancia hasta los detalles complementarios. Esa es la lógica de la jerarquía tipográfica.",
    );
    pass(1);
  } else {
    feedback(
      "feedback2",
      false,
      "La composición todavía no tiene una jerarquía clara. Coloca primero el título principal, después el lugar, luego la fecha y hora, y finalmente la información adicional. Puedes mover las tarjetas e intentarlo de nuevo.",
    );
  }
};

// Actividad 3: dibujo en canvas y comparación aproximada por similitud de silueta
const canvas = document.getElementById("drawCanvas"),
  ctx = canvas.getContext("2d");
let drawing = false,
  tool = "pencil",
  strokes = [],
  currentStroke = [];
let targetChar = "A";
function drawSetup() {
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  strokes.forEach((s) => drawStroke(s));
}
function drawStroke(s) {
  if (!s.points.length) return;
  ctx.beginPath();
  ctx.moveTo(s.points[0].x, s.points[0].y);
  for (let p of s.points.slice(1)) ctx.lineTo(p.x, p.y);
  ctx.strokeStyle = s.erase ? "#fff" : "#29234f";
  ctx.lineWidth = s.erase ? 34 : 13;
  ctx.stroke();
}
function coords(e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - r.left) * canvas.width) / r.width,
    y: ((e.clientY - r.top) * canvas.height) / r.height,
  };
}
canvas.addEventListener("pointerdown", (e) => {
  drawing = true;
  canvas.setPointerCapture(e.pointerId);
  currentStroke = { erase: tool === "eraser", points: [coords(e)] };
  drawStroke(currentStroke);
});
canvas.addEventListener("pointermove", (e) => {
  if (!drawing) return;
  currentStroke.points.push(coords(e));
  drawSetup();
  drawStroke(currentStroke);
});
function endDraw() {
  if (drawing) {
    drawing = false;
    strokes.push(currentStroke);
    currentStroke = [];
  }
}
canvas.addEventListener("pointerup", endDraw);
canvas.addEventListener("pointercancel", endDraw);
document.getElementById("pencilTool").onclick = () => setTool("pencil");
document.getElementById("eraserTool").onclick = () => setTool("eraser");
function setTool(t) {
  tool = t;
  document
    .getElementById("pencilTool")
    .classList.toggle("selected", t === "pencil");
  document
    .getElementById("eraserTool")
    .classList.toggle("selected", t === "eraser");
}
document.getElementById("undoTool").onclick = () => {
  strokes.pop();
  drawSetup();
};
document.getElementById("clearTool").onclick = () => {
  strokes = [];
  drawSetup();
  document.getElementById("feedback3").className = "feedback";
  document.getElementById("finishButton").disabled = true;
  completed[2] = false;
  updateProgress();
};
function targetImage(ch) {
  const c = document.createElement("canvas");
  c.width = canvas.width;
  c.height = canvas.height;
  const x = c.getContext("2d");
  x.fillStyle = "#fff";
  x.fillRect(0, 0, c.width, c.height);
  x.fillStyle = "#29234f";
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.font = "bold 340px Georgia";
  x.fillText(ch, c.width / 2, c.height / 2 + 8);
  return c;
}
function normalizeMask(source) {
  const c = document.createElement("canvas");
  c.width = 48;
  c.height = 48;
  const x = c.getContext("2d");
  x.fillStyle = "#fff";
  x.fillRect(0, 0, 48, 48);
  const sc = source
    .getContext("2d")
    .getImageData(0, 0, source.width, source.height);
  let minX = source.width,
    minY = source.height,
    maxX = 0,
    maxY = 0;
  for (let y = 0; y < source.height; y += 2)
    for (let xx = 0; xx < source.width; xx += 2) {
      let i = (y * source.width + xx) * 4;
      if (sc.data[i] < 190) {
        minX = Math.min(minX, xx);
        maxX = Math.max(maxX, xx);
        minY = Math.min(minY, y);
        maxY = Math.max(maxY, y);
      }
    }
  if (maxX <= minX || maxY <= minY) return null;
  const pad = 4,
    scale = Math.min(
      (48 - pad * 2) / (maxX - minX),
      (48 - pad * 2) / (maxY - minY),
    );
  const w = (maxX - minX) * scale,
    h = (maxY - minY) * scale;
  x.drawImage(
    source,
    minX,
    minY,
    maxX - minX,
    maxY - minY,
    (48 - w) / 2,
    (48 - h) / 2,
    w,
    h,
  );
  const d = x.getImageData(0, 0, 48, 48).data;
  let mask = [];
  for (let i = 0; i < d.length; i += 4) mask.push(d[i] < 180 ? 1 : 0);
  return mask;
}
function similarity(a, b) {
  if (!a || !b) return 0;
  let inter = 0,
    aa = 0,
    bb = 0;
  for (let i = 0; i < a.length; i++) {
    if (a[i]) aa++;
    if (b[i]) bb++;
    if (a[i] && b[i]) inter++;
  }
  return aa + bb ? (2 * inter) / (aa + bb) : 0;
}
function setReference(ch) {
  targetChar = ch;
  document.getElementById("referenceLetter").textContent = ch;
  strokes = [];
  drawSetup();
  document.getElementById("feedback3").className = "feedback";
  document.getElementById("finishButton").disabled = true;
  completed[2] = false;
  updateProgress();
}
document.getElementById("newLetter").onclick = () =>
  setReference(targetChar === "A" ? "B" : targetChar === "B" ? "M" : "A");
document.getElementById("checkDrawing").onclick = () => {
  const user = normalizeMask(canvas),
    ref = normalizeMask(targetImage(targetChar));
  const score = Math.round(similarity(user, ref) * 100);
  document.getElementById("drawHint").textContent =
    "Similitud aproximada: " + score + "%";
  if (score >= 28) {
    feedback(
      "feedback3",
      true,
      "¡Buen intento! La forma general de tu letra se parece a la referencia (" +
        score +
        "% de similitud aproximada). Has completado el reto.",
    );
    pass(2);
  } else {
    feedback(
      "feedback3",
      false,
      "Tu dibujo todavía se aleja de la forma de referencia (" +
        score +
        "% de similitud aproximada). Observa la estructura, vuelve a intentarlo y procura mantener las proporciones generales.",
    );
  }
};
drawSetup();
updatePoster();
updateProgress();

/* Puente con la plataforma KROMA: avisa a la página principal del progreso del estudiante. */
(function () {
  var K = "tipografia",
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
      send(
        d,
        3,
        !document.getElementById("completion").classList.contains("hidden"),
      );
    } catch (e) {}
  }
  read();
  setInterval(read, 600);
})();
