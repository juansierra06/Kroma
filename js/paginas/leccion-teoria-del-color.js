/* Puente con la plataforma KROMA: avisa a la página principal del progreso del estudiante. */
/* Al integrar los módulos, reemplazar por la ruta real del taller de Teoría del color. */
const ACTIVITY_URL = "";
function goToActivity() {
  parent.postMessage({ kroma: 1, type: "goActivity" }, "*");
}
