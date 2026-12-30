export default {
  vista: "redisenada",
  titulo: "Valores y Vectores Propios (Eigenvalores y Eigenvectores)",
  area: "Matemáticas y ciencias básicas",
  subarea: "Álgebra",
  duracion: "12 min",
  nivel: "Avanzado",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/valores-vect-propios.jpg",
  temaColor: {
    "primario": "fuchsia",
    "secundario": "violet",
    "acento": "cyan",
    "destacado": "amber",
    "gradienteFondo": "from-fuchsia-50 via-violet-50 to-cyan-50",
    "bordePrincipal": "border-fuchsia-400"
  },
  tags: [
    "Álgebra",
    "Valores Propios",
    "Vectores Propios",
    "Polinomio Característico",
    "PCA",
    "TIC"
  ],
  competenciaTemaCentral: "Álgebra / Cálculo de eigenvalores y eigenvectores mediante polinomio característico",
  objetivoAprendizaje: "Obtener valores y vectores propios de una matriz a partir de det(A - λI) = 0 y comprender su aplicación en reducción de dimensionalidad y análisis de sistemas en un lapso de 12 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/valores-vect-propios.jpg"
        alt="Ecuación de valores y vectores propios A * v = λ * v sobre plano vectorial"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      Un <strong class="text-fuchsia-800">vector propio (eigenvector)</strong> no nulo <code>v</code> conserva su dirección al ser transformado por una matriz <code>A</code>, cambiando únicamente por un factor escalar llamado <strong class="text-violet-800">valor propio (eigenvalor) λ</strong>: <code>A·v = λ·v</code>.
    </p>
    <p>
      En ciencia de datos e ingeniería, los valores propios permiten identificar <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">direcciones principales de varianza</span> y estabilidad de sistemas. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "VQx7QxsahvU",
  videoTitulo: "Calcula valores y vectores propios de una matriz de 2x2 | Eigenvalores y Eigenvectores",
  urlVideo: "https://www.youtube.com/embed/VQx7QxsahvU",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · A·v = λ·v · det(A - λI) = 0</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Valores y Vectores Propios (Eigenvalores y Eigenvectores)
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Domina la ecuación característica y el cálculo de vectores propios asociados a cada valor propio.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Ecuación Característica y Valores Propios
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          det(A - λI) = 0
        </div>
        <p>Las raíces <code>λ</code> del polinomio característico son los valores propios de la matriz cuadrada <code>A</code>.</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Cálculo de Vectores Propios
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <p>Para cada valor propio <code>λ</code>, se resuelve el sistema homogéneo <code>(A - λI)v = 0</code>; las soluciones no nulas <code>v</code> son los vectores propios correspondientes.</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Interpretación Geométrica y Aplicaciones
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Escalamiento puro:</strong> <code>A</code> escala al vector propio <code>v</code> por <code>λ</code> manteniendo su dirección o invirtiendo su sentido si <code>λ &lt; 0</code>.</li>
          <li><strong class="text-violet-800">PCA y estabilidad:</strong> Se usan en reducción de dimensionalidad (PCA) y análisis de estabilidad de sistemas lineales.</li>
        </ul>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="valores-vectores-propios">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>¿Qué ecuación característica se resuelve para hallar los valores propios <code>λ</code> de una matriz cuadrada <code>A</code>?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! Los eigenvalores λ son las raíces de det(A - λI) = 0." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">det(A - λI) = 0</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. Se requiere el determinante de (A - λI) igualado a cero." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">A + λI = 0</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. La ecuación correcta es det(A - λI) = 0." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">det(A) + λ = 1</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. La definición es A · v = λ · v, y para hallar λ se usa det(A - λI) = 0." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">A · v = 0</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para calcular los valores y vectores propios de una matriz <code>A</code>:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="e3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Sustituir cada <code>λ</code> en <code>(A - λI)v = 0</code> y resolver para obtener los vectores propios.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="e1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Plantear la matriz <code>(A - λI)</code> restando <code>λ</code> en la diagonal principal.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="e2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Calcular <code>det(A - λI) = 0</code> y resolver el polinomio característico para hallar <code>λ</code>.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>Por definición, un vector propio (eigenvector) siempre debe ser un vector no nulo (<code>v ≠ 0</code>).</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! El vector cero siempre cumple A·0 = λ·0 trivialmente, por eso se exige v ≠ 0." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. Por definición, un eigenvector nunca puede ser el vector cero." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la expresión o significado correspondiente a cada concepto:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">λ (lambda):</span>
          <select data-concepto="λ (lambda)" data-ans="a" aria-label="Relacionar valor propio" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Valor propio (factor escalar)</option>
            <option value="b">det(A - λI) = 0</option>
            <option value="c">(A - λI)v = 0</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Ecuación característica:</span>
          <select data-concepto="Ecuación característica" data-ans="b" aria-label="Relacionar ecuación característica" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Valor propio (factor escalar)</option>
            <option value="b">det(A - λI) = 0</option>
            <option value="c">(A - λI)v = 0</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Sistema para hallar v:</span>
          <select data-concepto="Sistema para hallar v" data-ans="c" aria-label="Relacionar sistema para hallar v" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Valor propio (factor escalar)</option>
            <option value="b">det(A - λI) = 0</option>
            <option value="c">(A - λI)v = 0</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>Si <code>A · v = 3 · v</code> para un vector propio no nulo <code>v</code>, ¿cuál es el valor propio <code>λ</code>?</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="3" placeholder="Escribe el número..." aria-label="Valor propio lambda" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! Al comparar A·v = 3·v con A·v = λ·v, se obtiene λ = 3." data-err="Inténtalo de nuevo (identifica el escalar que multiplica a v)." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "¿Qué ecuación característica se resuelve para hallar los valores propios λ de una matriz cuadrada A?",
  opciones: [
    "det(A - λI) = 0",
    "A + λI = 0",
    "det(A) + λ = 1",
    "A · v = 0"
  ],
  respuestaCorrecta: 0,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] ¿Qué ecuación característica se resuelve para hallar los valores propios λ de una matriz cuadrada A?",
      "opciones": [
        "det(A - λI) = 0",
        "A + λI = 0",
        "det(A) + λ = 1",
        "A · v = 0"
      ],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para calcular valores y vectores propios",
      "instrucciones": "Ordena la secuencia estándar para obtener eigenvalores y eigenvectores.",
      "items": [
        { "id": "e3", "texto": "Sustituir cada λ en (A - λI)v = 0 y resolver para obtener los vectores propios." },
        { "id": "e1", "texto": "Plantear la matriz (A - λI) restando λ en la diagonal principal." },
        { "id": "e2", "texto": "Calcular det(A - λI) = 0 y resolver el polinomio característico para hallar λ." }
      ],
      "respuestaCorrecta": ["e1", "e2", "e3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] Un vector propio (eigenvector) por definición debe ser un vector no nulo.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada concepto con su expresión:",
      "pares": [
        { "concepto": "λ (lambda)", "definicion": "Valor propio (factor escalar)" },
        { "concepto": "Ecuación característica", "definicion": "det(A - λI) = 0" },
        { "concepto": "Sistema para hallar v", "definicion": "(A - λI)v = 0" }
      ],
      "respuestaCorrecta": {
        "λ (lambda)": "Valor propio (factor escalar)",
        "Ecuación característica": "det(A - λI) = 0",
        "Sistema para hallar v": "(A - λI)v = 0"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] Si A · v = 3 · v para un eigenvector v, ¿cuál es el valor propio λ?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "3"
    }
  ],
  quiz: [
    {
      "pregunta": "¿Qué ecuación característica se resuelve para hallar los valores propios λ de una matriz cuadrada A?",
      "opciones": [
        "det(A - λI) = 0",
        "A + λI = 0",
        "det(A) + λ = 1",
        "A · v = 0"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Cómo actúa una matriz A sobre un vector propio v asociado al valor propio λ?",
      "opciones": [
        "Lo escala por λ manteniendo su dirección o sentido opuesto",
        "Lo gira siempre 90 grados",
        "Lo convierte en vector cero",
        "Cambia su dimensión"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué sistema se resuelve una vez hallado un valor propio λ para encontrar sus vectores propios?",
      "opciones": [
        "(A - λI)v = 0",
        "A·v = I",
        "det(v) = λ",
        "v + λ = A"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Un vector propio (eigenvector) por definición:",
      "opciones": [
        "No es el vector cero",
        "Siempre tiene norma igual a 1",
        "Es perpendicular a A",
        "Tiene determinante nulo"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "En la relación A·v = λ·v, ¿qué representa λ?",
      "opciones": [
        "El valor propio",
        "La matriz inversa",
        "La traza",
        "El rango"
      ],
      "respuestaCorrecta": 0
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "Un vector propio (eigenvector) por definición:",
      "opciones": [
        "A) No es el vector cero",
        "B) Siempre tiene norma igual a 1",
        "C) Es perpendicular a A"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "En la relación A·v = λ·v, ¿qué representa λ?",
      "opciones": [
        "A) El valor propio",
        "B) La matriz inversa",
        "C) La traza"
      ],
      "respuestaCorrecta": 0
    }
  ]
};

