export default {
  vista: "redisenada",
  titulo: "Transformaciones Lineales y Multiplicación de Matrices en Gráficos",
  area: "Matemáticas y ciencias básicas",
  subarea: "Álgebra",
  duracion: "9 min",
  nivel: "Intermedio",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/transf-lineal-matri.jpg",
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
    "Producto Matricial",
    "TIC"
  ],
  competenciaTemaCentral: "Álgebra / Operaciones matriciales y transformaciones lineales en ℝ²",
  objetivoAprendizaje: "Comprender la condición de conformabilidad del producto matricial y aplicar matrices de rotación y escalamiento sobre vectores bidimensionales en un lapso de 9 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/transf-lineal-matri.jpg"
        alt="Matrices de transformación 2D P' = M * P y ejemplos gráficos de escala, rotación y traslación"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      Las <strong class="text-fuchsia-800">transformaciones lineales</strong> permiten rotar, escalar y reflejar objetos digitales multiplicando una <strong class="text-violet-800">matriz de transformación</strong> por los vectores de posición de cada vértice, siendo la base de motores gráficos 2D/3D y procesamiento de imágenes.
    </p>
    <p>
      Todo parte de dominar la <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">compatibilidad dimensional</span> y el algoritmo de multiplicación <strong class="text-cyan-800">Fila × Columna</strong>. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "9MYqGVA52VU",
  videoTitulo: "Fundamentos Matemáticos: Algoritmo del Producto de Matrices; Multiplicar Matrices en 5 Minutos",
  urlVideo: "https://www.youtube.com/embed/9MYqGVA52VU",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · A(m×n) · B(n×q) = C(m×q) · Rotación R(θ)</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Transformaciones Lineales y Multiplicación de Matrices en Gráficos
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Verifica dimensiones matriciales, multiplica fila por columna y transforma vectores en el plano.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Compatibilidad Dimensional y Algoritmo Fila × Columna
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>Para multiplicar <strong>A(m × n)</strong> por <strong>B(n × q)</strong>, el número de columnas de <code>A</code> debe coincidir con el número de filas de <code>B</code>:</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          A(m × n) · B(n × q) = C(m × q)
        </div>
        <p>Cada entrada <code>c<sub>ij</sub></code> se obtiene sumando los productos término a término de la <em>fila i</em> de <code>A</code> por la <em>columna j</em> de <code>B</code>.</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Transformaciones Geométricas en ℝ² (Rotación y Escalamiento)
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-amber-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          Rotación R(θ) = [ [cos θ, -sen θ], [sen θ, cos θ] ]
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Rotación R(θ):</strong> Gira un vector un ángulo <code>θ</code> alrededor del origen conservando su longitud.</li>
          <li><strong class="text-violet-800">Escalamiento S(s<sub>x</sub>, s<sub>y</sub>):</strong> Multiplica <code>x</code> por <code>s<sub>x</sub></code> e <code>y</code> por <code>s<sub>y</sub></code>.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          No Conmutatividad en Gráficos
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <p>En general, <code>A · B ≠ B · A</code>. El orden en que aplicas rotación, escalamiento y traslación modifica la posición final del objeto.</p>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="transformaciones-lineales">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>Si una matriz <code>A</code> tiene dimensión <code>(2 × 3)</code> y se multiplica por una matriz <code>B</code> de dimensión <code>(3 × 4)</code>, ¿qué dimensión tendrá la matriz resultante <code>C = A · B</code>?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="false" data-feedback="Incorrecto. Los índices internos (3 y 3) se cancelan y quedan los externos (2 y 4)." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">3 × 3</button>
        <button type="button" data-opcion="1" data-correcta="true" data-feedback="¡Correcto! (2 × 3) · (3 × 4) produce una matriz resultante de dimensión (2 × 4)." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">2 × 4</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. Las filas provienen de A (2) y las columnas de B (4)." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">4 × 2</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. Toma las filas de A y las columnas de B." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">2 × 3</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para multiplicar dos matrices <code>A(m×n) · B(p×q)</code>:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="m3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Multiplicar término a término la fila <code>i</code> de <code>A</code> por la columna <code>j</code> de <code>B</code> y sumar los productos.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="m1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Verificar compatibilidad dimensional: columnas de <code>A</code> (<code>n</code>) = filas de <code>B</code> (<code>p</code>).</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="m2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Determinar el tamaño resultante <code>C(m×q)</code> usando las dimensiones externas.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>El producto de matrices cumple en general con la propiedad conmutativa (<code>A · B = B · A</code>).</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="false" data-feedback="Incorrecto. En general A · B ≠ B · A; cambiar el orden altera la transformación o puede hacer indefinido el producto." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="true" data-feedback="¡Correcto! La multiplicación matricial no es conmutativa en general." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona el efecto o regla correspondiente a cada transformación o condición:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">R(θ):</span>
          <select data-concepto="R(θ)" data-ans="a" aria-label="Relacionar matriz de rotación" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Gira el vector un ángulo θ alrededor del origen</option>
            <option value="b">[s_x · x, s_y · y]ᵀ</option>
            <option value="c">Columnas de A = filas de B</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Escalamiento S(s_x, s_y):</span>
          <select data-concepto="Escalamiento S(s_x, s_y)" data-ans="b" aria-label="Relacionar escalamiento" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Gira el vector un ángulo θ alrededor del origen</option>
            <option value="b">[s_x · x, s_y · y]ᵀ</option>
            <option value="c">Columnas de A = filas de B</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Conformabilidad A · B:</span>
          <select data-concepto="Conformabilidad A · B" data-ans="c" aria-label="Relacionar conformabilidad" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Gira el vector un ángulo θ alrededor del origen</option>
            <option value="b">[s_x · x, s_y · y]ᵀ</option>
            <option value="c">Columnas de A = filas de B</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>Si multiplicas una matriz de escalamiento <code>S = [[3, 0], [0, 2]]</code> por el vector <code>v = [2, 5]ᵀ</code>, ¿cuál es la nueva coordenada <code>x'</code>?</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="6" placeholder="Escribe el número..." aria-label="Nueva coordenada x'" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! x' = 3 × 2 = 6 (y y' = 2 × 5 = 10)." data-err="Inténtalo de nuevo (multiplica 3 por 2)." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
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
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] Si una matriz A tiene dimensión (2 × 3) y se multiplica por una matriz B de dimensión (3 × 4), ¿qué dimensión tendrá la matriz resultante C = A · B?",
      "opciones": [
        "3 × 3",
        "2 × 4",
        "4 × 2",
        "2 × 3"
      ],
      "respuestaCorrecta": 1
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para multiplicar dos matrices A(m×n) · B(p×q)",
      "instrucciones": "Ordena la secuencia lógica para ejecutar el producto matricial sin errores.",
      "items": [
        { "id": "m3", "texto": "Multiplicar término a término la fila i de A por la columna j de B y sumar los productos." },
        { "id": "m1", "texto": "Verificar compatibilidad dimensional: columnas de A (n) = filas de B (p)." },
        { "id": "m2", "texto": "Determinar el tamaño resultante C(m×q) usando las dimensiones externas." }
      ],
      "respuestaCorrecta": ["m1", "m2", "m3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] El producto de matrices cumple en general con la propiedad conmutativa (A · B = B · A).",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 1
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada concepto con su regla o transformación:",
      "pares": [
        { "concepto": "R(θ)", "definicion": "Gira el vector un ángulo θ alrededor del origen" },
        { "concepto": "Escalamiento S(s_x, s_y)", "definicion": "[s_x · x, s_y · y]ᵀ" },
        { "concepto": "Conformabilidad A · B", "definicion": "Columnas de A = filas de B" }
      ],
      "respuestaCorrecta": {
        "R(θ)": "Gira el vector un ángulo θ alrededor del origen",
        "Escalamiento S(s_x, s_y)": "[s_x · x, s_y · y]ᵀ",
        "Conformabilidad A · B": "Columnas de A = filas de B"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] Si S = [[3, 0], [0, 2]] y v = [2, 5]ᵀ, ¿cuál es el valor de x'?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "6"
    }
  ],
  quiz: [
    {
      "pregunta": "¿Cuál es una condición indispensable para poder multiplicar una matriz A de dimensión (m × n) por una matriz B (A · B)?",
      "opciones": [
        "Que ambas matrices sean cuadradas",
        "Que el número de columnas de A sea igual al número de filas de B",
        "Que ambas matrices tengan el mismo determinante",
        "Que el número de filas de A sea igual al número de columnas de B"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "Si una matriz A tiene dimensión (2 × 3) y se multiplica por una matriz B de dimensión (3 × 4), ¿qué dimensión tendrá la matriz resultante C = A · B?",
      "opciones": [
        "3 × 3",
        "2 × 4",
        "4 × 2",
        "2 × 3"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿El producto de matrices cumple en general con la propiedad conmutativa (A · B = B · A)?",
      "opciones": [
        "Sí, siempre que tengan números reales",
        "No, el orden de multiplicación altera el resultado (y puede hacer que B · A ni siquiera exista)",
        "Sí, pero únicamente en matrices rectangulares",
        "Sí, siempre que sean matrices de rotación"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "En gráficos por computadora en ℝ², ¿qué efecto produce multiplicar la matriz R(θ) = [[cos θ, -sen θ], [sen θ, cos θ]] por el vector de posición v = [x, y]ᵀ?",
      "opciones": [
        "Traslada el vector fuera del origen",
        "Rota el vector un ángulo θ alrededor del origen sin deformar su longitud",
        "Proyecta el vector sobre el eje Z",
        "Reduce el área del objeto a cero"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "Si multiplicas una matriz de escalamiento diagonal S = [[sx, 0], [0, sy]] por el vector columna v = [x, y]ᵀ, ¿cuál es el vector transformado resultante?",
      "opciones": [
        "[x + sx, y + sy]ᵀ",
        "[sx · x, sy · y]ᵀ",
        "[sy · x, sx · y]ᵀ",
        "[0, 0]ᵀ"
      ],
      "respuestaCorrecta": 1
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "¿Cuál es la condición indispensable para efectuar el producto matricial A(m×n) · B?",
      "opciones": [
        "A) Que ambas sean cuadradas",
        "B) Que columnas de A = filas de B",
        "C) Que tengan igual determinante"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Qué dimensión tendrá la matriz resultante C = A · B si A es de (2×3) y B es de (3×4)?",
      "opciones": [
        "A) 3 × 3",
        "B) 2 × 4",
        "C) 4 × 2"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿El producto de matrices cumple en general con la propiedad conmutativa (A·B = B·A)?",
      "opciones": [
        "A) Sí, siempre",
        "B) No, el orden altera el resultado",
        "C) Solo si son rectangulares"
      ],
      "respuestaCorrecta": 1
    }
  ]
};
