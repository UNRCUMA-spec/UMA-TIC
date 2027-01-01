export default {
  vista: "redisenada",
  titulo: "Programación Lineal: Función Objetivo, Restricciones y Región Factible",
  area: "Matemáticas y ciencias básicas",
  subarea: "Teoría y Práctica de la Optimización",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/progr-lineal-region.jpg",
  temaColor: {
    primario: "fuchsia",
    secundario: "violet",
    acento: "cyan",
    destacado: "amber",
    gradienteFondo: "from-fuchsia-50 via-violet-50 to-cyan-50",
    bordePrincipal: "border-fuchsia-400"
  },
  tags: [
    "Teoría y Práctica de la Optimización",
    "Programación Lineal",
    "Investigación de Operaciones",
    "Región Factible",
    "Vértices",
    "TIC"
  ],
  competenciaTemaCentral: "Teoría y Práctica de la Optimización / Modelado lineal, región factible convexa y teorema de vértices",
  objetivoAprendizaje: "Formular modelos de programación lineal identificando variables de decisión, función objetivo y restricciones para localizar soluciones óptimas en los vértices de la región factible en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/progr-lineal-region.jpg"
        alt="Programación Lineal: función objetivo, restricciones, región factible y representación gráfica"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      La <strong class="text-fuchsia-800">Programación Lineal</strong> optimiza la asignación de recursos limitados (tiempo de CPU, ancho de banda, horas de producción o presupuesto) mediante un sistema de <strong class="text-violet-800">inecuaciones lineales</strong>.
    </p>
    <p>
      Gracias al <strong class="text-cyan-800">Teorema Fundamental</strong>, no necesitas probar infinitos puntos: la solución óptima siempre se esconde en al menos uno de los <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">vértices</span> de la región factible. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "ztD1c81GdJ4",
  videoTitulo: "Programación Lineal – Región Factible, Vértices y Función Objetivo | Academia Tetraedro",
  urlVideo: "https://www.youtube.com/embed/ztD1c81GdJ4",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · Max / Min Z = Σ cᵢxᵢ · Región Factible</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Programación Lineal: Función Objetivo, Restricciones y Región Factible
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Plantea modelos lineales, identifica la región factible y evalúa vértices para hallar el óptimo.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Componentes del Modelo y Teorema Fundamental
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>Todo modelo de Programación Lineal se construye con expresiones <strong class="text-violet-800">lineales de primer grado</strong>:</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          Max / Min &nbsp; Z = c₁x₁ + c₂x₂ + ... + cₙxₙ
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Variables de decisión (x<sub>i</sub>):</strong> Cumplen no negatividad (<code>x<sub>i</sub> ≥ 0</code>).</li>
          <li><strong class="text-violet-800">Restricciones y región factible:</strong> Desigualdades (<code>≤</code> o <code>≥</code>) cuya intersección define el recinto factible.</li>
          <li><strong class="text-cyan-800">Teorema fundamental:</strong> El óptimo finito se alcanza en al menos un vértice de la región factible.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Procedimiento Completo en 3 Pasos
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <ol class="list-decimal pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Graficar la región factible:</strong> Traza las rectas frontera y determina el semiplano válido de cada restricción.</li>
          <li><strong class="text-violet-800">Calcular los vértices:</strong> Resuelve los sistemas de intersección de las rectas que forman cada esquina del recinto.</li>
          <li><strong class="text-cyan-800">Evaluar Z en cada vértice:</strong> Sustituye cada punto <code>(x, y)</code> en <code>Z</code> y elige el máximo o mínimo solicitado.</li>
        </ol>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Prueba del Origen y Casos Especiales
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Prueba de punto (0, 0):</strong> Sustituir <code>(0, 0)</code> ayuda a identificar rápidamente qué lado de la recta cumple la desigualdad (cuando la recta no pasa por el origen).</li>
          <li><strong class="text-violet-800">Casos especiales:</strong> Pueden presentarse soluciones óptimas múltiples a lo largo de un lado o regiones infactibles sin solución.</li>
        </ul>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="programacion-lineal">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>En un problema de Programación Lineal con región factible acotada y no vacía, ¿dónde se localiza siempre la solución óptima?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="false" data-feedback="Incorrecto. El óptimo se evalúa en los vértices del recinto factible." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">En el centroide exacto del polígono</button>
        <button type="button" data-opcion="1" data-correcta="true" data-feedback="¡Correcto! Por el Teorema Fundamental, el óptimo se alcanza en al menos un vértice de la región factible." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">En al menos uno de los vértices de la región factible</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. Toda solución factible debe cumplir las restricciones y no negatividad." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Fuera de las restricciones de no negatividad</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. Puede ubicarse en cualquier vértice del polígono factible." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Únicamente sobre el eje vertical</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para resolver un modelo de Programación Lineal por método gráfico:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="r3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Evaluar la función objetivo <code>Z</code> en cada vértice y seleccionar el óptimo.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="r1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Graficar las restricciones y delimitar la región factible.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="r2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Determinar las coordenadas de los vértices resolviendo intersecciones.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>Las restricciones de no negatividad establecen que las variables de decisión cumplen <code>x<sub>i</sub> ≥ 0</code>.</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! En la formulación estándar, las variables de decisión no toman valores negativos (x_i ≥ 0)." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. No negatividad significa x_i ≥ 0." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la definición o caso correspondiente a cada concepto:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Región factible:</span>
          <select data-concepto="Región factible" data-ans="a" aria-label="Relacionar Región factible" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Puntos que cumplen todas las restricciones a la vez</option>
            <option value="b">Expresión lineal Z a maximizar o minimizar</option>
            <option value="c">Sin puntos que satisfagan todas las restricciones</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Función objetivo:</span>
          <select data-concepto="Función objetivo" data-ans="b" aria-label="Relacionar Función objetivo" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Puntos que cumplen todas las restricciones a la vez</option>
            <option value="b">Expresión lineal Z a maximizar o minimizar</option>
            <option value="c">Sin puntos que satisfagan todas las restricciones</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Modelo infactible:</span>
          <select data-concepto="Modelo infactible" data-ans="c" aria-label="Relacionar Modelo infactible" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Puntos que cumplen todas las restricciones a la vez</option>
            <option value="b">Expresión lineal Z a maximizar o minimizar</option>
            <option value="c">Sin puntos que satisfagan todas las restricciones</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>Evalúa <code>Z = 4x + 5y</code> en el vértice <code>(x, y) = (3, 2)</code>.</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="22" placeholder="Escribe el número..." aria-label="Valor de Z en (3, 2)" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! Z = 4(3) + 5(2) = 12 + 10 = 22." data-err="Inténtalo de nuevo (calcula 4·3 + 5·2)." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "En un problema de Programación Lineal con región factible acotada y no vacía, ¿dónde se localiza siempre la solución óptima?",
  opciones: [
    "En el centroide exacto del polígono",
    "En al menos uno de los vértices de la región factible",
    "Fuera de las restricciones de no negatividad",
    "Únicamente sobre el eje vertical"
  ],
  respuestaCorrecta: 1,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] En un problema de Programación Lineal con región factible acotada y no vacía, ¿dónde se localiza siempre la solución óptima?",
      "opciones": [
        "En el centroide exacto del polígono",
        "En al menos uno de los vértices de la región factible",
        "Fuera de las restricciones de no negatividad",
        "Únicamente sobre el eje vertical"
      ],
      "respuestaCorrecta": 1
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos del método gráfico en Programación Lineal",
      "instrucciones": "Ordena el procedimiento de resolución.",
      "items": [
        { "id": "r3", "texto": "Evaluar la función objetivo Z en cada vértice y seleccionar el óptimo." },
        { "id": "r1", "texto": "Graficar las restricciones y delimitar la región factible." },
        { "id": "r2", "texto": "Determinar las coordenadas de los vértices resolviendo intersecciones." }
      ],
      "respuestaCorrecta": ["r1", "r2", "r3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] Las restricciones de no negatividad establecen que x_i ≥ 0.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada concepto con su descripción:",
      "pares": [
        { "concepto": "Región factible", "definicion": "Puntos que cumplen todas las restricciones a la vez" },
        { "concepto": "Función objetivo", "definicion": "Expresión lineal Z a maximizar o minimizar" },
        { "concepto": "Modelo infactible", "definicion": "Sin puntos que satisfagan todas las restricciones" }
      ],
      "respuestaCorrecta": {
        "Región factible": "Puntos que cumplen todas las restricciones a la vez",
        "Función objetivo": "Expresión lineal Z a maximizar o minimizar",
        "Modelo infactible": "Sin puntos que satisfagan todas las restricciones"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] Si Z = 4x + 5y, ¿cuál es su valor en el vértice (3, 2)?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "22"
    }
  ],
  quiz: [
    {
      "pregunta": "En un problema de Programación Lineal con región factible acotada y no vacía, ¿dónde se localiza siempre la solución óptima?",
      "opciones": [
        "En el centroide exacto del polígono",
        "En al menos uno de los vértices de la región factible",
        "Fuera de las restricciones de no negatividad",
        "Únicamente sobre el eje vertical"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Qué establecen las restricciones de no negatividad en un modelo estándar de Programación Lineal?",
      "opciones": [
        "Que todas las variables de decisión cumplen xᵢ ≥ 0",
        "Que los coeficientes de costos son negativos",
        "Que la función objetivo Z debe ser igual a cero",
        "Que no existen restricciones de desigualdad"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Cómo se denomina el conjunto de todos los puntos que satisfacen simultáneamente todas las restricciones del modelo?",
      "opciones": [
        "Región factible",
        "Vector gradiente",
        "Matriz identidad",
        "Espacio nulo"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué característica matemática deben cumplir tanto la función objetivo como las restricciones en Programación Lineal?",
      "opciones": [
        "Ser polinomios cuadráticos",
        "Ser expresiones lineales de primer grado",
        "Contener funciones trigonométricas",
        "Tener exponentes variables"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Qué ocurre cuando en un problema de Programación Lineal no existe ningún punto que cumpla todas las restricciones a la vez?",
      "opciones": [
        "El problema tiene infinitas soluciones",
        "El problema es infactible (región factible vacía)",
        "La solución óptima es el origen (0,0)",
        "Se convierte en un problema no lineal"
      ],
      "respuestaCorrecta": 1
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "¿Qué ocurre si dos vértices adyacentes alcanzan el mismo valor óptimo de Z?",
      "opciones": [
        "A) Existen soluciones óptimas múltiples a lo largo del segmento que los une",
        "B) El modelo es infactible",
        "C) Debe descartarse la función objetivo"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Cómo se obtienen analíticamente las coordenadas de un vértice donde se cruzan dos rectas frontera?",
      "opciones": [
        "A) Resolviendo el sistema formado por ambas ecuaciones de recta",
        "B) Sumando los coeficientes de Z",
        "C) Multiplicando las pendientes por cero"
      ],
      "respuestaCorrecta": 0
    }
  ]
};
