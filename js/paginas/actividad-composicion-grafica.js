/* Lógica de la página. */
const poster = document.getElementById("poster");
const hint = document.getElementById("posterHint");
const emptyInspector = document.getElementById("emptyInspector");
const editControls = document.getElementById("editControls");
let selected = null,
  count = 0,
  z = 2,
  currentBg = "#ffffff";

const presets = {
  title: {
    text: "DISEÑA\nTU MUNDO",
    size: 54,
    color: "#7546d8",
    font: "Arial, sans-serif",
    weight: "900",
    top: 24,
    left: 9,
  },
  subtitle: {
    text: "Las ideas también se escriben.",
    size: 22,
    color: "#281747",
    font: "Georgia, serif",
    weight: "700",
    top: 55,
    left: 10,
  },
  body: {
    text: "Crea • Imagina • Comunica",
    size: 15,
    color: "#665779",
    font: "Verdana, sans-serif",
    weight: "400",
    top: 68,
    left: 10,
  },
  label: {
    text: "NUEVA COLECCIÓN ✦",
    size: 13,
    color: "#e34f91",
    font: "Arial, sans-serif",
    weight: "900",
    top: 14,
    left: 10,
  },
};
function addText(type, x = null, y = null) {
  const p = presets[type];
  if (!p) return;
  const el = document.createElement("div");
  el.className = "poster-item";
  el.dataset.id = ++count;
  el.textContent = p.text;
  el.style.fontFamily = p.font;
  el.style.fontSize = p.size + "px";
  el.style.color = p.color;
  el.style.fontWeight = p.weight;
  el.style.left = (x ?? p.left) + "%";
  el.style.top = (y ?? p.top) + "%";
  el.style.zIndex = ++z;
  el.style.letterSpacing = "0px";
  el.style.textAlign = "left";
  el.dataset.type = type;
  el.dataset.bg = "transparent";
  const dot = document.createElement("span");
  dot.className = "resize-dot";
  el.appendChild(dot);
  // text node remains separate to make resizing/export straightforward
  el.addEventListener("pointerdown", startMove);
  el.addEventListener("click", (e) => {
    e.stopPropagation();
    select(el);
  });
  poster.appendChild(el);
  hint.style.display = "none";
  select(el);
  $("status").textContent = "ELEMENTO AÑADIDO · ¡EDÍTALO!";
}
function $(id) {
  return document.getElementById(id);
}
function select(el) {
  if (selected) selected.classList.remove("selected");
  selected = el;
  el.classList.add("selected");
  el.style.zIndex = ++z;
  emptyInspector.hidden = true;
  editControls.hidden = false;
  $("selectedLabel").textContent = "TEXTO " + el.dataset.id;
  $("textContent").value = el.childNodes[0]?.textContent || el.textContent;
  $("fontFamily").value = el.style.fontFamily;
  $("fontSize").value = parseInt(el.style.fontSize) || 48;
  $("sizeValue").textContent = $("fontSize").value + " px";
  $("fontColor").value = rgbToHex(getComputedStyle(el).color);
  $("itemBg").value =
    el.dataset.bg && el.dataset.bg !== "transparent"
      ? el.dataset.bg
      : "#ffffff";
  $("boldBtn").classList.toggle(
    "active",
    parseInt(el.style.fontWeight) >= 700 || el.style.fontWeight === "bold",
  );
  $("italicBtn").classList.toggle("active", el.style.fontStyle === "italic");
  $("alignBtn").classList.toggle("active", el.style.textAlign === "center");
  $("letterSpacing").value = parseInt(el.style.letterSpacing) || 0;
  $("spacingValue").textContent = $("letterSpacing").value + " px";
}
function rgbToHex(rgb) {
  const nums = rgb.match(/\d+/g);
  if (!nums || nums.length < 3) return "#7546d8";
  return (
    "#" +
    nums
      .slice(0, 3)
      .map((n) => Number(n).toString(16).padStart(2, "0"))
      .join("")
  );
}
function updateSelected() {
  if (!selected) return;
  selected.childNodes[0].textContent = $("textContent").value;
  selected.style.fontFamily = $("fontFamily").value;
  selected.style.fontSize = $("fontSize").value + "px";
  $("sizeValue").textContent = $("fontSize").value + " px";
  selected.style.color = $("fontColor").value;
  const bg = $("itemBg").value;
  selected.dataset.bg = bg;
  selected.style.background = bg === "#ffffff" ? "transparent" : bg;
  selected.style.fontWeight = $("boldBtn").classList.contains("active")
    ? "900"
    : "400";
  selected.style.fontStyle = $("italicBtn").classList.contains("active")
    ? "italic"
    : "normal";
  selected.style.textAlign = $("alignBtn").classList.contains("active")
    ? "center"
    : "left";
  selected.style.letterSpacing = $("letterSpacing").value + "px";
  $("spacingValue").textContent = $("letterSpacing").value + " px";
}
[
  "textContent",
  "fontFamily",
  "fontSize",
  "fontColor",
  "itemBg",
  "letterSpacing",
].forEach((id) => $(id).addEventListener("input", updateSelected));
["boldBtn", "italicBtn", "alignBtn"].forEach((id) =>
  $(id).addEventListener("click", () => {
    $(id).classList.toggle("active");
    updateSelected();
  }),
);
$("duplicateBtn").addEventListener("click", () => {
  if (!selected) return;
  const clone = selected.cloneNode(true);
  clone.dataset.id = ++count;
  clone.style.left = Math.min(80, parseFloat(selected.style.left) + 4) + "%";
  clone.style.top = Math.min(88, parseFloat(selected.style.top) + 5) + "%";
  clone.style.zIndex = ++z;
  clone.classList.remove("selected");
  clone.addEventListener("pointerdown", startMove);
  clone.addEventListener("click", (e) => {
    e.stopPropagation();
    select(clone);
  });
  poster.appendChild(clone);
  select(clone);
  $("status").textContent = "COPIA CREADA";
});
function deleteSelected() {
  if (!selected) return;
  selected.remove();
  selected = null;
  emptyInspector.hidden = false;
  editControls.hidden = true;
  $("selectedLabel").textContent = "SIN SELECCIÓN";
  if (!poster.querySelector(".poster-item")) hint.style.display = "grid";
  $("status").textContent = "ELEMENTO ELIMINADO";
}
$("deleteBtn").addEventListener("click", deleteSelected);
$("frontBtn").addEventListener("click", () => {
  if (selected) {
    selected.style.zIndex = ++z;
    $("status").textContent = "ELEMENTO AL FRENTE";
  }
});
$("swatches").addEventListener("click", (e) => {
  const b = e.target.closest(".swatch");
  if (!b) return;
  currentBg = b.dataset.color;
  poster.style.backgroundColor = currentBg;
  document
    .querySelectorAll(".swatch")
    .forEach((s) => s.classList.toggle("active", s === b));
});
$("gridBtn").addEventListener("click", () => {
  poster.classList.toggle("grid-on");
  $("gridBtn").textContent = poster.classList.contains("grid-on")
    ? "▦ Ocultar cuadrícula"
    : "▦ Ver cuadrícula";
});
poster.addEventListener("click", () => {
  if (selected) selected.classList.remove("selected");
  selected = null;
  emptyInspector.hidden = false;
  editControls.hidden = true;
  $("selectedLabel").textContent = "SIN SELECCIÓN";
});
// Drag blocks to the stage or click to create.
document.querySelectorAll(".block[data-type]").forEach((block) => {
  block.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("text/plain", block.dataset.type);
    e.dataTransfer.effectAllowed = "copy";
  });
  block.addEventListener("click", () => addText(block.dataset.type));
});
document.querySelectorAll(".block[data-action]").forEach((block) => {
  block.addEventListener("click", () => {
    if (!selected) {
      $("status").textContent = "PRIMERO SELECCIONA UN TEXTO";
      return;
    }
    const action = block.dataset.action;
    if (action === "center") {
      $("alignBtn").classList.add("active");
      updateSelected();
    }
    if (action === "bigger") {
      $("fontSize").value = Math.min(100, Number($("fontSize").value) + 8);
      updateSelected();
    }
    if (action === "color") {
      $("fontColor").value =
        selected.style.color === "#7546d8" ? "#e34f91" : "#7546d8";
      updateSelected();
    }
    if (action === "duplicate") $("duplicateBtn").click();
    $("status").textContent = "ACCIÓN APLICADA · ¡SIGUE CREANDO!";
  });
});
poster.addEventListener("dragover", (e) => {
  e.preventDefault();
  poster.style.outline = "3px solid #7546d8";
});
poster.addEventListener("dragleave", () => (poster.style.outline = "none"));
poster.addEventListener("drop", (e) => {
  e.preventDefault();
  poster.style.outline = "none";
  const type = e.dataTransfer.getData("text/plain");
  if (!presets[type]) return;
  const r = poster.getBoundingClientRect();
  addText(
    type,
    Math.max(0, Math.min(90, ((e.clientX - r.left) / r.width) * 100)),
    Math.max(0, Math.min(90, ((e.clientY - r.top) / r.height) * 100)),
  );
});
// Drag text objects around the poster.
let moving = null,
  offsetX = 0,
  offsetY = 0;
