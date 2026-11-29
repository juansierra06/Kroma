# KROMA · Plataforma de aprendizaje de diseño gráfico

Software educativo de diseño gráfico (proyecto ProgramArte). Es HTML, CSS y JavaScript puro: no hay que instalar nada ni compilar.

## Cómo abrirlo en Visual Studio Code

1. Abre la carpeta `KROMA` en VS Code (**Archivo → Abrir carpeta**).
2. Instala la extensión **Live Server** (VS Code te la sugiere al abrir la carpeta).
3. Clic derecho sobre `index.html` → **Open with Live Server**.

También funciona con doble clic en `index.html`, pero con Live Server el video de YouTube de la lección de Identidad visual se reproduce sin errores.

## Estructura de carpetas

```
KROMA/
├─ index.html                 Página principal: ingreso, inicio, cursos, progreso, recursos, comunidad, perfil, certificado
├─ css/
│  ├─ plataforma.css          Estilos de la plataforma
│  └─ paginas/                Estilos de cada lección y actividad (1 archivo por página)
├─ js/
│  ├─ plataforma.js           Lógica: cuentas, progreso, evaluaciones, navegación, actividad final, recursos
│  └─ paginas/                Lógica de cada actividad (incluye el "puente" que avisa el progreso)
├─ lecciones/                 5 lecciones (HTML)
├─ actividades/               5 actividades + la actividad final (HTML)
├─ recursos/                  6 PDF que se abren desde la sección Recursos
└─ assets/
   ├─ img/                    logo, fondos, fotos de cursos, certificado e iconos
   └─ pdf/                    guías de las lecciones (ver "Archivos pendientes")
```

## Cómo funciona

- `index.html` carga cada lección y actividad dentro de un visor (`<iframe>`); las rutas están en la tabla `DOCS`, al inicio de `js/plataforma.js`.
- Cada actividad le avisa a la plataforma cuándo se completa; la plataforma guarda el avance.
- Antes de cada actividad hay una evaluación teórica de 5 preguntas: se necesitan mínimo 4 correctas.
- La **actividad final** se desbloquea al completar los 5 cursos; al aprobarla (80 %) se habilita el certificado con el nombre del usuario.
- Las **cuentas** viven en el navegador (no hay servidor), en `localStorage`:
  - `kroma.users`: usuarios (la contraseña se guarda cifrada, no en texto plano)
  - `kroma.session`: sesión activa
  - `kroma.progress.<usuario>`: avance de cada usuario
  - `kroma.community`: publicaciones de Comunidad
  
  Para verlas: F12 → Application → Local Storage. Cada navegador y cada computador guarda sus propias cuentas.

## Archivos pendientes (no venían dentro del HTML original)

Las lecciones piden estos archivos, que nunca estuvieron incluidos. Cópialos con el nombre exacto:

| Carpeta | Archivo |
|---|---|
| `assets/pdf/` | `KROMA_guia_tipografia.pdf` |
| `assets/pdf/` | `KROMA_guia_composicion_grafica.pdf` |
| `assets/pdf/` | `KROMA_guia_identidad_visual.pdf` |
| `assets/pdf/` | `KROMA_guia_creacion_piezas_graficas.pdf` |
| `assets/pdf/` | `KROMA_material_creacion_piezas_graficas.pdf` |
| `assets/img/lecciones/` | `KROMA_portada_material_piezas_graficas.jpg` |

Hasta que los copies, los botones "Descargar guía PDF" de las lecciones y esa portada no se verán.

## Necesita internet para

- Las tipografías de Google Fonts.
- El video de YouTube de la lección de Identidad visual.
