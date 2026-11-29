/* Páginas que se cargan dentro del visor (carpetas lecciones/ y actividades/) */
const DOCS = {
  "lesson-color": "lecciones/leccion-teoria-del-color.html",
  "lesson-tipografia": "lecciones/leccion-tipografia.html",
  "lesson-composicion": "lecciones/leccion-composicion-grafica.html",
  "lesson-identidad": "lecciones/leccion-identidad-visual.html",
  "lesson-piezas": "lecciones/leccion-creacion-de-piezas-graficas.html",
  "activity-color": "actividades/actividad-teoria-del-color.html",
  "activity-tipografia": "actividades/actividad-tipografia.html",
  "activity-composicion": "actividades/actividad-composicion-grafica.html",
  "activity-identidad": "actividades/actividad-identidad-visual.html",
  "activity-piezas": "actividades/actividad-creacion-de-piezas-graficas.html",
  "activity-final": "actividades/actividad-final.html",
};
const CERT_IMG = "assets/img/certificado/certificado-reconocimiento.jpg";
const COURSES = [
  {
    id: "color",
    t: "Teoría del color",
    tag: "Fundamentos",
    art: "◉",
    cls: "yellow",
    d: "Aprende sobre el círculo cromático, armonías y combinaciones.",
    act: "Laboratorio del color",
  },
  {
    id: "tipografia",
    t: "Tipografía",
    tag: "Fundamentos",
    art: "Aa",
    cls: "",
    d: "Conoce las letras, sus formas y cómo organizarlas visualmente.",
    act: "Laboratorio tipográfico",
  },
  {
    id: "composicion",
    t: "Composición gráfica",
    tag: "Fundamentos",
    art: "▦",
    cls: "blue",
    d: "Organiza imágenes, textos y formas para comunicar con claridad.",
    act: "Mi espacio de diseño",
  },
  {
    id: "identidad",
    t: "Identidad visual",
    tag: "Marca",
    art: "✦",
    cls: "pink",
    d: "Descubre cómo una marca construye una imagen reconocible.",
    act: "Construye la identidad de una marca",
  },
  {
    id: "piezas",
    t: "Creación de piezas gráficas",
    tag: "Creación visual",
    art: "✎",
    cls: "yellow",
    d: "Diseña afiches, volantes y publicaciones aplicando lo aprendido.",
    act: "Taller de creación de piezas gráficas",
  },
];
const COURSE_QUIZ_BANK = [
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
const $ = (s) => document.querySelector(s);
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
/* ===== Cuentas de usuario (guardadas en este navegador) =====
   - Las cuentas viven en localStorage; la contraseña se guarda como hash (PBKDF2 + sal), nunca en texto plano.
   - El progreso de cada usuario se guarda aparte: kroma.progress.<usuario>. */
const USERS_KEY = "kroma.users",
  SESSION_KEY = "kroma.session",
  PROG_PREFIX = "kroma.progress.",
  LEGACY_KEY = "kroma.v1";
const USER_RE = /^[\p{L}\p{N}._-]{3,20}$/u;
let KEY = "",
  USER = null;
const blankS = () => ({ name: "", acts: {}, last: "", quiz: {} });
let S = blankS();
const rd = (k, d) => {
  try {
    const v = JSON.parse(localStorage.getItem(k));
    return v == null ? d : v;
  } catch (e) {
    return d;
  }
};
const wr = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
    return true;
  } catch (e) {
    return false;
  }
};
const getUsers = () => {
  const u = rd(USERS_KEY, {});
  return u && typeof u === "object" ? u : {};
};
const ukey = (n) => String(n).trim().toLowerCase();
const save = () => {
  if (KEY) wr(KEY, S);
};
const hex = (b) =>
  [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
function randSalt() {
  const a = new Uint8Array(16);
  if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(a);
  else for (let i = 0; i < 16; i++) a[i] = Math.floor(Math.random() * 256);
  return hex(a);
}
/* Respaldo para navegadores sin crypto.subtle (p. ej. páginas abiertas sin https). Menos robusto que PBKDF2. */
function fallbackHash(s) {
  let h1 = 0xdeadbeef,
    h2 = 0x41c6ce57;
  for (let r = 0; r < 3000; r++)
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
  h1 =
    Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^
    Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 =
    Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^
    Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (
    (h2 >>> 0).toString(16).padStart(8, "0") +
    (h1 >>> 0).toString(16).padStart(8, "0")
  );
}
async function hashPass(pass, salt, alg) {
  if (alg !== "f1" && window.crypto && crypto.subtle) {
    try {
      const enc = new TextEncoder(),
        k = await crypto.subtle.importKey(
          "raw",
          enc.encode(pass),
          "PBKDF2",
          false,
          ["deriveBits"],
        );
      const bits = await crypto.subtle.deriveBits(
        {
          name: "PBKDF2",
          salt: enc.encode(salt),
          iterations: 150000,
          hash: "SHA-256",
        },
        k,
        256,
      );
      return "p1:" + hex(bits);
    } catch (e) {}
  }
  if (alg === "p1") return null;
  return "f1:" + fallbackHash(salt + ":" + pass);
}
const checkPass = async (u, pass) => {
  const h = await hashPass(pass, u.salt, String(u.hash).slice(0, 2));
  return h !== null && h === u.hash;
};

function loadSession(k) {
  const u = getUsers()[k];
  USER = k;
  KEY = PROG_PREFIX + k;
  S = Object.assign(blankS(), rd(KEY, {}));
  S.name = u.name;
}
function storeSession(k, remember) {
  try {
    sessionStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(SESSION_KEY);
    (remember ? localStorage : sessionStorage).setItem(SESSION_KEY, k);
  } catch (e) {}
}
async function signup(name, pass, pass2, remember) {
  name = name.trim();
  if (!USER_RE.test(name))
    return "El usuario debe tener entre 3 y 20 caracteres: letras, números, punto, guion o guion bajo (sin espacios).";
  if (pass.length < 6) return "La contraseña debe tener al menos 6 caracteres.";
  if (pass !== pass2) return "Las contraseñas no coinciden.";
  const users = getUsers(),
    k = ukey(name);
  if (users[k])
    return "Ese nombre de usuario ya existe. Elige otro o inicia sesión.";
  const salt = randSalt(),
    hash = await hashPass(pass, salt);
  users[k] = {
    name,
    salt,
    hash,
    created: new Date().toISOString().slice(0, 10),
  };
  if (!wr(USERS_KEY, users))
    return "No se pudo guardar la cuenta. Revisa que el navegador permita el almacenamiento local.";
  /* Si antes se usaba KROMA solo con nombre, conserva ese avance para la cuenta con el mismo nombre. */
  const old = rd(LEGACY_KEY, null);
  if (
    old &&
    old.name &&
    ukey(old.name) === k &&
    localStorage.getItem(PROG_PREFIX + k) === null
  )
    wr(PROG_PREFIX + k, old);
  loadSession(k);
  save();
  storeSession(k, remember);
  return "";
}
async function doLogin(name, pass, remember) {
  const k = ukey(name),
    u = getUsers()[k];
  if (!k || !pass) return "Escribe tu usuario y tu contraseña.";
  if (!u) return "Usuario o contraseña incorrectos.";
  if (!(await checkPass(u, pass))) return "Usuario o contraseña incorrectos.";
  loadSession(k);
  storeSession(k, remember);
  return "";
}
function logout(msg) {
  save();
  USER = null;
  KEY = "";
  S = blankS();
  commDraft = "";
  commFilter = "all";
  {
    const lb = document.getElementById("lightbox");
    if (lb) lb.hidden = true;
  }
  try {
    sessionStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(SESSION_KEY);
  } catch (e) {}
  closeFrame();
  document.body.classList.remove("is-viewer");
  history.replaceState(null, "", location.pathname + location.search);
  $("#app").hidden = true;
  showWelcome();
  if (msg) toast(msg);
}
const ST = (id) => S.acts[id] || { status: "pending", done: 0, total: 0 };
const LBL = {
  pending: "Pendiente",
  progress: "En progreso",
  done: "Completada",
};
const N = COURSES.length,
  doneN = () => COURSES.filter((c) => ST(c.id).status === "done").length,
  pct = () => Math.round((doneN() / N) * 100);
const FS = () => S.final || (S.final = { status: "pending" }),
  unlocked = () => doneN() === N;
const FLBL = {
  pending: "Pendiente",
  progress: "En progreso",
  done: "Aprobada",
};
const fchip = () =>
  `<span class="k-chip ${FS().status}">${FLBL[FS().status]}</span>`;
const hasLesson = (c) => !!DOCS["lesson-" + c.id];
const chip = (id) => {
  const s = ST(id).status;
  return `<span class="k-chip ${s}">${LBL[s]}</span>`;
};
const stepsTxt = (c) => {
  const s = ST(c.id);
  return s.status === "done"
    ? "terminada"
    : s.total
      ? `${s.done} de ${s.total} pasos`
      : s.status === "progress"
        ? "iniciada"
        : "sin iniciar";
};
const barPct = (c) => {
  const s = ST(c.id);
  return s.status === "done"
    ? 100
    : s.total
      ? Math.round((s.done / s.total) * 100)
      : 0;
};
const current = () =>
  COURSES.find((c) => c.id === S.last && ST(c.id).status === "progress") ||
  COURSES.find((c) => ST(c.id).status === "progress") ||
  null;
const go = (h) => {
  location.hash = h;
};
const verbo = (c) =>
  ({ done: "Repetir", progress: "Continuar", pending: "Comenzar" })[
    ST(c.id).status
  ];

function goNext() {
  const c = current();
  if (c) return go("activity-" + c.id);
  const p = COURSES.find((x) => ST(x.id).status === "pending");
  if (p) return go(hasLesson(p) ? "lesson-" + p.id : "activity-" + p.id);
  if (unlocked() && FS().status !== "done") return go("activity-final");
  go("courses");
}
function showPage(p) {
  if (location.hash === "#" + p) route();
  else go(p);
}

const courseCard = (c) =>
  `<article class="course-card" data-course="${c.id}" onclick="go('course-${c.id}')"><div class="course-art ${c.cls} art-${c.id}" role="img" aria-label="Imagen del curso ${c.t}"></div><span class="course-card__tag">${c.tag}</span><h3>${c.t}</h3><p>${c.d}</p><div class="k-bar"><span style="width:${barPct(c)}%"></span></div>${chip(c.id)}<button type="button">Ver curso →</button></article>`;
const rowAct = (c) =>
  `<div class="k-row"><div><h3>${c.act}</h3><small>${c.t} · ${stepsTxt(c)}</small></div><div class="k-actions">${chip(c.id)}<button class="k-ghost" onclick="go('activity-${c.id}')">${verbo(c)}</button></div></div>`;
const rowLesson = (c) =>
  `<div class="k-row"><div><h3>${c.t}</h3><small>${hasLesson(c) ? "Lección disponible" : "Este curso aún no tiene archivo de lección"}</small></div><div class="k-actions">${hasLesson(c) ? `<button class="k-ghost" onclick="go('lesson-${c.id}')">Abrir lección</button>` : '<span class="k-chip">Sin lección</span>'}<button class="k-ghost" onclick="go('course-${c.id}')">Ver curso</button></div></div>`;
const rowMyLesson = (c) =>
  `<div class="k-row"><div><h3>${c.t}</h3><small>${hasLesson(c) ? "Lección disponible" : "Este curso aún no tiene archivo de lección"}</small></div><div class="k-actions">${hasLesson(c) ? `<button class="k-ghost" onclick="go('lesson-${c.id}')">Abrir lección</button>` : '<span class="k-chip">Sin lección</span>'}</div></div>`;

function renderHome() {
  const n = doneN(),
    p = pct(),
    cur = current();
  const pend = [
    ...COURSES.filter((c) => ST(c.id).status === "progress"),
    ...COURSES.filter((c) => ST(c.id).status === "pending"),
  ];
  $("#homePage").innerHTML = `<div class="content"><div class="content__main">
 <section class="hero"><div class="hero__text"><p class="hero__eyebrow">¡Hola, ${esc(S.name)}! Qué bueno tenerte aquí</p><h1>Aprende. Diseña. Crea.</h1><p>Explora el mundo del diseño gráfico, fortalece tus habilidades y convierte tus ideas en piezas visuales.</p><button class="hero__button" type="button" onclick="goNext()">${cur ? "Continuar: " + esc(cur.act) : n === N ? (FS().status === "done" ? "Repasar mis cursos" : "Presentar la actividad final") : "Comenzar mi aprendizaje"} <span>→</span></button></div><div class="hero__art" aria-hidden="true"><span>✳</span><span>◒</span><span>✦</span></div></section>
 ${finalBanner()}<section class="courses-section"><div class="section-heading"><div><p class="section-eyebrow">Aprende a tu ritmo</p><h2>Cursos</h2></div><button type="button" class="text-button" onclick="showPage('courses')">Ver todos →</button></div><div class="course-grid" id="courseGrid">${COURSES.map(courseCard).join("")}</div></section>
 <div class="bottom-row">
  <section class="card"><p class="section-eyebrow">Sigue aprendiendo</p><h2>Mi aprendizaje</h2>${cur ? `<h3>${esc(cur.act)}</h3><p class="muted">${cur.t} · ${stepsTxt(cur)}</p><div class="k-bar"><span style="width:${barPct(cur)}%"></span></div><button type="button" class="primary-button" onclick="goNext()">Continuar →</button>` : `<p class="muted">${n === N ? "¡Terminaste todas las actividades!" : "Aún no tienes una actividad en progreso. Elige un curso para comenzar."}</p><button type="button" class="primary-button" onclick="goNext()">${n === N ? "Ver mis cursos" : "Comenzar"} →</button>`}</section>
 </div></div>
 <aside class="content__aside">
  <section class="card progress-card"><p class="section-eyebrow">Tu avance</p><h2>Mi progreso</h2><div class="ring-stage"><div class="ring" style="--value:${p}"><div><strong>${p}%</strong><small>completado</small></div></div></div><p class="muted">${n} de ${N} actividades completadas · faltan ${N - n}.</p></section>
  <section class="card"><p class="section-eyebrow">Tu espacio</p><h2>Mis insignias</h2><div class="k-badges">${COURSES.map((c) => `<span class="${ST(c.id).status === "done" ? "on" : ""}" title="${esc(c.t)}">${ST(c.id).status === "done" ? "✦" : "✧"}</span>`).join("")}</div><p class="muted">Cada actividad completada desbloquea una insignia.</p></section>
  <section class="card"><p class="section-eyebrow">Organiza tu tiempo</p><h2>Próximas actividades</h2>${pend.length ? `<ul class="k-pending">${pend.map((c) => `<li><span class="k-dot ${ST(c.id).status}"></span><div><strong>${esc(c.act)}</strong><small>${c.t} · ${LBL[ST(c.id).status]}</small></div></li>`).join("")}</ul>` : unlocked() && FS().status !== "done" ? '<p class="muted">Solo te falta la Actividad final.</p>' : '<p class="muted">No te quedan actividades pendientes. ¡Excelente trabajo!</p>'}</section>
 </aside></div>`;
}
function renderCourses() {
  $("#coursesPage").innerHTML =
    `<div class="content"><div class="content__main"><div class="simple-panel"><p class="section-eyebrow">Tu ruta de aprendizaje</p><h2>Mis cursos</h2><p>Primero estudia cada lección y después pon a prueba lo aprendido en su actividad.</p>
 <h3 style="margin:22px 0 10px">Lecciones</h3><div class="k-list">${COURSES.map(rowMyLesson).join("")}</div>
 <h3 style="margin:26px 0 10px">Actividades</h3><div class="k-list">${COURSES.map(rowAct).join("")}</div>${finalRow()}</div></div></div>`;
}
function renderCourse(id) {
  const c = COURSES.find((x) => x.id === id);
  $("#coursePage").innerHTML =
    `<div class="content"><div class="content__main"><div class="simple-panel"><button class="back-button" type="button" onclick="go('courses')">← Volver a mis cursos</button><p class="section-eyebrow">Curso · ${c.tag}</p><h2>${c.t}</h2><p>${c.d}</p>
 <h3 style="margin:22px 0 10px">Lección</h3><div class="k-list">${rowLesson(c)}</div>
 <h3 style="margin:22px 0 10px">Actividad</h3><div class="k-list">${rowAct(c)}</div></div></div></div>`;
}
function renderActivities() {
  const g = (t, l, e) =>
    `<h3 style="margin:22px 0 10px">${t} (${l.length})</h3>` +
    (l.length
      ? `<div class="k-list">${l.map(rowAct).join("")}</div>`
      : `<p class="muted">${e}</p>`);
  const by = (s) => COURSES.filter((c) => ST(c.id).status === s);
  $("#activitiesPage").innerHTML =
    `<div class="content"><div class="content__main"><div class="simple-panel"><p class="section-eyebrow">Seguimiento</p><h2>Actividades</h2><p>Llevas ${doneN()} de ${N} actividades completadas (${pct()} %).</p><div class="k-bar"><span style="width:${pct()}%"></span></div>${g("En progreso", by("progress"), "No tienes actividades en progreso.")}${g("Pendientes", by("pending"), "No tienes actividades pendientes.")}${g("Completadas", by("done"), "Todavía no has completado ninguna actividad.")}${finalRow()}</div></div></div>`;
}
/* Recursos en PDF: los archivos van en la carpeta "recursos", junto a este HTML */
const RES = [
  {
    id: "intro",
    t: "Introducción al diseño gráfico",
    nota: " · material general",
    f: "Introduccion_al_diseño_grafico.pdf",
    p: 6,
  },
  {
    id: "color",
    t: "Teoría del color",
    nota: "",
    f: "Teoria_Del_Color.pdf",
    p: 3,
  },
  { id: "tipografia", t: "Tipografía", nota: "", f: "Tipografia.pdf", p: 9 },
  {
    id: "composicion",
    t: "Composición gráfica",
    nota: "",
    f: "Composición_Grafica.pdf",
    p: 66,
  },
  {
    id: "identidad",
    t: "Identidad visual",
    nota: "",
    f: "Identidad_Visual.pdf",
    p: 41,
  },
  {
    id: "piezas",
    t: "Creación de piezas gráficas",
    nota: "",
    f: "Creacion_de_piezas_graficas.pdf",
    p: 30,
  },
];
function renderResources() {
  $("#resourcesPage").innerHTML =
    `<div class="content"><div class="content__main"><div class="simple-panel"><h2>Recursos</h2><p>Aquí encuentras el material de apoyo en PDF de cada curso. Los videos y enlaces de consulta están dentro de cada lección.</p><div class="k-list" style="margin-top:14px">${RES.map((r) => `<div class="k-row"><div><h3>${r.t}</h3><small>PDF · ${r.p} páginas${r.nota}</small></div><button class="k-ghost" onclick="go('resource-${r.id}')">Abrir PDF</button></div>`).join("")}</div></div></div></div>`;
}
function openPdf(id) {
  const r = RES.find((x) => x.id === id),
    url = "recursos/" + encodeURI(r.f);
  cur = { kind: "pdf", id };
  document.body.classList.add("is-viewer");
  $("#vTitle").textContent = "Recurso · " + r.t;
  $("#vChip").innerHTML = '<span class="k-chip">PDF</span>';
  $("#vBack").textContent = "← Volver a recursos";
  $("#vBack").onclick = () => go("resources");
  const a = $("#vAlt");
  a.hidden = false;
  a.textContent = "Abrir en pestaña nueva";
  a.onclick = () => window.open(url, "_blank");
  const d = $("#vDl");
  d.hidden = false;
  d.href = url;
  d.setAttribute("download", r.f);
  const h = $("#vHint");
  h.hidden = false;
  h.textContent =
    "¿No se ve el PDF? Debe estar en la carpeta «recursos», junto a este archivo HTML: recursos/" +
    r.f;
  $("#vFrame").src = url;
  fetch(url, { method: "HEAD" })
    .then((res) => {
      if (!res.ok && cur && cur.id === id)
        toast("No se encontró «" + r.f + "» en la carpeta recursos.", 1);
    })
    .catch(() => {});
}
function renderProfile() {
  $("#profilePage").innerHTML =
    `<div class="content"><div class="content__main"><div class="simple-panel"><h2>Mi perfil</h2><p>Usuario: <strong>${esc(S.name)}</strong> · Progreso: ${pct()} %</p><p class="muted">Tu cuenta y tu avance se guardan en este navegador. Para volver a entrar necesitarás tu usuario y tu contraseña.</p>
 <h3 style="margin:22px 0 4px">Cambiar contraseña</h3>
 <div class="profile-form"><input id="pwOld" type="password" placeholder="Contraseña actual" autocomplete="current-password" aria-label="Contraseña actual"><input id="pwNew" type="password" placeholder="Nueva contraseña (mínimo 6)" autocomplete="new-password" aria-label="Nueva contraseña"><input id="pwNew2" type="password" placeholder="Repite la nueva contraseña" autocomplete="new-password" aria-label="Repite la nueva contraseña"><button class="k-ghost" onclick="changePass()">Guardar contraseña</button></div>
 <h3 style="margin:26px 0 4px">Sesión y progreso</h3>
 <div class="k-actions" style="margin-top:10px"><button class="k-ghost" onclick="logout('Sesión cerrada.')">Cerrar sesión</button><button class="k-ghost" onclick="resetAll()">Reiniciar mi progreso</button></div>
 <h3 style="margin:26px 0 4px">Eliminar cuenta</h3><p class="muted">Se borrará tu cuenta, tu progreso y los diseños que publicaste en la comunidad. No se puede deshacer.</p>
 <div class="profile-form"><input id="pwDel" type="password" placeholder="Tu contraseña para confirmar" autocomplete="current-password" aria-label="Contraseña para eliminar la cuenta"><button class="k-ghost k-danger" onclick="deleteAccount()">Eliminar mi cuenta</button></div>
 </div></div></div>`;
}
async function changePass() {
  const a = $("#pwOld").value,
    b = $("#pwNew").value,
    c = $("#pwNew2").value,
    users = getUsers(),
    u = users[USER];
  if (!u) return;
  if (!(await checkPass(u, a)))
    return toast("La contraseña actual no es correcta.", 1);
  if (b.length < 6)
    return toast("La nueva contraseña debe tener al menos 6 caracteres.", 1);
  if (b !== c) return toast("Las contraseñas nuevas no coinciden.", 1);
  u.salt = randSalt();
  u.hash = await hashPass(b, u.salt);
  if (!wr(USERS_KEY, users)) return toast("No se pudo guardar el cambio.", 1);
  ["#pwOld", "#pwNew", "#pwNew2"].forEach((s) => ($(s).value = ""));
  toast("Contraseña actualizada.");
}
async function deleteAccount() {
  const users = getUsers(),
    u = users[USER];
  if (!u) return;
  if (!(await checkPass(u, $("#pwDel").value)))
    return toast("Escribe tu contraseña correcta para eliminar la cuenta.", 1);
  if (
    !confirm(
      '¿Eliminar la cuenta "' +
        u.name +
        '", su progreso y sus diseños? Esta acción no se puede deshacer.',
    )
  )
    return;
  const k = USER,
    name = u.name;
  delete users[k];
  wr(USERS_KEY, users);
  try {
    localStorage.removeItem(PROG_PREFIX + k);
  } catch (e) {}
  wr(
    COMM_KEY,
    getComm().filter((d) => d.user !== k),
  );
  KEY = "";
  logout('La cuenta "' + name + '" se eliminó.');
}
function setUser() {
  $("#uName").textContent = S.name;
  $("#uAvatar").textContent = S.name.charAt(0).toUpperCase();
}
function resetAll() {
  if (
    confirm(
      "¿Seguro que quieres borrar todo tu progreso? Esta acción no se puede deshacer.",
    )
  ) {
    S.acts = {};
    S.last = "";
    S.final = { status: "pending" };
    save();
    route();
    toast("Progreso reiniciado.");
  }
}

let cur = null,
  tt;
function toast(m, bad) {
  const t = $("#toast");
  t.textContent = m;
  t.style.background = bad ? "#c03945" : "#27845e";
  t.hidden = false;
  clearTimeout(tt);
  tt = setTimeout(() => (t.hidden = true), 3500);
}
function closeFrame() {
  const f = $("#vFrame");
  if (
    f.hasAttribute("srcdoc") ||
    (f.getAttribute("src") && f.getAttribute("src") !== "about:blank")
  ) {
    f.removeAttribute("srcdoc");
    f.src = "about:blank";
  }
  cur = null;
}
function openCourseQuiz(id) {
  const c = COURSES.find((x) => x.id === id);
  if (!c) return;
  cur = { kind: "quiz", id };
  document.body.classList.add("is-viewer");
  $("#vTitle").textContent = "Evaluación teórica · " + c.t;
  $("#vBack").textContent = "← Volver a la lección";
  $("#vBack").onclick = () => go("lesson-" + id);
  const a = $("#vAlt");
  a.hidden = true;
  $("#vChip").innerHTML = "";
  const bank = COURSE_QUIZ_BANK.filter((q) => q.course === c.t);
  const shuffled = bank
    .slice()
    .sort(() => Math.random() - 0.5)
    .map((q) => {
      const opts = q.opts
        .map((text, index) => ({ text, correct: index === q.a }))
        .sort(() => Math.random() - 0.5);
      return { ...q, opts, answer: opts.findIndex((o) => o.correct) };
    });
  const quizHtml = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Evaluación teórica</title><style>
 *{box-sizing:border-box}body{margin:0;padding:28px;background:#f7f5fc;color:#29233c;font:16px/1.55 system-ui,Arial}.wrap{max-width:850px;margin:auto}.top,.q{background:white;border:1px solid #e8e1f4;border-radius:18px;padding:22px;margin-bottom:16px;box-shadow:0 5px 18px #34205b0b}.ey{color:#7654d6;font-size:12px;font-weight:800;letter-spacing:1px}.top h1{margin:6px 0 8px;font-size:clamp(24px,4vw,34px)}.muted{color:#716b80}.progress{height:8px;background:#eee9f8;border-radius:20px;overflow:hidden;margin-top:16px}.bar{height:100%;width:0;background:#7654d6;transition:width .2s}.q h3{font-size:17px;margin:0 0 14px}.opt{display:flex;gap:11px;align-items:flex-start;border:1px solid #e5def1;padding:12px 14px;border-radius:12px;margin:9px 0;cursor:pointer}.opt:has(input:checked){border-color:#7654d6;background:#f4f0ff}.opt input{accent-color:#7654d6;margin-top:5px}.actions{display:flex;gap:12px;flex-wrap:wrap}.btn{border:0;border-radius:12px;padding:13px 20px;background:#6544c7;color:white;font-weight:750;cursor:pointer}.btn:disabled{opacity:.45;cursor:not-allowed}.result{display:none;padding:20px;border-radius:14px;background:#f1edff;margin-top:18px}.result.show{display:block}.good{color:#16764a}.bad{color:#a43c4c}@media(max-width:600px){body{padding:14px}.top,.q{padding:17px}}
 </style></head><body><main class="wrap"><section class="top"><div class="ey">ANTES DE CONTINUAR · ${c.t.toUpperCase()}</div><h1>Comprueba lo que aprendiste</h1><p class="muted">Responde las 5 preguntas de selección múltiple. Necesitas mínimo 4 respuestas correctas para desbloquear la actividad. Si no apruebas, podrás intentarlo de nuevo con las preguntas en otro orden.</p><b id="count">0 de 5 respondidas</b><div class="progress"><div class="bar" id="bar"></div></div></section><form id="form">${shuffled.map((q, i) => `<section class="q"><h3>${i + 1}. ${q.q}</h3>${q.opts.map((o, k) => `<label class="opt"><input type="radio" name="q${i}" value="${k}"><span>${o.text}</span></label>`).join("")}</section>`).join("")}<section class="q"><div class="actions"><button class="btn" id="grade" type="submit">Calificar respuestas</button></div><div class="result" id="result" aria-live="polite"></div></section></form></main><script>
 const data=${JSON.stringify(shuffled)};const form=document.getElementById('form'),count=document.getElementById('count'),bar=document.getElementById('bar'),grade=document.getElementById('grade'),result=document.getElementById('result');
 function update(){const n=data.filter((_,i)=>form.querySelector('input[name="q'+i+'"]:checked')).length;count.textContent=n+' de 5 respondidas';bar.style.width=(n/5*100)+'%';grade.disabled=n!==5}form.addEventListener('change',update);update();
 form.addEventListener('submit',e=>{e.preventDefault();let correct=0;data.forEach((q,i)=>{const v=form.querySelector('input[name="q'+i+'"]:checked');if(v&&Number(v.value)===q.answer)correct++});const passed=correct>=4;result.className='result show';result.innerHTML='<h2 class="'+(passed?'good':'bad')+'">'+(passed?'¡Evaluación aprobada!':'Aún no has aprobado')+'</h2><p>Obtuviste <b>'+correct+' de 5</b> respuestas correctas ('+(correct*20)+'%). '+(passed?'Ya puedes continuar a la actividad práctica.':'Necesitas al menos 4 respuestas correctas. Inténtalo nuevamente; el orden de las preguntas y opciones cambiará.')+'</p><button class="btn" type="button" id="again">'+(passed?'Continuar a la actividad':'Volver a intentar')+'</button>';grade.disabled=true;form.querySelectorAll('input').forEach(x=>x.disabled=true);document.getElementById('again').onclick=()=>{parent.postMessage({kroma:1,type:passed?'quizPassed':'quizRetry'},'*')};result.scrollIntoView({behavior:'smooth',block:'center'});});
 <\/script></body></html>`;
  $("#vFrame").srcdoc = quizHtml;
}

function openDoc(kind, id) {
  const c = COURSES.find((x) => x.id === id);
  cur = { kind, id };
  document.body.classList.add("is-viewer");
  $("#vTitle").textContent =
    (kind === "lesson" ? "Lección · " : "Actividad · ") + c.t;
  $("#vBack").textContent = "← Volver al curso";
  $("#vBack").onclick = () => go("course-" + id);
  const a = $("#vAlt");
  a.hidden = false;
  if (kind === "lesson") {
    a.textContent =
      S.quiz && S.quiz[id] ? "Ir a actividad →" : "Realizar evaluación →";
    a.onclick = () =>
      go(S.quiz && S.quiz[id] ? "activity-" + id : "quiz-" + id);
    $("#vChip").innerHTML = "";
  } else {
    if (ST(id).status === "pending")
      S.acts[id] = { status: "progress", done: 0, total: 0 };
    S.last = id;
    save();
    $("#vChip").innerHTML = chip(id);
    if (hasLesson(c)) {
      a.textContent = "Ver lección";
      a.onclick = () => go("lesson-" + id);
    } else a.hidden = true;
  }
  $("#vFrame").src = DOCS[kind + "-" + id];
}
addEventListener("message", (e) => {
  const m = e.data;
  if (!m || !m.kroma || !cur || e.source !== $("#vFrame").contentWindow) return;
  if (m.type === "quizPassed" && cur.kind === "quiz") {
    S.quiz = S.quiz || {};
    S.quiz[cur.id] = true;
    save();
    toast("¡Aprobaste! La actividad ya está desbloqueada.");
    return go("activity-" + cur.id);
  }
  if (m.type === "quizRetry" && cur.kind === "quiz") {
    return openCourseQuiz(cur.id);
  }
  if (m.type === "goActivity" && cur.kind === "lesson")
    return go("activity-" + cur.id);
  if (m.type === "final" && cur.kind === "final") {
    const was = FS().status === "done";
    if (m.passed) {
      if (!was)
        S.final = {
          status: "done",
          percent: m.percent,
          correct: m.correct,
          date: new Date().toISOString().slice(0, 10),
        };
      save();
      $("#vChip").innerHTML = fchip();
      $("#vAlt").hidden = false;
      refreshFinalNav();
      if (!was)
        toast("¡Aprobaste el examen final! Tu certificado ya está disponible.");
    } else {
      if (!was) {
        S.final = {
          status: "progress",
          percent: m.percent,
          correct: m.correct,
        };
        save();
        $("#vChip").innerHTML = fchip();
      }
      toast(
        "No alcanzaste el 80 %. Revisa tus respuestas e inténtalo de nuevo.",
        1,
      );
    }
    return;
  }
  if (m.type === "progress" && cur.kind === "activity" && m.key === cur.id) {
    const was = ST(cur.id).status === "done";
    S.acts[cur.id] = {
      status: was || m.complete ? "done" : "progress",
      done: was ? m.total : m.done,
      total: m.total,
    };
    save();
    $("#vChip").innerHTML = chip(cur.id);
    refreshFinalNav();
    if (m.complete && !was)
      toast(
        unlocked()
          ? "¡Completaste todos los cursos! Se desbloqueó la Actividad final."
          : "¡Actividad completada! Tu progreso general ahora es " +
              pct() +
              " %.",
      );
  }
});

/* ===== Actividad final y certificado ===== */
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
function refreshFinalNav() {
  let a = $("#navFinal");
  const u = unlocked();
  if (u && !a) {
    a = document.createElement("a");
    a.id = "navFinal";
    a.href = "#";
    a.className = "nav__link";
    a.dataset.page = "final";
    a.innerHTML = "★ <span>Actividad final</span>";
    a.addEventListener("click", (e) => {
      e.preventDefault();
      go("activity-final");
    });
    document.querySelector('.nav__link[data-page="activities"]').after(a);
  }
  if (a) {
    a.hidden = !u;
    a.classList.toggle("is-new", u && FS().status !== "done");
  }
}
function finalBanner() {
  if (!unlocked()) return "";
  const f = FS(),
    d = f.status === "done";
  return `<section class="k-final ${d ? "is-done" : ""}"><div><p class="section-eyebrow">${d ? "¡Examen aprobado!" : "¡Lo lograste, " + esc(S.name) + "!"}</p><h2>${d ? "Tu certificado está listo" : "Se desbloqueó la actividad final"}</h2><p>${d ? "Aprobaste con " + f.percent + " %. Tu certificado lleva tu nombre." : "Completaste los 5 cursos. Presenta el examen final (80 % para aprobar) y obtén tu certificado."}</p></div><div class="k-actions">${d ? `<button class="primary-button" onclick="go('certificate')">Ver mi certificado</button><button class="k-ghost" onclick="go('activity-final')">Repetir examen</button>` : `<button class="primary-button" onclick="go('activity-final')">${f.status === "progress" ? "Continuar examen" : "Presentar examen final"} →</button>`}</div></section>`;
}
function finalRow() {
  if (!unlocked()) return "";
  const f = FS(),
    d = f.status === "done";
  return `<h3 style="margin:26px 0 10px">Actividad final</h3><div class="k-list"><div class="k-row"><div><h3>Examen teórico final</h3><small>25 preguntas · 80 % para aprobar${d ? " · aprobado con " + f.percent + " %" : ""}</small></div><div class="k-actions">${fchip()}<button class="k-ghost" onclick="go('activity-final')">${d ? "Repetir" : f.status === "progress" ? "Continuar" : "Comenzar"}</button>${d ? `<button class="k-ghost" onclick="go('certificate')">Ver certificado</button>` : ""}</div></div></div>`;
}
function openFinal() {
  cur = { kind: "final", id: "final" };
  document.body.classList.add("is-viewer");
  $("#vTitle").textContent = "Actividad final · Examen teórico final";
  $("#vBack").textContent = "← Volver al inicio";
  $("#vBack").onclick = () => go("home");
  const a = $("#vAlt");
  a.hidden = FS().status !== "done";
  a.textContent = "Ver mi certificado";
  a.onclick = () => go("certificate");
  if (FS().status === "pending") {
    S.final = { status: "progress" };
    save();
  }
  $("#vChip").innerHTML = fchip();
  $("#vFrame").src =
    DOCS["activity-final"] + "?nombre=" + encodeURIComponent(S.name);
}
function renderCertificate() {
  $("#certificatePage").innerHTML =
    `<div class="content"><div class="content__main"><div class="simple-panel"><button class="back-button" type="button" onclick="go('home')">← Volver al inicio</button><p class="section-eyebrow">Reconocimiento</p><h2>Mi certificado</h2><p class="muted">Certificado de reconocimiento a nombre de ${esc(S.name)}.</p><div class="cert-wrap"><img alt="Certificado de reconocimiento de ProgramArte" src="${CERT_IMG}"><div class="cert-name" id="certName"><span></span></div></div><div class="k-actions" style="margin-top:14px"><button class="k-ghost" onclick="window.print()">Imprimir certificado</button></div></div></div></div>`;
}

/* ===== Comunidad: subir y ver diseños ===== */
const COMM_KEY = "kroma.community";
let commFilter = "all",
  commDraft = "";
const getComm = () => {
  const a = rd(COMM_KEY, []);
  return Array.isArray(a)
    ? a.filter(
        (d) =>
          d &&
          typeof d.img === "string" &&
          d.img.startsWith("data:image/jpeg;base64,"),
      )
    : [];
};
const fmtDate = (s) => {
  const d = new Date(s + "T00:00:00");
  return isNaN(d)
    ? ""
    : d.toLocaleDateString("es", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
};
function processImage(file) {
  return new Promise((res, rej) => {
    if (!/^image\/(jpeg|png|webp|gif)$/.test(file.type))
      return rej("Elige una imagen JPG, PNG, WEBP o GIF.");
    if (file.size > 10 * 1024 * 1024)
      return rej("La imagen pesa más de 10 MB. Elige una más liviana.");
    const url = URL.createObjectURL(file),
      img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const M = 1000,
        r = Math.min(1, M / Math.max(img.width, img.height)),
        w = Math.max(1, Math.round(img.width * r)),
        h = Math.max(1, Math.round(img.height * r));
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const x = c.getContext("2d");
      x.fillStyle = "#fff";
      x.fillRect(0, 0, w, h);
      x.drawImage(img, 0, 0, w, h);
      try {
        res(c.toDataURL("image/jpeg", 0.82));
      } catch (e) {
        rej("No se pudo procesar la imagen.");
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      rej("No se pudo leer la imagen. Prueba con otra.");
    };
    img.src = url;
  });
}
function drawGallery() {
  const all = getComm(),
    mine = all.filter((d) => d.user === USER),
    list = (commFilter === "mine" ? mine : all)
      .slice()
      .sort((a, b) => b.id - a.id);
  const people = new Set(all.map((d) => d.user)).size;
  $("#commCount").textContent = all.length
    ? all.length +
      (all.length === 1 ? " diseño" : " diseños") +
      " de " +
      people +
      (people === 1 ? " estudiante" : " estudiantes")
    : "";
  document.querySelectorAll(".comm-tab").forEach((b) => {
    const on = b.dataset.f === commFilter;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-pressed", String(on));
  });
  $("#commGallery").innerHTML = list.length
    ? `<div class="comm-grid">${list.map((d) => `<article class="comm-card"><button type="button" class="comm-card__img" onclick="openDesign(${+d.id})" aria-label="Ver en grande: ${esc(d.title)}"><img src="${d.img}" alt="Diseño: ${esc(d.title)}" loading="lazy"></button><div class="comm-card__body"><h3>${esc(d.title)}</h3>${d.desc ? `<p>${esc(d.desc)}</p>` : ""}<small>Por <strong>${esc(d.author)}</strong> · ${fmtDate(d.date)}</small>${d.user === USER ? `<button type="button" class="k-ghost k-danger" onclick="delDesign(${+d.id})">Eliminar</button>` : ""}</div></article>`).join("")}</div>`
    : `<div class="comm-empty">${commFilter === "mine" ? "Todavía no has publicado diseños. Sube el primero con el formulario de arriba." : "Aún no hay diseños en la comunidad. ¡Sube el primero!"}</div>`;
}
function renderCommunity() {
  $("#communityPage").innerHTML =
    `<div class="content"><div class="content__main"><div class="simple-panel"><p class="section-eyebrow">Comparte lo que creas</p><h2>Comunidad</h2><p>Sube tus propios diseños y mira los de los demás estudiantes de KROMA.</p>
 <h3 style="margin:22px 0 0">Subir un diseño</h3>
 <div class="comm-form">
  <div class="comm-pick"><button type="button" class="k-ghost" onclick="$('#commFile').click()">Elegir imagen</button><span id="commFileName" class="muted">JPG, PNG, WEBP o GIF · hasta 10 MB</span><input id="commFile" type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden></div>
  <img id="commPreview" class="comm-preview" alt="Vista previa de tu diseño" hidden>
  <input id="commTitle" type="text" maxlength="60" placeholder="Título del diseño" aria-label="Título del diseño">
  <textarea id="commDesc" maxlength="200" placeholder="Cuenta algo sobre tu diseño (opcional)" aria-label="Descripción del diseño"></textarea>
  <p id="commErr" class="comm-err" role="alert" aria-live="polite"></p>
  <div><button type="button" class="primary-button" id="commPublish">Publicar diseño</button></div>
 </div>
 <div class="comm-bar"><div><h3>Galería</h3><small class="muted" id="commCount"></small></div><div class="comm-tabs"><button type="button" class="comm-tab" data-f="all">Todos</button><button type="button" class="comm-tab" data-f="mine">Mis diseños</button></div></div>
 <div id="commGallery"></div></div></div></div>`;
  if (commDraft) {
    const p = $("#commPreview");
    p.src = commDraft;
    p.hidden = false;
    $("#commFileName").textContent = "Imagen lista para publicar";
  }
  $("#commFile").onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    $("#commErr").textContent = "";
    try {
      commDraft = await processImage(f);
      const p = $("#commPreview");
      p.src = commDraft;
      p.hidden = false;
      $("#commFileName").textContent = f.name;
    } catch (m) {
      commDraft = "";
      $("#commPreview").hidden = true;
      $("#commFileName").textContent = "JPG, PNG, WEBP o GIF · hasta 10 MB";
      $("#commErr").textContent =
        typeof m === "string" ? m : "No se pudo cargar la imagen.";
    }
    e.target.value = "";
  };
  $("#commPublish").onclick = publishDesign;
  document.querySelectorAll(".comm-tab").forEach(
    (b) =>
      (b.onclick = () => {
        commFilter = b.dataset.f;
        drawGallery();
      }),
  );
  drawGallery();
}
function publishDesign() {
  const title = $("#commTitle").value.trim(),
    desc = $("#commDesc").value.trim(),
    err = $("#commErr");
  err.textContent = "";
  if (!commDraft)
    return void (err.textContent = "Primero elige la imagen de tu diseño.");
  if (title.length < 3)
    return void (err.textContent = "Ponle un título de al menos 3 letras.");
  const list = getComm();
  list.push({
    id: Date.now(),
    user: USER,
    author: S.name,
    title,
    desc,
    img: commDraft,
    date: new Date().toISOString().slice(0, 10),
  });
  if (!wr(COMM_KEY, list))
    return void (err.textContent =
      "No hay espacio suficiente en el navegador. Elimina algún diseño e inténtalo de nuevo.");
  commDraft = "";
  commFilter = "all";
  renderCommunity();
  toast("¡Tu diseño se publicó en la comunidad!");
}
function delDesign(id) {
  if (
    !confirm(
      "¿Eliminar este diseño de la comunidad? Esta acción no se puede deshacer.",
    )
  )
    return;
  const list = getComm().filter((d) => !(+d.id === id && d.user === USER));
  if (!wr(COMM_KEY, list)) return toast("No se pudo eliminar el diseño.", 1);
  drawGallery();
  toast("Diseño eliminado.");
}
function openDesign(id) {
  const d = getComm().find((x) => +x.id === id);
  if (!d) return;
  $("#lbImg").src = d.img;
  $("#lbImg").alt = "Diseño: " + d.title;
  $("#lbCap").textContent = d.title + " · por " + d.author;
  $("#lightbox").hidden = false;
  $("#lbClose").focus();
}
function closeDesign() {
  $("#lightbox").hidden = true;
  $("#lbImg").removeAttribute("src");
}
const PAGES = {
  home: renderHome,
  courses: renderCourses,
  activities: renderActivities,
  resources: renderResources,
  community: renderCommunity,
  profile: renderProfile,
};
function show(page, nav) {
  document
    .querySelectorAll(".page")
    .forEach((s) => s.classList.remove("active"));
  $("#" + page + "Page").classList.add("active");
  document
    .querySelectorAll(".nav__link")
    .forEach((l) => l.classList.toggle("active", l.dataset.page === nav));
  scrollTo(0, 0);
}
function route() {
  if (!S.name) return;
  refreshFinalNav();
  const h = (location.hash || "#home").slice(1);
  let m;
  document.body.classList.remove("is-viewer");
  $("#vDl").hidden = true;
  $("#vHint").hidden = true;
  closeFrame();
  const ok = (id) => COURSES.some((c) => c.id === id);
  if ((m = h.match(/^resource-(\w+)$/)) && RES.some((r) => r.id === m[1])) {
    openPdf(m[1]);
    return show("viewer", "resources");
  }
  if (h === "activity-final") {
    if (!unlocked()) return go("home");
    openFinal();
    return show("viewer", "final");
  }
  if (h === "certificate") {
    if (FS().status !== "done") return go("home");
    renderCertificate();
    show("certificate", "final");
    fitCertName($("#certName"), S.name);
    return;
  }
  if ((m = h.match(/^quiz-(\w+)$/)) && ok(m[1])) {
    openCourseQuiz(m[1]);
    return show("viewer", "courses");
  }
  if ((m = h.match(/^(lesson|activity)-(\w+)$/)) && ok(m[2])) {
    if (m[1] === "activity" && !(S.quiz && S.quiz[m[2]]))
      return go("quiz-" + m[2]);
    if (DOCS[m[1] + "-" + m[2]]) {
      openDoc(m[1], m[2]);
      return show("viewer", "courses");
    }
    return go("course-" + m[2]);
  }
  if ((m = h.match(/^course-(\w+)$/)) && ok(m[1])) {
    renderCourse(m[1]);
    return show("course", "courses");
  }
  const p = PAGES[h] !== undefined ? h : "home";
  if (PAGES[p]) PAGES[p]();
  show(p, p);
}
function enter() {
  $("#welcome").hidden = true;
  $("#app").hidden = false;
  setUser();
  route();
}
function showWelcome() {
  $("#welcome").hidden = false;
  $("#authForm").reset();
  setMode("login");
  $("#userInput").focus();
}
let mode = "login";
function setMode(m) {
  mode = m;
  const s = m === "signup";
  $("#tabLogin").classList.toggle("is-active", !s);
  $("#tabSignup").classList.toggle("is-active", s);
  $("#tabLogin").setAttribute("aria-selected", String(!s));
  $("#tabSignup").setAttribute("aria-selected", String(s));
  $("#confirmWrap").hidden = !s;
  $("#authBtn").textContent = s ? "Crear cuenta" : "Iniciar sesión";
  $("#passInput").autocomplete = s ? "new-password" : "current-password";
  $("#authLead").textContent = s
    ? "Crea tu cuenta para guardar tu progreso, tus evaluaciones y tu certificado."
    : "Entra con tu usuario y continúa donde lo dejaste.";
  $("#authErr").textContent = "";
}
async function submitAuth() {
  const btn = $("#authBtn");
  if (btn.disabled) return;
  const u = $("#userInput").value,
    p = $("#passInput").value,
    p2 = $("#pass2Input").value,
    rem = $("#rememberMe").checked;
  btn.disabled = true;
  $("#authErr").textContent = "";
  let err = "";
  try {
    err =
      mode === "signup"
        ? await signup(u, p, p2, rem)
        : await doLogin(u, p, rem);
  } catch (e) {
    err = "Ocurrió un error inesperado. Inténtalo de nuevo.";
  }
  btn.disabled = false;
  if (err) {
    $("#authErr").textContent = err;
    return;
  }
  $("#authForm").reset();
  $("#passInput").type = "password";
  $("#pass2Input").type = "password";
  if (location.hash && location.hash !== "#home") go("home");
  enter();
  toast(
    mode === "signup"
      ? "¡Cuenta creada! Bienvenido, " + S.name + "."
      : "¡Hola de nuevo, " + S.name + "!",
  );
}

document.querySelectorAll(".nav__link").forEach((l) =>
  l.addEventListener("click", (e) => {
    e.preventDefault();
    showPage(l.dataset.page);
  }),
);
$("#tabLogin").onclick = () => {
  setMode("login");
  $("#userInput").focus();
};
$("#tabSignup").onclick = () => {
  setMode("signup");
  $("#userInput").focus();
};
$("#showPass").onchange = (e) => {
  const ty = e.target.checked ? "text" : "password";
  $("#passInput").type = ty;
  $("#pass2Input").type = ty;
};
$("#authForm").addEventListener("submit", (e) => {
  e.preventDefault();
  submitAuth();
});
$("#logoutBtn").onclick = () => logout("Sesión cerrada.");
$("#lbClose").onclick = closeDesign;
$("#lightbox").addEventListener("click", (e) => {
  if (e.target.id === "lightbox") closeDesign();
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("#lightbox").hidden) closeDesign();
});
addEventListener("hashchange", route);
try {
  const sk =
    sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
  if (sk && getUsers()[sk]) loadSession(sk);
} catch (e) {}
if (S.name) enter();
else showWelcome();
