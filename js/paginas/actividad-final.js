/* Puente con la plataforma KROMA: avisa a la página principal del progreso del estudiante. */
const questions = [
  {
    course: "Teoría del color",
    q: "¿Qué se entiende por colores primarios en el modelo tradicional RYB utilizado en artes plásticas?",
    opts: [
      "Colores que se obtienen al mezclar dos colores secundarios",
      "Colores que no se obtienen mediante la mezcla de otros colores de ese modelo",
      "Colores que siempre producen el mayor contraste",
      "Colores que contienen blanco y negro",
    ],
    a: 1,
    why: "En el modelo tradicional RYB, rojo, amarillo y azul se consideran primarios porque sirven como base para obtener otros colores.",
  },
  {
    course: "Teoría del color",
    q: "¿Qué efecto suele producir el uso de colores complementarios juntos?",
    opts: [
      "Bajo contraste visual",
      "Contraste marcado y mayor tensión visual",
      "Ausencia de diferencias cromáticas",
      "Una paleta necesariamente monocromática",
    ],
    a: 1,
    why: "Los colores complementarios se ubican opuestos en el círculo cromático y suelen generar un contraste fuerte.",
  },
  {
    course: "Teoría del color",
    q: "¿Cuál es una característica habitual de los colores cálidos?",
    opts: [
      "Se asocian con sensaciones de energía, cercanía o dinamismo",
      "Siempre transmiten tranquilidad y frialdad",
      "Son únicamente los colores con poca saturación",
      "No pueden utilizarse en piezas publicitarias",
    ],
    a: 0,
    why: "Rojos, naranjas y amarillos suelen asociarse con energía, calidez y dinamismo, aunque el significado depende del contexto.",
  },
  {
    course: "Teoría del color",
    q: "En diseño, ¿para qué sirve principalmente el contraste de color?",
    opts: [
      "Para hacer que todos los elementos tengan el mismo peso",
      "Para dificultar la lectura del contenido",
      "Para diferenciar elementos y mejorar la jerarquía y legibilidad",
      "Para eliminar la identidad visual",
    ],
    a: 2,
    why: "El contraste ayuda a distinguir elementos, destacar información y facilitar la lectura.",
  },
  {
    course: "Teoría del color",
    q: "¿Qué describe mejor una paleta monocromática?",
    opts: [
      "Una combinación de colores opuestos en el círculo cromático",
      "Variaciones de un mismo tono mediante cambios de valor y saturación",
      "Una selección aleatoria de todos los colores",
      "Una paleta compuesta solo por colores primarios",
    ],
    a: 1,
    why: "Una paleta monocromática parte de un solo tono y utiliza sus variaciones de claridad y saturación.",
  },
  {
    course: "Tipografía",
    q: "¿Qué es la jerarquía tipográfica?",
    opts: [
      "El uso de una sola fuente en todos los textos",
      "La organización de textos por importancia mediante tamaño, peso y estilo",
      "La decoración de letras con ilustraciones",
      "La separación de palabras con espacios aleatorios",
    ],
    a: 1,
    why: "La jerarquía tipográfica guía la lectura y permite reconocer títulos, subtítulos y textos secundarios.",
  },
  {
    course: "Tipografía",
    q: "¿Qué característica suele tener una tipografía serif?",
    opts: [
      "No tiene remates en los extremos de los trazos",
      "Tiene pequeños remates o terminaciones en los extremos de algunos trazos",
      "Está formada exclusivamente por símbolos",
      "Solo puede utilizarse en pantallas",
    ],
    a: 1,
    why: "Las serifas son pequeños remates presentes en los extremos de determinados trazos de las letras.",
  },
  {
    course: "Tipografía",
    q: "¿Qué se debe priorizar al elegir una tipografía para un texto informativo extenso?",
    opts: [
      "La legibilidad en el tamaño y soporte donde se publicará",
      "Que tenga muchos adornos",
      "Que sea difícil de reconocer",
      "Que todas las letras tengan formas diferentes",
    ],
    a: 0,
    why: "La legibilidad permite que el público lea y comprenda el contenido sin esfuerzo innecesario.",
  },
  {
    course: "Tipografía",
    q: "¿Qué es el interlineado?",
    opts: [
      "El espacio entre caracteres de una palabra",
      "El espacio vertical entre líneas de texto",
      "El espacio entre dos columnas",
      "El grosor de los trazos de una fuente",
    ],
    a: 1,
    why: "El interlineado es la distancia vertical entre líneas y afecta la comodidad de lectura.",
  },
  {
    course: "Tipografía",
    q: "¿Cuál es una buena práctica al combinar tipografías en una pieza gráfica?",
    opts: [
      "Usar muchas fuentes distintas para cada palabra",
      "Combinar fuentes con funciones diferenciadas y mantener coherencia",
      "Elegir fuentes similares en todo aspecto para que no haya jerarquía",
      "Cambiar de tipografía en cada párrafo sin criterio",
    ],
    a: 1,
    why: "Una combinación limitada y coherente ayuda a crear contraste y jerarquía sin generar desorden.",
  },
  {
    course: "Composición gráfica",
    q: "¿Qué principio ayuda a distribuir elementos para crear una sensación de estabilidad visual?",
    opts: ["Equilibrio", "Distorsión", "Saturación", "Degradado"],
    a: 0,
    why: "El equilibrio distribuye el peso visual de los elementos y aporta estabilidad a la composición.",
  },
  {
    course: "Composición gráfica",
    q: "¿Qué función cumple la alineación en una composición?",
    opts: [
      "Hace que los elementos parezcan colocados sin relación",
      "Crea conexiones visuales y orden entre los elementos",
      "Elimina los espacios vacíos",
      "Obliga a centrar todo el contenido",
    ],
    a: 1,
    why: "La alineación establece relaciones visuales y contribuye a que el diseño se perciba organizado.",
  },
  {
    course: "Composición gráfica",
    q: "¿Qué es el espacio negativo o espacio en blanco?",
    opts: [
      "Un error que siempre debe rellenarse",
      "El espacio libre alrededor o entre los elementos de diseño",
      "Una zona que debe ser necesariamente blanca",
      "Un espacio reservado solo para texto",
    ],
    a: 1,
    why: "El espacio negativo ayuda a separar elementos, mejorar la legibilidad y dar respiración visual.",
  },
  {
    course: "Composición gráfica",
    q: "¿Qué recurso permite dirigir primero la mirada hacia un elemento importante?",
    opts: [
      "Jerarquía visual",
      "Repetición sin intención",
      "Reducir todos los elementos al mismo tamaño",
      "Eliminar el contraste",
    ],
    a: 0,
    why: "La jerarquía visual organiza los elementos según su importancia y guía el recorrido de lectura.",
  },
  {
    course: "Composición gráfica",
    q: "¿Qué aporta la proximidad cuando se agrupan elementos relacionados?",
    opts: [
      "Hace que se perciban como un conjunto o grupo",
      "Los convierte automáticamente en elementos decorativos",
      "Impide reconocer relaciones",
      "Elimina la estructura de la página",
    ],
    a: 0,
    why: "La proximidad indica relación entre elementos y facilita comprender la organización de la información.",
  },
  {
    course: "Identidad visual",
    q: "¿Qué es la identidad visual de una marca o proyecto?",
    opts: [
      "Únicamente el nombre escrito de la marca",
      "El conjunto de elementos visuales que permiten reconocerla y comunicar su personalidad",
      "Una publicación aislada para redes sociales",
      "La lista de productos que vende una empresa",
    ],
    a: 1,
    why: "La identidad visual integra recursos como logotipo, color, tipografía, formas e imágenes para construir reconocimiento.",
  },
  {
    course: "Identidad visual",
    q: "¿Cuál es la función principal de un logotipo dentro de una identidad visual?",
    opts: [
      "Identificar y representar visualmente una marca o proyecto",
      "Reemplazar todos los textos de una pieza",
      "Garantizar que el producto sea de buena calidad",
      "Servir únicamente como decoración",
    ],
    a: 0,
    why: "El logotipo es un identificador visual que ayuda a reconocer una marca.",
  },
  {
    course: "Identidad visual",
    q: "¿Por qué es importante mantener consistencia en colores y tipografías de una marca?",
    opts: [
      "Para que cada publicación parezca de una marca distinta",
      "Para fortalecer el reconocimiento y la unidad visual",
      "Para impedir que la marca evolucione",
      "Para utilizar siempre el mismo diseño sin adaptaciones",
    ],
    a: 1,
    why: "La consistencia hace que las distintas piezas se reconozcan como parte de una misma identidad.",
  },
  {
    course: "Identidad visual",
    q: "Antes de diseñar una identidad visual, ¿qué conviene definir?",
    opts: [
      "El público, propósito, personalidad y valores que se desean comunicar",
      "Solo los efectos de moda",
      "La cantidad de imágenes que se van a descargar",
      "El tamaño final de todas las publicaciones, sin conocer su uso",
    ],
    a: 0,
    why: "Comprender la marca y su público permite tomar decisiones visuales coherentes con lo que se quiere comunicar.",
  },
  {
    course: "Identidad visual",
    q: "¿Qué es una guía o manual de identidad visual?",
    opts: [
      "Un catálogo de precios",
      "Un documento que establece reglas de uso de los elementos visuales de una marca",
      "Un archivo que contiene únicamente fotografías",
      "Una lista de tendencias de diseño",
    ],
    a: 1,
    why: "La guía documenta elementos y normas para aplicar la identidad de manera consistente.",
  },
  {
    course: "Creación de piezas gráficas",
    q: "¿Qué debe definirse antes de comenzar a crear una pieza gráfica?",
    opts: [
      "El propósito de comunicación y el público al que va dirigida",
      "La cantidad de efectos que se utilizarán",
      "El color favorito del diseñador, sin más información",
      "La ubicación de todos los adornos",
    ],
    a: 0,
    why: "El objetivo y el público determinan el mensaje, el formato y las decisiones visuales.",
  },
  {
    course: "Creación de piezas gráficas",
    q: "¿Qué información debe tener prioridad en un afiche que anuncia un evento?",
    opts: [
      "Datos esenciales como nombre del evento, fecha, lugar y llamado a la acción",
      "Solo elementos decorativos",
      "El nombre del programa utilizado para diseñarlo",
      "Una explicación extensa del proceso de diseño",
    ],
    a: 0,
    why: "La información esencial permite que el público comprenda rápidamente qué sucede, cuándo y dónde.",
  },
  {
    course: "Creación de piezas gráficas",
    q: "¿Por qué es importante adaptar una pieza gráfica al formato de publicación?",
    opts: [
      "Porque cada soporte puede tener dimensiones y condiciones de lectura diferentes",
      "Porque todos los formatos tienen exactamente las mismas medidas",
      "Para evitar revisar la legibilidad",
      "Para que el diseño pierda proporción",
    ],
    a: 0,
    why: "Una pieza debe responder al soporte: impresión, redes sociales, pantalla u otro medio.",
  },
  {
    course: "Creación de piezas gráficas",
    q: "¿Qué se recomienda hacer antes de entregar una pieza gráfica final?",
    opts: [
      "Revisar ortografía, legibilidad, resolución y coherencia visual",
      "Exportarla sin revisar",
      "Agregar elementos hasta ocupar todos los espacios",
      "Cambiar todos los colores al azar",
    ],
    a: 0,
    why: "La revisión final ayuda a detectar errores de contenido y problemas técnicos o visuales.",
  },
  {
    course: "Creación de piezas gráficas",
    q: "¿Qué significa que una pieza gráfica tenga un llamado a la acción (CTA)?",
    opts: [
      "Que invita al público a realizar una acción concreta",
      "Que contiene únicamente el logotipo",
      "Que utiliza obligatoriamente colores cálidos",
      "Que no presenta información principal",
    ],
    a: 0,
    why: "Un CTA orienta al público hacia una acción, por ejemplo inscribirse, comprar, visitar o compartir.",
  },
];
const exam = document.getElementById("exam");
const progress = document.getElementById("progress");
const progressText = document.getElementById("progressText");
const result = document.getElementById("result");
const certificate = document.getElementById("certificate");
let submitted = false;

