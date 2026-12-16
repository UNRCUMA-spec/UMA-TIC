export default {
  
  vista: "redisenada",
  titulo: "Lógica Proposicional, Tablas de Verdad y Equivalencias",
  area: "Matemáticas y ciencias básicas",
  subarea: "Matemáticas Discretas",
  duracion: "8 min",
  nivel: "Básico",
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
    "Matemáticas Discretas",
    "Lógica Proposicional",
    "Tablas de Verdad",
    "De Morgan",
    "Álgebra de Boole"
  ],
  competenciaTemaCentral: "Matemáticas Discretas / Conectivos lógicos, tablas de verdad y Leyes de De Morgan",
  objetivoAprendizaje: "Evaluar proposiciones compuestas mediante tablas de verdad y simplificar expresiones booleanas aplicando las Leyes de De Morgan en estructuras de control de software en un lapso de 8 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-4 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2 shadow-sm">
    <p>
      La <strong class="text-fuchsia-800">lógica proposicional</strong> formaliza el razonamiento binario (<strong class="text-violet-800">Verdadero = 1, Falso = 0</strong>) utilizado en circuitos digitales, consultas de bases de datos y condiciones de programación (if/else).
    </p>
    <p>
      Permite analizar combinaciones de verdad y simplificar expresiones complejas mediante equivalencias lógicas como las <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">Leyes de De Morgan</span>. Explora los conectivos fundamentales, las tablas de verdad y los trucos para simplificar expresiones booleanas desplegando cada sección:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "3FyMqGM2awU",
  videoTitulo: "Leyes De Morgan PROPOSICIONES LÓGICAS | Álgebra de Boole — Matemáticas profeguille",
  urlVideo: "https://youtube.com",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-4 shadow-sm">
  <!-- Tarjeta Cabecera -->
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · ¬(p ∧ q) ≡ ¬p ∨ ¬q · Lógica Binaria</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Lógica Proposicional, Tablas de Verdad y Equivalencias
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Una experiencia de microaprendizaje para evaluar proposiciones compuestas y optimizar condiciones lógicas en software.
    </p>
  </div>

  <!-- Ícono Central y Subtítulo -->
  <div class="text-center space-y-2">
    <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-50 to-cyan-50 border-2 border-violet-500 shadow-sm mx-auto">
      <i class="fas fa-code-branch text-3xl text-fuchsia-700"></i>
    </div>
    <h4 class="font-bold text-slate-900 text-base">Guía Interactiva: Conectivos, Tablas y De Morgan</h4>
    <p class="text-xs text-slate-600">Haz clic en cada botón para desplegar las reglas de verdad, las Leyes de De Morgan y los trucos de simplificación</p>
  </div>

  <!-- Cascada de Acordeones (Fuchsia / Violet / Cyan / Amber) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <!-- Acordeón 1: Conectivos Lógicos y Tablas de Verdad -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300 shadow-xs">1</span>
          Conectivos Lógicos y Tablas de Verdad (2ⁿ)
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>Una proposición es un enunciado que solo puede ser <strong class="text-violet-800">Verdadero (V / 1)</strong> o <strong class="text-fuchsia-800">Falso (F / 0)</strong>. Para <strong class="text-cyan-800">n</strong> proposiciones simples, su tabla de verdad tiene exactamente <span class="bg-amber-100 text-amber-900 font-bold px-1 rounded">2ⁿ filas</span>.</p>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Negación (¬p / !p):</strong> Invierte el valor de verdad (V pasa a F, F pasa a V).</li>
          <li><strong class="text-violet-800">Conjunción (p ∧ q / &amp;&amp;):</strong> Solo es <strong>V</strong> cuando <em>ambas</em> son verdaderas.</li>
          <li><strong class="text-cyan-800">Disyunción inclusiva (p ∨ q / ||):</strong> Solo es <strong>F</strong> cuando <em>ambas</em> son falsas.</li>
          <li><strong class="text-fuchsia-800">Condicional (p → q):</strong> Solo es <strong>F</strong> cuando el antecedente <em>p</em> es V y el consecuente <em>q</em> es F ("V → F es F").</li>
          <li><strong class="text-violet-800">Bicondicional (p ↔ q):</strong> Es <strong>V</strong> cuando ambas tienen el <em>mismo</em> valor de verdad.</li>
        </ul>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2 rounded-lg border-2 border-cyan-300 text-center text-xs font-semibold text-slate-900">
          Resultado final: <strong>Tautología</strong> (siempre V) · <strong>Contradicción</strong> (siempre F) · <strong>Contingencia</strong> (mezcla V y F).
        </div>
      </div>
    </details>

    <!-- Acordeón 2: Leyes de De Morgan y Equivalencias -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300 shadow-xs">2</span>
          Leyes de De Morgan y Doble Negación
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>Las <strong class="text-fuchsia-800">Leyes de De Morgan</strong> permiten distribuir una negación externa dentro de un paréntesis negando cada proposición e invirtiendo el operador (<strong class="text-violet-800">∧</strong> cambia a <strong class="text-cyan-800">∨</strong> y viceversa):</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 my-1">
          <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center">
            <strong class="text-slate-800 block mb-0.5">1ª Ley (Negar "Y")</strong>
            <span class="font-mono font-bold text-sm text-slate-900">¬(p ∧ q) ≡ ¬p ∨ ¬q</span>
          </div>
          <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center">
            <strong class="text-slate-800 block mb-0.5">2ª Ley (Negar "O")</strong>
            <span class="font-mono font-bold text-sm text-slate-900">¬(p ∨ q) ≡ ¬p ∧ ¬q</span>
          </div>
        </div>
        <ul class="list-disc pl-4 space-y-1">
          <li><strong class="text-violet-800">Ley de Doble Negación:</strong> Dos negaciones seguidas se cancelan entre sí: <span class="bg-amber-100 text-amber-900 font-bold px-1 rounded">¬(¬p) ≡ p</span> (como se aplica en los ejemplos del video: <em>¬(p ∧ ¬q) ≡ ¬p ∨ ¬(¬q) ≡ ¬p ∨ q</em>).</li>
          <li><strong class="text-cyan-800">Equivalencia del Condicional:</strong> Muy útil en programación para eliminar flechas: <strong>(p → q) ≡ ¬p ∨ q</strong>.</li>
        </ul>
      </div>
    </details>

    <!-- Acordeón 3: Trucos y Consejos para Simplificar en 8 Minutos -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-cyan-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300 shadow-xs">3</span>
          Trucos para Tablas de Verdad y Código (Meta: 8 min)
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-fuchsia-200 bg-white space-y-2.5 leading-relaxed">
        <div class="bg-gradient-to-r from-violet-50/80 to-fuchsia-50/80 p-3 rounded-lg border-2 border-fuchsia-300 space-y-1.5">
          <strong class="text-fuchsia-900 block">A. Truco para llenar tablas de verdad en segundos</strong>
          <ul class="list-disc pl-4 space-y-1">
            <li><strong class="text-violet-800">Divide en mitades:</strong> Para <em>n = 3</em> (8 filas), la 1ª columna lleva <strong>4 V y 4 F</strong>; la 2ª lleva bloques de <strong>2 V y 2 F</strong>; la 3ª alterna de <strong>1 en 1 (V, F, V, F...)</strong>. Así nunca repites ni omites combinaciones.</li>
            <li><strong class="text-cyan-800">Busca el "caso único" de cada operador:</strong> No memorices las 4 filas de cada tabla. Solo recuerda la excepción: en <strong>∧</strong> busca <em>V ∧ V = V</em>; en <strong>∨</strong> busca <em>F ∨ F = F</em>; en <strong>→</strong> busca <em>V → F = F</em>.</li>
          </ul>
        </div>
        <div class="space-y-1.5">
          <strong class="text-slate-900 block">B. Aplicación directa en programación (Refactorización)</strong>
          <ul class="list-disc pl-4 space-y-1">
            <li><strong class="text-fuchsia-800">Limpia condiciones negadas:</strong> En código, escribir <code>if (!(esAdmin && activo))</code> es difícil de leer. Aplica De Morgan para convertirlo en <code>if (!esAdmin || !activo)</code>.</li>
            <li><strong class="text-amber-800">Jerarquía de operadores:</strong> Si no hay paréntesis, resuelve siempre en este orden: <strong>1° ¬</strong> (negación) &rarr; <strong>2° ∧</strong> (conjunción) &rarr; <strong>3° ∨</strong> (disyunción) &rarr; <strong>4° →</strong> (condicional) &rarr; <strong>5° ↔</strong> (bicondicional).</li>
          </ul>
        </div>
      </div>
    </details>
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
      pregunta: "De acuerdo con las Leyes de De Morgan, ¿a qué equivale lógicamente la expresión ¬(p ∧ q)?",
      opciones: [
        "¬p ∧ ¬q",
        "¬p ∨ ¬q",
        "p ∨ q",
        "p → ¬q"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuántas combinaciones (filas) contiene la tabla de verdad de una proposición compuesta con 3 variables lógicas (p, q, r)?",
      opciones: [
        "6 filas",
        "8 filas",
        "9 filas",
        "12 filas"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "Al aplicar la Ley de De Morgan y la doble negación a la expresión ¬(¬p ∨ q), ¿qué resultado simplificado se obtiene?",
      opciones: [
        "¬p ∧ ¬q",
        "p ∧ ¬q",
        "p ∨ ¬q",
        "¬p ∨ q"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿En qué único caso el conectivo condicional (p → q) resulta Falso?",
      opciones: [
        "Cuando p es Falso y q es Verdadero",
        "Cuando p es Verdadero y q es Falso",
        "Cuando ambos p y q son Falsos",
        "Cuando ambos p y q son Verdaderos"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cómo se clasifica una proposición compuesta cuya columna final en la tabla de verdad es Verdadera para todas las combinaciones posibles?",
      opciones: [
        "Contradicción",
        "Tautología",
        "Contingencia",
        "Falacia inversa"
      ],
      respuestaCorrecta: 1
    }
  ],
  quiz: [
    {
      pregunta: "De acuerdo con las Leyes de De Morgan, ¿a qué equivale lógicamente la expresión ¬(p ∧ q)?",
      opciones: [
        "¬p ∧ ¬q",
        "¬p ∨ ¬q",
        "p ∨ q",
        "p → ¬q"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuántas combinaciones (filas) contiene la tabla de verdad de una proposición compuesta con 3 variables lógicas (p, q, r)?",
      opciones: [
        "6 filas",
        "8 filas",
        "9 filas",
        "12 filas"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "Al aplicar la Ley de De Morgan y la doble negación a la expresión ¬(¬p ∨ q), ¿qué resultado simplificado se obtiene?",
      opciones: [
        "¬p ∧ ¬q",
        "p ∧ ¬q",
        "p ∨ ¬q",
        "¬p ∨ q"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿En qué único caso el conectivo condicional (p → q) resulta Falso?",
      opciones: [
        "Cuando p es Falso y q es Verdadero",
        "Cuando p es Verdadero y q es Falso",
        "Cuando ambos p y q son Falsos",
        "Cuando ambos p y q son Verdaderos"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cómo se clasifica una proposición compuesta cuya columna final en la tabla de verdad es Verdadera para todas las combinaciones posibles?",
      opciones: [
        "Contradicción",
        "Tautología",
        "Contingencia",
        "Falacia inversa"
      ],
      respuestaCorrecta: 1
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      pregunta: "De acuerdo con las Leyes de De Morgan, ¿a qué equivale ¬(p ∧ q)?",
      opciones: [
        "A) ¬p ∧ ¬q",
        "B) ¬p ∨ ¬q",
        "C) p ∨ q"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuántas filas tiene la tabla de verdad de una proposición compuesta con 3 variables (p, q, r)?",
      opciones: [
        "A) 6 filas",
        "B) 8 filas (2³)",
        "C) 9 filas"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cómo se denomina una fórmula lógica que resulta verdadera para todas las combinaciones posibles?",
      opciones: [
        "A) Contradicción",
        "B) Tautología",
        "C) Contingencia"
      ],
      respuestaCorrecta: 1
    }
  ]
};
