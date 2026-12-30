export default {
  vista: "redisenada",
  titulo: "Lógica Proposicional, Tablas de Verdad y Equivalencias",
  area: "Matemáticas y ciencias básicas",
  subarea: "Matemáticas Discretas",
  duracion: "8 min",
  nivel: "Básico",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/log-proposi-tablas-de-verdad.jpg",
  temaColor: {
    primario: "fuchsia",
    secundario: "violet",
    acento: "cyan",
    destacado: "amber",
    gradienteFondo: "from-fuchsia-50 via-violet-50 to-cyan-50",
    bordePrincipal: "border-fuchsia-400"
  },
  tags: [
    "Matemáticas Discretas",
    "Lógica Proposicional",
    "Tablas de Verdad",
    "De Morgan",
    "Álgebra de Boole",
    "TIC"
  ],
  competenciaTemaCentral: "Matemáticas Discretas / Conectivos lógicos, tablas de verdad y Leyes de De Morgan",
  objetivoAprendizaje: "Evaluar proposiciones compuestas mediante tablas de verdad y simplificar expresiones booleanas aplicando las Leyes de De Morgan en estructuras de control de software en un lapso de 8 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/log-proposi-tablas-de-verdad.jpg"
        alt="Tablas de verdad de lógica proposicional para conjunción, disyunción, disyunción exclusiva, condicional y bicondicional"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      La <strong class="text-fuchsia-800">lógica proposicional</strong> formaliza el razonamiento binario (<strong class="text-violet-800">Verdadero = 1, Falso = 0</strong>) utilizado en circuitos digitales, consultas de bases de datos y condiciones de programación (<code>if/else</code>).
    </p>
    <p>
      Permite analizar combinaciones de verdad y simplificar expresiones complejas mediante equivalencias lógicas como las <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">Leyes de De Morgan</span>. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "3FyMqGM2awU",
  videoTitulo: "Leyes De Morgan PROPOSICIONES LÓGICAS | Álgebra de Boole — Matemáticas profeguille",
  urlVideo: "https://www.youtube.com/embed/3FyMqGM2awU",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · ¬(p ∧ q) ≡ ¬p ∨ ¬q · Lógica Binaria</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Lógica Proposicional, Tablas de Verdad y Equivalencias
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Evalúa proposiciones compuestas mediante tablas de verdad y simplifica expresiones booleanas con las Leyes de De Morgan.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Conectivos Lógicos y Tablas de Verdad (2ⁿ)
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>Una proposición toma valor <strong class="text-violet-800">Verdadero (V / 1)</strong> o <strong class="text-fuchsia-800">Falso (F / 0)</strong>. Para <code>n</code> variables proposicionales, su tabla de verdad tiene <span class="bg-amber-100 text-amber-900 font-bold px-1 rounded">2ⁿ filas</span>.</p>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Negación (¬p / !p):</strong> Invierte el valor de verdad.</li>
          <li><strong class="text-violet-800">Conjunción (p ∧ q / &amp;&amp;):</strong> Solo es <strong>V</strong> cuando <em>ambas</em> son V.</li>
          <li><strong class="text-cyan-800">Disyunción inclusiva (p ∨ q / ||):</strong> Solo es <strong>F</strong> cuando <em>ambas</em> son F.</li>
          <li><strong class="text-fuchsia-800">Condicional (p → q):</strong> Solo es <strong>F</strong> cuando <em>p</em> es V y <em>q</em> es F.</li>
          <li><strong class="text-violet-800">Bicondicional (p ↔ q):</strong> Es <strong>V</strong> cuando <em>p</em> y <em>q</em> tienen igual valor de verdad.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Leyes de De Morgan y Doble Negación
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center">
            <strong class="text-slate-800 block mb-0.5">1ª Ley</strong>
            <span class="font-mono font-bold text-xs sm:text-sm text-slate-900">¬(p ∧ q) ≡ ¬p ∨ ¬q</span>
          </div>
          <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center">
            <strong class="text-slate-800 block mb-0.5">2ª Ley</strong>
            <span class="font-mono font-bold text-xs sm:text-sm text-slate-900">¬(p ∨ q) ≡ ¬p ∧ ¬q</span>
          </div>
        </div>
        <p><strong>Doble negación:</strong> <code>¬(¬p) ≡ p</code>; y <strong>equivalencia del condicional:</strong> <code>(p → q) ≡ ¬p ∨ q</code>.</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Clasificación y Aplicación en Código
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Tautología, contradicción y contingencia:</strong> Siempre V, siempre F, o mezcla de V y F.</li>
          <li><strong class="text-violet-800">Refactorización de condiciones:</strong> <code>!(esAdmin &amp;&amp; activo)</code> equivale a <code>!esAdmin || !activo</code>.</li>
        </ul>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="logica-proposicional">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>De acuerdo con las Leyes de De Morgan, ¿a qué equivale lógicamente la expresión <code>¬(p ∧ q)</code>?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="false" data-feedback="Incorrecto. Al negar una conjunción (∧), el operador cambia a disyunción (∨)." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">¬p ∧ ¬q</button>
        <button type="button" data-opcion="1" data-correcta="true" data-feedback="¡Correcto! Por la primera Ley de De Morgan, ¬(p ∧ q) ≡ ¬p ∨ ¬q." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">¬p ∨ ¬q</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. Cada proposición queda negada al distribuir ¬." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">p ∨ q</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. Revisa la equivalencia ¬(p ∧ q) ≡ ¬p ∨ ¬q." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">p → ¬q</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para construir y evaluar una tabla de verdad:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="t3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Evaluar subexpresiones y la proposición compuesta final fila por fila.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="t1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Contar las <code>n</code> variables proposicionales y determinar <code>2ⁿ</code> filas.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="t2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Asignar todas las combinaciones de V y F en las columnas iniciales.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>El conectivo condicional <code>p → q</code> solo es Falso cuando <code>p</code> es Verdadero y <code>q</code> es Falso.</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! La implicación p → q únicamente falla en el caso V → F." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. Cuando p es V y q es F, p → q resulta Falso." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la equivalencia o clasificación correspondiente a cada expresión:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">¬(p ∨ q):</span>
          <select data-concepto="¬(p ∨ q)" data-ans="a" aria-label="Relacionar segunda Ley de De Morgan" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">¬p ∧ ¬q</option>
            <option value="b">p</option>
            <option value="c">Tautología (siempre V)</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">¬(¬p):</span>
          <select data-concepto="¬(¬p)" data-ans="b" aria-label="Relacionar doble negación" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">¬p ∧ ¬q</option>
            <option value="b">p</option>
            <option value="c">Tautología (siempre V)</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Columna final siempre V:</span>
          <select data-concepto="Columna final siempre V" data-ans="c" aria-label="Relacionar tautología" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">¬p ∧ ¬q</option>
            <option value="b">p</option>
            <option value="c">Tautología (siempre V)</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>¿Cuántas filas contiene la tabla de verdad de una proposición compuesta con <code>n = 3</code> variables lógicas (<code>p, q, r</code>)?</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="8" placeholder="Escribe el número..." aria-label="Número de filas para 3 variables" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! 2³ = 8 filas." data-err="Inténtalo de nuevo (calcula 2 elevado a 3)." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "De acuerdo con las Leyes de De Morgan, ¿a qué equivale lógicamente la expresión ¬(p ∧ q)?",
  opciones: [
    "¬p ∧ ¬q",
    "¬p ∨ ¬q",
    "p ∨ q",
    "p → ¬q"
  ],
  respuestaCorrecta: 1,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] De acuerdo con las Leyes de De Morgan, ¿a qué equivale lógicamente la expresión ¬(p ∧ q)?",
      "opciones": [
        "¬p ∧ ¬q",
        "¬p ∨ ¬q",
        "p ∨ q",
        "p → ¬q"
      ],
      "respuestaCorrecta": 1
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para construir una tabla de verdad",
      "instrucciones": "Ordena la elaboración de la tabla.",
      "items": [
        { "id": "t3", "texto": "Evaluar subexpresiones y la proposición compuesta final fila por fila." },
        { "id": "t1", "texto": "Contar las n variables proposicionales y determinar 2ⁿ filas." },
        { "id": "t2", "texto": "Asignar todas las combinaciones de V y F en las columnas iniciales." }
      ],
      "respuestaCorrecta": ["t1", "t2", "t3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] El condicional p → q solo es Falso cuando p es Verdadero y q es Falso.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada expresión o caso con su equivalencia o tipo:",
      "pares": [
        { "concepto": "¬(p ∨ q)", "definicion": "¬p ∧ ¬q" },
        { "concepto": "¬(¬p)", "definicion": "p" },
        { "concepto": "Columna final siempre V", "definicion": "Tautología (siempre V)" }
      ],
      "respuestaCorrecta": {
        "¬(p ∨ q)": "¬p ∧ ¬q",
        "¬(¬p)": "p",
        "Columna final siempre V": "Tautología (siempre V)"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] ¿Cuántas filas contiene la tabla de verdad de una proposición con 3 variables lógicas?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "8"
    }
  ],
  quiz: [
    {
      "pregunta": "De acuerdo con las Leyes de De Morgan, ¿a qué equivale lógicamente la expresión ¬(p ∧ q)?",
      "opciones": [
        "¬p ∧ ¬q",
        "¬p ∨ ¬q",
        "p ∨ q",
        "p → ¬q"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Cuántas combinaciones (filas) contiene la tabla de verdad de una proposición compuesta con 3 variables lógicas (p, q, r)?",
      "opciones": [
        "6 filas",
        "8 filas",
        "9 filas",
        "12 filas"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "Al aplicar la Ley de De Morgan y la doble negación a la expresión ¬(¬p ∨ q), ¿qué resultado simplificado se obtiene?",
      "opciones": [
        "¬p ∧ ¬q",
        "p ∧ ¬q",
        "p ∨ ¬q",
        "¬p ∨ q"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿En qué único caso el conectivo condicional (p → q) resulta Falso?",
      "opciones": [
        "Cuando p es Falso y q es Verdadero",
        "Cuando p es Verdadero y q es Falso",
        "Cuando ambos p y q son Falsos",
        "Cuando ambos p y q son Verdaderos"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Cómo se clasifica una proposición compuesta cuya columna final en la tabla de verdad es Verdadera para todas las combinaciones posibles?",
      "opciones": [
        "Contradicción",
        "Tautología",
        "Contingencia",
        "Falacia inversa"
      ],
      "respuestaCorrecta": 1
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "De acuerdo con las Leyes de De Morgan, ¿a qué equivale ¬(p ∧ q)?",
      "opciones": [
        "A) ¬p ∧ ¬q",
        "B) ¬p ∨ ¬q",
        "C) p ∨ q"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Cuántas filas tiene la tabla de verdad de una proposición compuesta con 3 variables (p, q, r)?",
      "opciones": [
        "A) 6 filas",
        "B) 8 filas (2³)",
        "C) 9 filas"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Cómo se denomina una fórmula lógica que resulta verdadera para todas las combinaciones posibles?",
      "opciones": [
        "A) Contradicción",
        "B) Tautología",
        "C) Contingencia"
      ],
      "respuestaCorrecta": 1
    }
  ]
};