function renderExam() {
  const courses = [...new Set(questions.map((q) => q.course))];
  exam.innerHTML = courses
    .map((course, ci) => {
      const qs = questions
        .map((q, i) => ({ ...q, index: i }))
        .filter((q) => q.course === course);
      return `<section class="panel"><div class="course-title"><h2>${ci + 1}. ${course}</h2><span>5 preguntas</span></div>
   ${qs
     .map(
       (q, j) => `<article class="question" id="question-${q.index}">
    <div class="qtop">PREGUNTA ${j + 1} DE 5</div>
    <h3>${q.q}</h3>
    <div class="options">${q.opts
      .map(
        (opt, k) => `<label class="option" id="option-${q.index}-${k}">
     <input type="radio" name="q${q.index}" value="${k}">
     <span>${String.fromCharCode(65 + k)}. ${opt}</span>
    </label>`,
      )
      .join("")}</div>
   </article>`,
     )
     .join("")}
  </section>`;
    })
    .join("");
  exam.querySelectorAll("input[type=radio]").forEach((input) =>
    input.addEventListener("change", () => {
      if (submitted) return;
      const idx = Number(input.name.slice(1));
      document
        .querySelectorAll(`input[name="${input.name}"]`)
        .forEach((el) =>
          el.closest(".option").classList.toggle("selected", el.checked),
        );
      updateProgress();
    }),
  );
  updateProgress();
}
function updateProgress() {
  const answered = questions.filter((q, i) =>
    document.querySelector(`input[name="q${i}"]:checked`),
  ).length;
  progress.style.width = (answered / questions.length) * 100 + "%";
  progressText.textContent = `${answered} de ${questions.length} preguntas respondidas`;
}
function escapeHTML(s) {
  return String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
document.getElementById("submitBtn").addEventListener("click", () => {
  if (submitted) return;
  const answers = questions.map((q, i) =>
    document.querySelector(`input[name="q${i}"]:checked`),
  );
  const missing = answers.filter((a) => !a).length;
  if (missing) {
    alert(
      `Te faltan ${missing} pregunta(s) por responder. Completa todas antes de calificar.`,
    );
    const first = answers.findIndex((a) => !a);
    document
      .getElementById(`question-${first}`)
      .scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  submitted = true;
  let correct = 0;
  const courseStats = {};
  questions.forEach((q, i) => {
    const chosen = Number(answers[i].value);
    const ok = chosen === q.a;
    if (ok) correct++;
    if (!courseStats[q.course])
      courseStats[q.course] = { correct: 0, total: 0 };
    courseStats[q.course].total++;
    if (ok) courseStats[q.course].correct++;
    const card = document.getElementById(`question-${i}`);
    card.querySelectorAll("input").forEach((el) => (el.disabled = true));
    card.querySelectorAll(".option").forEach((el, k) => {
      if (k === q.a) el.style.borderColor = "#65b58c";
      if (k === chosen && !ok) el.style.borderColor = "#d97883";
    });
  });
  const percent = Math.round((correct / questions.length) * 100);
  const passed = percent >= 80;
  result.className = "result " + (passed ? "pass" : "fail");
  result.style.display = "block";
  result.innerHTML = `<div class="scoreline"><div class="score">${percent}%</div><div class="status">${passed ? "¡Examen aprobado!" : "Examen no aprobado"}</div></div>
 <p>Obtuviste <b>${correct} de ${questions.length} respuestas correctas</b>. ${passed ? "Alcanzaste el mínimo de aprobación de 80%." : "Necesitas al menos 20 respuestas correctas (80%). Puedes revisar tus respuestas y volver a intentarlo."}</p>
 <h3>Resultado por curso</h3>
 <div class="summary">${Object.entries(courseStats)
   .map(
     ([name, s]) =>
       `<div class="stat"><b>${Math.round((s.correct / s.total) * 100)}%</b><span>${escapeHTML(name)} · ${s.correct}/5 correctas</span></div>`,
   )
   .join("")}</div>
 <div class="review"><h3>Revisión de respuestas</h3>${questions
   .map((q, i) => {
     const chosen = Number(answers[i].value),
       ok = chosen === q.a;
     return `<div class="review-item"><b class="${ok ? "correct" : "incorrect"}">${i + 1}. ${ok ? "Correcta" : "Incorrecta"} · ${escapeHTML(q.course)}</b>
   <div>${escapeHTML(q.q)}</div>
   <div>Tu respuesta: ${escapeHTML(q.opts[chosen])}</div>
   ${!ok ? `<div>Respuesta correcta: <b>${escapeHTML(q.opts[q.a])}</b></div>` : ""}
   <div class="muted">${escapeHTML(q.why)}</div></div>`;
   })
   .join("")}</div>`;
  certificate.style.display = passed ? "block" : "none";
  parent.postMessage(
    {
      kroma: 1,
      type: "final",
      passed: passed,
      percent: percent,
      correct: correct,
      total: questions.length,
    },
    "*",
  );
  document.getElementById("submitBtn").disabled = true;
  result.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.getElementById("showCertificateBtn").addEventListener("click", () => {
  const preview = document.getElementById("certificatePreview");
  preview.hidden = false;
  fitCertName(document.getElementById("certName"), KROMA_NAME);
  document.getElementById("showCertificateBtn").textContent =
    "Ocultar certificado";
  document.getElementById("showCertificateBtn").onclick = () => {
    preview.hidden = true;
    document.getElementById("showCertificateBtn").textContent =
      "Ver mi certificado";
    document.getElementById("showCertificateBtn").onclick = null;
  };
  preview.scrollIntoView({ behavior: "smooth", block: "center" });
});
document.getElementById("printCertificateBtn").addEventListener("click", () => {
  window.print();
});

document.getElementById("resetBtn").addEventListener("click", () => {
  if (
    !confirm(
      "¿Quieres reiniciar el examen? Se borrarán todas tus respuestas y el resultado actual.",
    )
  )
    return;
  submitted = false;
  result.style.display = "none";
  result.innerHTML = "";
  certificate.style.display = "none";
  document.getElementById("submitBtn").disabled = false;
  renderExam();
  window.scrollTo({ top: 0, behavior: "smooth" });
});
renderExam();

/* Nombre del estudiante (llega desde la plataforma) y ajuste del certificado. */
const KROMA_NAME = new URLSearchParams(location.search).get("nombre") || "";
function fitCertName(el, name) {
  if (!el) return;
  var s = el.firstElementChild;
  s.textContent = name;
  var z = 5.8,
    g = 0;
  el.style.fontSize = z + "cqw";
  while (s.offsetWidth > el.clientWidth && z > 1.6 && g++ < 80) {
    z -= 0.15;
    el.style.fontSize = z + "cqw";
  }
}