function startMove(e) {
  if (e.target.classList.contains("resize-dot")) return;
  e.stopPropagation();
  select(e.currentTarget);
  moving = e.currentTarget;
  const r = moving.getBoundingClientRect();
  offsetX = e.clientX - r.left;
  offsetY = e.clientY - r.top;
  moving.setPointerCapture(e.pointerId);
  moving.addEventListener("pointermove", moveItem);
  moving.addEventListener("pointerup", stopMove, { once: true });
  moving.addEventListener("pointercancel", stopMove, { once: true });
}
function moveItem(e) {
  if (!moving) return;
  const r = poster.getBoundingClientRect();
  const x = Math.max(
    0,
    Math.min(r.width - moving.offsetWidth, e.clientX - r.left - offsetX),
  );
  const y = Math.max(
    0,
    Math.min(r.height - moving.offsetHeight, e.clientY - r.top - offsetY),
  );
  moving.style.left = (x / r.width) * 100 + "%";
  moving.style.top = (y / r.height) * 100 + "%";
}
function stopMove() {
  if (!moving) return;
  moving.removeEventListener("pointermove", moveItem);
  moving = null;
}
$("resetBtn").addEventListener("click", () => {
  poster.querySelectorAll(".poster-item").forEach((el) => el.remove());
  selected = null;
  count = 0;
  z = 2;
  currentBg = "#ffffff";
  poster.style.backgroundColor = currentBg;
  poster.classList.remove("grid-on");
  hint.style.display = "grid";
  emptyInspector.hidden = false;
  editControls.hidden = true;
  $("selectedLabel").textContent = "SIN SELECCIÓN";
  document
    .querySelectorAll(".swatch")
    .forEach((s, i) => s.classList.toggle("active", i === 0));
  $("gridBtn").textContent = "▦ Ver cuadrícula";
  $("status").textContent = "LIENZO REINICIADO";
});
// Export poster to PNG with a clean canvas.
$("downloadBtn").addEventListener("click", () => {
  const w = 1000,
    h = 1250,
    canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = currentBg;
  ctx.fillRect(0, 0, w, h);
  const items = [...poster.querySelectorAll(".poster-item")].sort(
    (a, b) => (parseInt(a.style.zIndex) || 0) - (parseInt(b.style.zIndex) || 0),
  );
  const bounds = poster.getBoundingClientRect();
  items.forEach((el) => {
    const left = (parseFloat(el.style.left) / 100) * w,
      top = (parseFloat(el.style.top) / 100) * h;
    const size = (parseFloat(el.style.fontSize) || 30) * (w / bounds.width);
    const lines = (el.childNodes[0]?.textContent || el.textContent).split("\n");
    const family = el.style.fontFamily || "Arial";
    const weight = el.style.fontWeight || "400";
    const style = el.style.fontStyle || "normal";
    ctx.font = `${style} ${weight} ${size}px ${family}`;
    ctx.fillStyle = el.style.color || "#281747";
    ctx.textBaseline = "top";
    ctx.textAlign = el.style.textAlign || "left";
    const spacing = parseFloat(el.style.letterSpacing) || 0;
    let y = top;
    lines.forEach((line) => {
      let x = left;
      if (ctx.textAlign === "center")
        x = left + (el.offsetWidth / 2) * (w / bounds.width);
      if (ctx.textAlign === "right")
        x = left + el.offsetWidth * (w / bounds.width);
      if (spacing === 0) ctx.fillText(line, x, y);
      else {
        let chars = [...line],
          total =
            chars.reduce((n, ch) => n + ctx.measureText(ch).width, (n = 0)) +
            spacing * (chars.length - 1);
        if (ctx.textAlign === "center") x -= total / 2;
        else if (ctx.textAlign === "right") x -= total;
        chars.forEach((ch) => {
          ctx.fillText(ch, x, y);
          x += ctx.measureText(ch).width + spacing * (w / bounds.width);
        });
      }
      y += size * 1.08;
    });
  });
  const link = document.createElement("a");
  link.download = "mi-afiche-kroma.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
  $("status").textContent = "DISEÑO DESCARGADO · PNG";
});
// A starter sample so the learner can explore immediately.
addText("title", 9, 25);
addText("subtitle", 10, 56);
addText("label", 10, 15);
select([...poster.querySelectorAll(".poster-item")][0]);

/* Puente con la plataforma KROMA: avisa a la página principal del progreso del estudiante. */
(function () {
  var m = function (d, c) {
    parent.postMessage(
      {
        kroma: 1,
        type: "progress",
        key: "composicion",
        done: d,
        total: 1,
        complete: c,
      },
      "*",
    );
  };
  m(0, false);
  document.getElementById("downloadBtn").addEventListener("click", function () {
    if (document.querySelectorAll(".poster-item").length) m(1, true);
  });
})();
