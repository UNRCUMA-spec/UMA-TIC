export default {
  id: 35,
  idOriginalReferencia: 11,
  vista: "redisenada",
  titulo: "Transformaciones Lineales y Multiplicación de Matrices en Gráficos",
  area: "Matemáticas y ciencias básicas",
  subarea: "Álgebra",
  duracion: "9 min",
  nivel: "Intermedio",
  formato: "Video",
  temaColor: {
    primario: "fuchsia",
    secundario: "violet",
    acento: "cyan",
    destacado: "amber",
    gradienteFondo: "from-fuchsia-50 via-violet-50 to-cyan-50",
    bordePrincipal: "border-fuchsia-400"
  },
  tags: [
    "Álgebra",
    "Matrices",
    "Transformaciones Lineales",
    "Gráficos 2D/3D",
    "Producto Matricial"
  ],
  competenciaTemaCentral: "Álgebra / Operaciones matriciales y transformaciones lineales en ℝ²",
  objetivoAprendizaje: "Comprender la condición de conformabilidad del producto matricial y aplicar matrices de rotación y escalamiento sobre vectores bidimensionales en un lapso de 9 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-4 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2 shadow-sm">
    <p>
      Las <strong class="text-fuchsia-800">transformaciones lineales</strong> permiten rotar, escalar y reflejar objetos digitales multiplicando una <strong class="text-violet-800">matriz de transformación</strong> por los vectores de posición de cada vértice, siendo la base de motores gráficos 2D/3D y procesamiento de imágenes.
    </p>
    <p>
      Todo parte de dominar la <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">compatibilidad dimensional</span> y el algoritmo de multiplicación <strong class="text-cyan-800">Fila × Columna</strong>. Explora cada bloque interactivo:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "9MYqGVA52VU",
  videoTitulo: "Fundamentos Matemáticos: Algoritmo del Producto de Matrices; Multiplicar Matrices en 5 Minutos",
  urlVideo: "https://youtu.be",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-4 shadow-sm">
  <!-- Tarjeta Cabecera -->
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · A(m×n) · B(n×q) = C(m×q) · Rotación R(θ)</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Transformaciones Lineales y Multiplicación de Matrices en Gráficos
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Una experiencia de microaprendizaje para verificar dimensiones matriciales, multiplicar fila por columna y rotar vectores en el plano.
    </p>
  </div>

  <!-- Ícono Central y Subtítulo -->
  <div class="text-center space-y-2">
    <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-50 to-cyan-50 border-2 border-violet-500 shadow-sm mx-auto">
      <i class="fas fa-vector-square text-3xl text-fuchsia-700"></i>
    </div>
    <h4 class="font-bold text-slate-900 text-base">Guía Interactiva: Producto Matricial y Transformaciones en ℝ²</h4>
    <p class="text-xs text-slate-600">Haz clic en cada botón para desplegar las reglas de dimensión, las matrices gráficas y los trucos de cálculo</p>
  </div>

  <!-- Cascada de Acordeones (Fuchsia / Violet / Cyan / Amber) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <!-- Acordeón 1 -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300 shadow-xs">1</span>
          Compatibilidad Dimensional y Algoritmo Fila × Columna
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>Antes de operar cualquier producto matricial <strong>A · B</strong>, verifica los índices internos y externos de sus dimensiones:</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900 my-1">
          A(m × <span class="text-fuchsia-700 underline">n</span>) · B(<span class="text-fuchsia-700 underline">n</span> × q) = C(m × q)
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Regla de Existencia (Índices internos):</strong> El número de <strong>columnas de A</strong> debe ser idéntico al número de <strong>filas de B</strong>. Si no coinciden, el producto no existe.</li>
          <li><strong class="text-violet-800">Tamaño Resultante (Índices externos):</strong> La matriz producto <strong>C</strong> hereda las <strong>filas de A (m)</strong> y las <strong>columnas de B (q)</strong>.</li>
          <li><strong class="text-cyan-800">Cálculo de cada celda c<sub>ij</sub>:</strong> Multiplica cada elemento de la <em>fila i</em> de A por su pareja en la <em>columna j</em> de B y suma todos los productos parciales.</li>
        </ul>
      </div>
    </details>

    <!-- Acordeón 2 -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300 shadow-xs">2</span>
          Transformaciones Geométricas en ℝ² (Rotación y Escalamiento)
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>Al multiplicar una matriz cuadrada <strong>T (2×2)</strong> por un vector columna <strong>v = [x, y]ᵀ</strong>, el origen <em>(0,0)</em> permanece fijo mientras el punto se transforma en el plano:</p>
        <div class="bg-amber-50/90 p-2.5 rounded-lg border-2 border-amber-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900 my-1">
          Rotación R(θ) = [ [cos θ, -sen θ], [sen θ, cos θ] ]
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Rotación antihoraria R(θ):</strong> Gira cualquier vértice un ángulo <strong>θ</strong> alrededor del origen conservando intacto su tamaño y forma.</li>
          <li><strong class="text-violet-800">Escalamiento S(s<sub>x</sub>, s<sub>y</sub>):</strong> Matriz diagonal <code>[[s<sub>x</sub>, 0], [0, s<sub>y</sub>]]</code> que estira o encoge el objeto multiplicando <em>x</em> por <strong>s<sub>x</sub></strong> e <em>y</em> por <strong>s<sub>y</sub></strong>.</li>
          <li><strong class="text-cyan-800">Reflexión sobre ejes:</strong> <code>[[1, 0], [0, -1]]</code> refleja respecto al eje X; <code>[[-1, 0], [0, 1]]</code> refleja respecto al eje Y.</li>
        </ul>
      </div>
    </details>

    <!-- Acordeón 3 -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-cyan-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300 shadow-xs">3</span>
          Trucos de Cálculo y Reglas de Oro (Meta: 9 min)
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-fuchsia-200 bg-white space-y-2.5 leading-relaxed">
        <div class="bg-gradient-to-r from-violet-50/80 to-fuchsia-50/80 p-3 rounded-lg border-2 border-fuchsia-300 space-y-1.5">
          <strong class="text-fuchsia-900 block">A. Atajos para no equivocarte al multiplicar</strong>
          <ul class="list-disc pl-4 space-y-1">
            <li><strong class="text-violet-800">Dibuja la plantilla vacía primero:</strong> Si multiplicas una <code>(3×2)</code> por una <code>(2×4)</code>, traza de inmediato una cuadrícula vacía de <span class="bg-amber-100 text-amber-900 font-bold px-1 rounded">3 filas × 4 columnas</span> para no perder la posición de ningún resultado.</li>
            <li><strong class="text-cyan-800">Fija la fila y barre columnas:</strong> Mantén fija la fila 1 de la matriz izquierda y multiplícala por cada columna de la derecha (1, 2, 3...) antes de bajar a la fila 2.</li>
            <li><strong class="text-amber-800">Usa paréntesis con signos negativos:</strong> Escribe <code>(-8)(-5) + (-11)(4)</code> con paréntesis para evitar confundir multiplicaciones con restas.</li>
          </ul>
        </div>
        <div class="bg-amber-50/80 p-3 rounded-lg border border-amber-300 space-y-1.5">
B. Propiedad crítica en Gráficos 3D/2D
• El orden importa (No conmutativa): En general A · B ≠ B · A. En animación, rotar y luego escalar produce una posición distinta a escalar y luego rotar.
`,
ejercicioPregunta: "¿Cuál es una condición indispensable para poder multiplicar una matriz A de dimensión (m × n) por una matriz B (A · B)?",
opciones: [
"Que ambas matrices sean cuadradas",
"Que el número de columnas de A sea igual al número de filas de B",
"Que ambas matrices tengan el mismo determinante",
"Que el número de filas de A sea igual al número de columnas de B"
],
respuestaCorrecta: 1,
ejercicios: [
{
pregunta: "¿Cuál es una condición indispensable para poder multiplicar una matriz A de dimensión (m × n) por una matriz B (A · B)?",
opciones: [
"Que ambas matrices sean cuadradas",
"Que el número de columnas de A sea igual al número de filas de B",
"Que ambas matrices tengan el mismo determinante",
"Que el número de filas de A sea igual al número de columnas de B"
],
respuestaCorrecta: 1
},
{
pregunta: "Si una matriz A tiene dimensión (2 × 3) y se multiplica por una matriz B de dimensión (3 × 4), ¿qué dimensión tendrá la matriz resultante C = A · B?",
opciones: [
"3 × 3",
"2 × 4",
"4 × 2",
"2 × 3"
],
respuestaCorrecta: 1
},
{
pregunta: "¿El producto de matrices cumple en general con la propiedad conmutativa (A · B = B · A)?",
opciones: [
"Sí, siempre que tengan números reales",
"No, el orden de multiplicación altera el resultado (y puede hacer que B · A ni siquiera exista)",
"Sí, pero únicamente en matrices rectangulares",
"Sí, siempre que sean matrices de rotación"
],
respuestaCorrecta: 1
},
{
pregunta: "En gráficos por computadora en ℝ², ¿qué efecto produce multiplicar la matriz R(θ) = [[cos θ, -sen θ], [sen θ, cos θ]] por el vector de posición v = [x, y]ᵀ?",
opciones: [
"Traslada el vector fuera del origen",
"Rota el vector un ángulo θ alrededor del origen sin deformar su longitud",
"Proyecta el vector sobre el eje Z",
"Reduce el área del objeto a cero"
],
respuestaCorrecta: 1
},
{
pregunta: "Si multiplicas una matriz de escalamiento diagonal S = [[sx, 0], [0, sy]] por el vector columna v = [x, y]ᵀ, ¿cuál es el vector transformado resultante?",
opciones: [
"[x + sx, y + sy]ᵀ",
"[sx · x, sy · y]ᵀ",
"[sy · x, sx · y]ᵀ",
"[0, 0]ᵀ"
],
respuestaCorrecta: 1
}
],
quiz: [
{
pregunta: "¿Cuál es una condición indispensable para poder multiplicar una matriz A de dimensión (m × n) por una matriz B (A · B)?",
opciones: [
"Que ambas matrices sean cuadradas",
"Que el número de columnas de A sea igual al número de filas de B",
"Que ambas matrices tengan el mismo determinante",
"Que el número de filas de A sea igual al número de columnas de B"
],
respuestaCorrecta: 1
},
{
pregunta: "Si una matriz A tiene dimensión (2 × 3) y se multiplica por una matriz B de dimensión (3 × 4), ¿qué dimensión tendrá la matriz resultante C = A · B?",
opciones: [
"3 × 3",
"2 × 4",
"4 × 2",
"2 × 3"
],
respuestaCorrecta: 1
},
{
pregunta: "¿El producto de matrices cumple en general con la propiedad conmutativa (A · B = B · A)?",
opciones: [
"Sí, siempre que tengan números reales",
"No, el orden de multiplicación altera el resultado (y puede hacer que B · A ni siquiera exista)",
"Sí, pero únicamente en matrices rectangulares",
"Sí, siempre que sean matrices de rotación"
],
respuestaCorrecta: 1
},
{
pregunta: "En gráficos por computadora en ℝ², ¿qué efecto produce multiplicar la matriz R(θ) = [[cos θ, -sen θ], [sen θ, cos θ]] por el vector de posición v = [x, y]ᵀ?",
opciones: [
"Traslada el vector fuera del origen",
"Rota el vector un ángulo θ alrededor del origen sin deformar su longitud",
"Proyecta el vector sobre el eje Z",
"Reduce el área del objeto a cero"
],
respuestaCorrecta: 1
},
{
pregunta: "Si multiplicas una matriz de escalamiento diagonal S = [[sx, 0], [0, sy]] por el vector columna v = [x, y]ᵀ, ¿cuál es el vector transformado resultante?",
opciones: [
"[x + sx, y + sy]ᵀ",
"[sx · x, sy · y]ᵀ",
"[sy · x, sx · y]ᵀ",
"[0, 0]ᵀ"
],
respuestaCorrecta: 1
}
],
cuestionarioAutoevaluacion: [
{
pregunta: "¿Cuál es la condición indispensable para efectuar el producto matricial A(m×n) · B?",
opciones: [
"A) Que ambas sean cuadradas",
"B) Que columnas de A = filas de B",
"C) Que tengan igual determinante"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Qué dimensión tendrá la matriz resultante C = A · B si A es de (2×3) y B es de (3×4)?",
opciones: [
"A) 3 × 3",
"B) 2 × 4",
"C) 4 × 2"
],
respuestaCorrecta: 1
},
{
pregunta: "¿El producto de matrices cumple en general con la propiedad conmutativa (A·B = B·A)?",
opciones: [
"A) Sí, siempre",
"B) No, el orden altera el resultado",
"C) Solo si son rectangulares"
],
respuestaCorrecta: 1
}
],
retoPractico: {
tipo: "ordenar",
titulo: "Ordena los pasos para multiplicar dos matrices A(m×n) · B(p×q)",
instrucciones: "Arrastra y ordena la secuencia lógica para ejecutar el producto matricial sin errores.",
items: [
{ id: "m4", texto: "Repetir el barrido fila por columna hasta completar todas las entradas de C(m×q)." },
{ id: "m1", texto: "Verificar la condición de compatibilidad dimensional: columnas de A (n) = filas de B (p)." },
{ id: "m3", texto: "Multiplicar término a término la fila i de A por la columna j de B y sumar los productos." },
{ id: "m2", texto: "Determinar el tamaño de la matriz resultante C(m×q) usando los índices externos." }
],
respuestaCorrecta: ["m1", "m2", "m3", "m4"]
}
};