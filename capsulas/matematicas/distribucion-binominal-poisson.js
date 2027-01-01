export default {
  vista: "redisenada",
  titulo: "Distribuciones Discretas: Binomial y Poisson",
  area: "Matemáticas y ciencias básicas",
  subarea: "Probabilidad y Estadística",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/distrib-binominal-poison.jpg",
  temaColor: {
    "primario": "fuchsia",
    "secundario": "violet",
    "acento": "cyan",
    "destacado": "amber",
    "gradienteFondo": "from-fuchsia-50 via-violet-50 to-cyan-50",
    "bordePrincipal": "border-fuchsia-400"
  },
  tags: [
    "Probabilidad y Estadística",
    "Distribución Binomial",
    "Distribución de Poisson",
    "Variables Discretas",
    "Probabilidad",
    "TIC"
  ],
  competenciaTemaCentral: "Probabilidad y Estadística / Modelado de variables aleatorias discretas con distribuciones binomial y de Poisson",
  objetivoAprendizaje: "Identificar cuándo aplicar la distribución binomial o la de Poisson y calcular su esperanza matemática en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/distrib-binominal-poison.jpg"
        alt="Comparativa visual de distribuciones de probabilidad discreta, incluyendo Binomial y Poisson"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      Las distribuciones discretas modelan conteos de eventos: la <strong class="text-fuchsia-800">binomial</strong> cuenta éxitos en <code>n</code> ensayos independientes con probabilidad <code>p</code>, mientras que la de <strong class="text-violet-800">Poisson</strong> modela ocurrencias en un intervalo fijo con tasa promedio <code>λ</code>.
    </p>
    <p>
      Conocer <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">esperanza y varianza</span> ayuda a evaluar riesgos, tráfico de red o fallas en sistemas. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "-XxZGvNClkg",
  videoTitulo: "Distribución binomial | Ejercicios resueltos | Introducción",
  urlVideo: "https://www.youtube.com/embed/-XxZGvNClkg",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · Binomial B(n, p) · Poisson P(λ)</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Distribuciones Discretas: Binomial y Poisson
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Distingue parámetros, supuestos y esperanzas matemáticas en modelos discretos clásicos.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Distribución Binomial B(n, p)
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <p>Modela el número de éxitos en <code>n</code> ensayos independientes con dos resultados (éxito/fracaso) y probabilidad constante de éxito <code>p</code> (fracaso <code>1 - p</code>).</p>
        <p>Su esperanza matemática es <code>E[X] = n · p</code>.</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Distribución de Poisson P(λ)
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <p>Modela conteos de eventos en un intervalo fijo de tiempo o espacio dada una tasa promedio <code>λ</code>. Tanto su media como su varianza son iguales a <code>λ</code>.</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Criterio de Selección en Problemas Aplicados
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <p>Usa <strong>Binomial</strong> cuando hay un número fijo de ensayos independientes <code>n</code> con probabilidad <code>p</code>; usa <strong>Poisson</strong> cuando cuentas llegadas o incidentes en un intervalo continuo con promedio <code>λ</code>.</p>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="distribucion-binomial-poisson">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>En una distribución de Poisson con parámetro <code>λ = 4</code>, ¿cuál es su valor esperado (media)?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! En una distribución de Poisson P(λ), la media es igual a λ = 4." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">4</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. En Poisson, la media es λ, no λ²." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">16</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. El valor esperado es directamente λ = 4." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">2</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. 0.25 es 1/4; la media de Poisson con λ = 4 es 4." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">0.25</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para aplicar una distribución binomial:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="bino3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Calcular la probabilidad del número de éxitos <code>k</code> deseado.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="bino1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Identificar el número de ensayos <code>n</code> y la probabilidad de éxito <code>p</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="bino2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Confirmar independencia entre ensayos y probabilidad constante <code>p</code>.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>En una distribución binomial, los <code>n</code> ensayos deben ser independientes y mantener una probabilidad de éxito <code>p</code> constante.</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! Independencia y probabilidad p constante son condiciones fundamentales del modelo binomial." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. Los ensayos binomiales requieren independencia y probabilidad p constante." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la fórmula o expresión correspondiente a cada elemento:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Media Binomial B(n, p):</span>
          <select data-concepto="Media Binomial B(n, p)" data-ans="a" aria-label="Relacionar media binomial" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">n · p</option>
            <option value="b">λ</option>
            <option value="c">1 - p</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Varianza de Poisson P(λ):</span>
          <select data-concepto="Varianza de Poisson P(λ)" data-ans="b" aria-label="Relacionar varianza de Poisson" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">n · p</option>
            <option value="b">λ</option>
            <option value="c">1 - p</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Probabilidad de fracaso:</span>
          <select data-concepto="Probabilidad de fracaso" data-ans="c" aria-label="Relacionar probabilidad de fracaso" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">n · p</option>
            <option value="b">λ</option>
            <option value="c">1 - p</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>¿Cuál es la esperanza matemática de una variable binomial con <code>n = 10</code> y <code>p = 0.3</code>?</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="3" placeholder="Escribe el número..." aria-label="Esperanza matemática binomial" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! E[X] = n · p = 10 × 0.3 = 3." data-err="Inténtalo de nuevo (multiplica 10 por 0.3)." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "En una distribución de Poisson con parámetro λ = 4, ¿cuál es su valor esperado (media)?",
  opciones: [
    "4",
    "16",
    "2",
    "0.25"
  ],
  respuestaCorrecta: 0,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] En una distribución de Poisson con parámetro λ = 4, ¿cuál es su valor esperado (media)?",
      "opciones": [
        "4",
        "16",
        "2",
        "0.25"
      ],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para aplicar una distribución binomial",
      "instrucciones": "Ordena el análisis de un problema binomial.",
      "items": [
        { "id": "bino3", "texto": "Calcular la probabilidad del número de éxitos k deseado." },
        { "id": "bino1", "texto": "Identificar el número de ensayos n y la probabilidad de éxito p." },
        { "id": "bino2", "texto": "Confirmar independencia entre ensayos y probabilidad constante p." }
      ],
      "respuestaCorrecta": ["bino1", "bino2", "bino3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] En una distribución binomial, los ensayos deben ser independientes con probabilidad de éxito constante.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada concepto con su expresión:",
      "pares": [
        { "concepto": "Media Binomial B(n, p)", "definicion": "n · p" },
        { "concepto": "Varianza de Poisson P(λ)", "definicion": "λ" },
        { "concepto": "Probabilidad de fracaso", "definicion": "1 - p" }
      ],
      "respuestaCorrecta": {
        "Media Binomial B(n, p)": "n · p",
        "Varianza de Poisson P(λ)": "λ",
        "Probabilidad de fracaso": "1 - p"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] ¿Cuál es la esperanza matemática de una variable binomial con n = 10 y p = 0.3?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "3"
    }
  ],
  quiz: [
    {
      "pregunta": "En una distribución de Poisson con parámetro λ = 4, ¿cuál es su valor esperado (media)?",
      "opciones": [
        "4",
        "16",
        "2",
        "0.25"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Cuál es la esperanza matemática de una variable binomial con n = 10 y p = 0.3?",
      "opciones": [
        "3",
        "7",
        "13",
        "0.3"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "En una distribución binomial, los ensayos deben ser:",
      "opciones": [
        "Independientes con probabilidad de éxito constante",
        "Dependientes y variables",
        "Siempre continuos",
        "Iguales a 1"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si la probabilidad de éxito es p, la de fracaso en un ensayo binomial es:",
      "opciones": [
        "1 - p",
        "p²",
        "1 + p",
        "p / 2"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "En una distribución de Poisson, la varianza es igual a:",
      "opciones": [
        "λ",
        "λ²",
        "√λ",
        "1 / λ"
      ],
      "respuestaCorrecta": 0
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "Si la probabilidad de éxito es p, la de fracaso en un ensayo binomial es:",
      "opciones": [
        "A) 1 - p",
        "B) p²",
        "C) 1 + p"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "En una distribución de Poisson, la varianza es igual a:",
      "opciones": [
        "A) λ",
        "B) λ²",
        "C) √λ"
      ],
      "respuestaCorrecta": 0
    }
  ]
};
