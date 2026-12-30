export default {
  vista: "redisenada",
  titulo: "Integración por Partes y Selección de u y dv",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Integral",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/integra-por-partes.jpg",
  temaColor: {
    "primario": "fuchsia",
    "secundario": "violet",
    "acento": "cyan",
    "destacado": "amber",
    "gradienteFondo": "from-fuchsia-50 via-violet-50 to-cyan-50",
    "bordePrincipal": "border-fuchsia-400"
  },
  tags: [
    "Cálculo Integral",
    "Integración por Partes",
    "Productos de Funciones",
    "Antiderivadas",
    "Cálculo",
    "TIC"
  ],
  competenciaTemaCentral: "Cálculo Integral / Método de integración por partes para productos de funciones",
  objetivoAprendizaje: "Aplicar la fórmula ∫u dv = uv - ∫v du eligiendo adecuadamente u y dv en productos algebraicos, exponenciales, trigonométricos o logarítmicos en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/integra-por-partes.jpg"
        alt="Fórmula de integración por partes y regla LIATE en pizarra"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      La <strong class="text-fuchsia-800">integración por partes</strong> proviene de la regla del producto de derivadas y permite resolver integrales de productos donde la sustitución directa no basta.
    </p>
    <p>
      Elegir bien <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">u</span> hace que <code>∫v du</code> sea más sencilla que la integral original. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "ZUvbn9dzAIg",
  videoTitulo: "Derivadas Parciales de primer orden | Ejemplo 1",
  urlVideo: "https://www.youtube.com/embed/ZUvbn9dzAIg",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · ∫u dv = u·v - ∫v du · LIATE</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Integración por Partes y Selección de u y dv
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Descompón productos en u y dv para simplificar el cálculo de antiderivadas.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Fórmula de Integración por Partes
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          ∫ u dv = u·v - ∫ v du
        </div>
        <p>Derivas <code>u</code> para obtener <code>du</code> e integras <code>dv</code> para obtener <code>v</code>.</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Criterio Práctico para Elegir u (LIATE)
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <p>Elige como <code>u</code> la función que aparezca primero en <strong>LIATE</strong> (<strong>L</strong>ogarítmicas, <strong>I</strong>nversas trigonométricas, <strong>A</strong>lgebraicas, <strong>T</strong>rigonométricas, <strong>E</strong>xponenciales) y asigna el resto a <code>dv</code>.</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Constante de Integración y Verificación
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <p>Al resolver una integral indefinida, agrega siempre <code>+ C</code> al resultado final y verifica derivando con la regla del producto.</p>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="integracion-por-partes">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>¿Cuál es la fórmula de integración por partes?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! La fórmula es ∫ u dv = u·v - ∫ v du." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">∫ u dv = u·v - ∫ v du</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. El signo de la segunda integral es negativo y lleva v du." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">∫ u dv = u·v + ∫ u du</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. Revisa la fórmula ∫ u dv = u·v - ∫ v du." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">∫ u dv = du·dv</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. La fórmula correcta es ∫ u dv = u·v - ∫ v du." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">∫ u dv = v/u + C</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para aplicar integración por partes:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="i3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Aplicar <code>u·v - ∫ v du</code> y resolver la nueva integral resultante.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="i1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Separar el integrando en <code>u</code> y <code>dv</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="i2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Derivar <code>u</code> para obtener <code>du</code> e integrar <code>dv</code> para obtener <code>v</code>.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>La integración por partes se deduce a partir de la regla del producto de derivadas.</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! Integrando ambos lados de d(uv) = u dv + v du se obtiene ∫ u dv = uv - ∫ v du." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. Proviene de la regla del producto." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la acción o elección correspondiente a cada elemento:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Obtener v:</span>
          <select data-concepto="Obtener v" data-ans="a" aria-label="Relacionar cómo obtener v" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Integrar dv</option>
            <option value="b">u = x (algebraica antes de exponencial)</option>
            <option value="c">Agregar + C al final</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">En ∫ x·e^x dx:</span>
          <select data-concepto="En ∫ x·e^x dx" data-ans="b" aria-label="Relacionar elección de u en x·e^x" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Integrar dv</option>
            <option value="b">u = x (algebraica antes de exponencial)</option>
            <option value="c">Agregar + C al final</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Integral indefinida:</span>
          <select data-concepto="Integral indefinida" data-ans="c" aria-label="Relacionar constante en integral indefinida" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Integrar dv</option>
            <option value="b">u = x (algebraica antes de exponencial)</option>
            <option value="c">Agregar + C al final</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>Al aplicar integración por partes a <code>∫ x·e^x dx</code> eligiendo <code>u = x</code> y <code>dv = e^x dx</code>, ¿cuál es la expresión de <code>v</code>?</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="e^x" placeholder="Ej. e^x" aria-label="Expresión de v" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! La antiderivada de e^x respecto a x es v = e^x." data-err="Inténtalo de nuevo (integra dv = e^x dx)." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "¿Cuál es la fórmula de integración por partes?",
  opciones: [
    "∫ u dv = u·v - ∫ v du",
    "∫ u dv = u·v + ∫ u du",
    "∫ u dv = du·dv",
    "∫ u dv = v/u + C"
  ],
  respuestaCorrecta: 0,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] ¿Cuál es la fórmula de integración por partes?",
      "opciones": [
        "∫ u dv = u·v - ∫ v du",
        "∫ u dv = u·v + ∫ u du",
        "∫ u dv = du·dv",
        "∫ u dv = v/u + C"
      ],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para integrar por partes",
      "instrucciones": "Ordena la secuencia para aplicar ∫ u dv = u·v - ∫ v du.",
      "items": [
        { "id": "i3", "texto": "Aplicar u·v - ∫ v du y resolver la nueva integral resultante." },
        { "id": "i1", "texto": "Separar el integrando en u y dv." },
        { "id": "i2", "texto": "Derivar u para obtener du e integrar dv para obtener v." }
      ],
      "respuestaCorrecta": ["i1", "i2", "i3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] La integración por partes proviene de la regla del producto de derivadas.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada paso o caso con su descripción:",
      "pares": [
        { "concepto": "Obtener v", "definicion": "Integrar dv" },
        { "concepto": "En ∫ x·e^x dx", "definicion": "u = x (algebraica antes de exponencial)" },
        { "concepto": "Integral indefinida", "definicion": "Agregar + C al final" }
      ],
      "respuestaCorrecta": {
        "Obtener v": "Integrar dv",
        "En ∫ x·e^x dx": "u = x (algebraica antes de exponencial)",
        "Integral indefinida": "Agregar + C al final"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] Si dv = e^x dx, ¿cuál es la expresión de v?",
      "placeholder": "Escribe e^x...",
      "respuestaCorrecta": "e^x"
    }
  ],
  quiz: [
    {
      "pregunta": "¿Cuál es la fórmula de integración por partes?",
      "opciones": [
        "∫ u dv = u·v - ∫ v du",
        "∫ u dv = u·v + ∫ u du",
        "∫ u dv = du·dv",
        "∫ u dv = v/u + C"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "De qué regla de derivación proviene la integración por partes?",
      "opciones": [
        "De la regla del producto",
        "De la regla del cociente",
        "De la regla de L'Hôpital",
        "De la derivación implícita"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Al integrar ∫ x·e^x dx por partes, ¿qué elección conviene para u?",
      "opciones": [
        "u = x",
        "u = e^x",
        "u = e^x dx",
        "u = x²"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "En ∫ u dv = u·v - ∫ v du, ¿qué se necesita para hallar v?",
      "opciones": [
        "Integrar dv",
        "Derivar u",
        "Evaluar en cero",
        "Derivar v"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "En una integral indefinida, no debe olvidarse:",
      "opciones": [
        "La constante de integración + C",
        "Multiplicar por π",
        "Igualar a 1",
        "Omitir du"
      ],
      "respuestaCorrecta": 0
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "En ∫ u dv = u·v - ∫ v du, ¿qué se necesita para hallar v?",
      "opciones": [
        "A) Integrar dv",
        "B) Derivar u",
        "C) Evaluar en cero"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "En una integral indefinida, no debe olvidarse:",
      "opciones": [
        "A) La constante de integración + C",
        "B) Multiplicar por π",
        "C) Igualar a 1"
      ],
      "respuestaCorrecta": 0
    }
  ]
};
