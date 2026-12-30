export default {
  vista: "redisenada",
  titulo: "Regla de la Cadena y Optimización de Funciones",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Diferencial",
  duracion: "9 min",
  nivel: "Intermedio",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/regla-cadena.jpg",
  temaColor: {
    primario: "fuchsia",
    secundario: "violet",
    acento: "cyan",
    destacado: "amber",
    gradienteFondo: "from-fuchsia-50 via-violet-50 to-cyan-50",
    bordePrincipal: "border-fuchsia-400"
  },
  tags: [
    "Cálculo Diferencial",
    "Regla de la Cadena",
    "Máximos y Mínimos",
    "Derivadas",
    "Optimización",
    "TIC"
  ],
  competenciaTemaCentral: "Cálculo Diferencial / Derivación de funciones compuestas y criterios de extremos locales",
  objetivoAprendizaje: "Aplicar la regla de la cadena para derivar funciones compuestas y utilizar los criterios de la primera y segunda derivada para hallar máximos y mínimos locales en un lapso de 9 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/regla-cadena.jpg"
        alt="Reflexión matemática sobre la regla de la cadena en optimización y relación dF/dt = (dF/dx)(dx/dt)"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      Cuando una variable depende de una función intermedia, la <strong class="text-fuchsia-800">Regla de la Cadena</strong> calcula su tasa de cambio total derivando de afuera hacia adentro: <strong class="text-violet-800">d/dx [f(g(x))] = f'(g(x)) · g'(x)</strong>.
    </p>
    <p>
      Para optimizar procesos en ingeniería, combinamos esta derivada con los <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">criterios de primera y segunda derivada</span> para hallar máximos y mínimos locales. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "R5ajzeW0rj0",
  videoTitulo: "Derivadas REGLA DE LA CADENA Explicada Paso a Paso — Los Profes de Ciencias",
  urlVideo: "https://www.youtube.com/embed/R5ajzeW0rj0",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · d/dx [f(g(x))] · Extremos Locales</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Regla de la Cadena y Optimización de Funciones
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Deriva funciones compuestas y clasifica máximos y mínimos locales mediante puntos críticos y concavidad.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Regla de la Cadena (De Afuera Hacia Adentro)
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>Si <strong>y = f(u)</strong> y <strong>u = g(x)</strong>, se deriva la función exterior manteniendo <code>u</code> y se multiplica por <code>g'(x)</code>:</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          d/dx [ f(g(x)) ] = f'(g(x)) · g'(x)
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Potencia compuesta:</strong> <code>d/dx [g(x)]ⁿ = n · [g(x)]ⁿ⁻¹ · g'(x)</code>.</li>
          <li><strong class="text-violet-800">Exponencial:</strong> <code>d/dx [e^(g(x))] = e^(g(x)) · g'(x)</code>.</li>
          <li><strong class="text-cyan-800">Trigonométrica:</strong> <code>d/dx [sen(3x)] = 3 · cos(3x)</code>.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Optimización: Puntos Críticos y Segunda Derivada
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>Halla puntos críticos resolviendo <code>f'(x) = 0</code> y evalúa en <code>f''(c)</code>:</p>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Mínimo local:</strong> Si <code>f'(c) = 0</code> y <code>f''(c) &gt; 0</code> (cóncava hacia arriba).</li>
          <li><strong class="text-violet-800">Máximo local:</strong> Si <code>f'(c) = 0</code> y <code>f''(c) &lt; 0</code> (cóncava hacia abajo).</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Consejos Prácticos en Derivación Compuesta
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Reescribe potencias:</strong> Expresa <code>sen²(3x)</code> como <code>[sen(3x)]²</code> antes de derivar.</li>
          <li><strong class="text-violet-800">No sustituyas antes de derivar:</strong> Mantén la función interior intacta al aplicar la derivada exterior.</li>
        </ul>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="regla-cadena">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>¿Cuál es la derivada de la función compuesta <code>h(x) = (3x + 1)²</code> aplicando la regla de la cadena?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! d/dx[(3x + 1)²] = 2(3x + 1) · 3 = 6(3x + 1)." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">6(3x + 1)</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. Falta multiplicar por la derivada interna d/dx(3x + 1) = 3." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">2(3x + 1)</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. El exponente exterior baja a 1 al aplicar la regla de la potencia." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">3(3x + 1)²</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. Revisa el factor 2 · (3x + 1) · 3." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">6x + 1</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para optimizar una función compuesta <code>f(g(x))</code>:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="p3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Evaluar cada punto crítico en <code>f''(c)</code> para clasificar máximo o mínimo.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="p1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Derivar <code>f(g(x))</code> usando la regla de la cadena: <code>f'(g(x)) · g'(x)</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="p2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Igualar la primera derivada a cero (<code>f'(x) = 0</code>) para hallar puntos críticos.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>Si en un punto crítico <code>x = c</code> se cumple que <code>f'(c) = 0</code> y <code>f''(c) &gt; 0</code>, la función presenta un mínimo local en <code>x = c</code>.</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! Cuando f'(c) = 0 y f''(c) > 0, la concavidad es hacia arriba y corresponde a un mínimo local." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. f''(c) > 0 indica concavidad hacia arriba (mínimo local)." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la derivada o criterio correspondiente a cada expresión:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">y = e^(5x):</span>
          <select data-concepto="y = e^(5x)" data-ans="a" aria-label="Relacionar exponencial compuesta" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">5 · e^(5x)</option>
            <option value="b">3 · cos(3x)</option>
            <option value="c">Máximo local (f''(c) &lt; 0)</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">y = sen(3x):</span>
          <select data-concepto="y = sen(3x)" data-ans="b" aria-label="Relacionar seno compuesto" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">5 · e^(5x)</option>
            <option value="b">3 · cos(3x)</option>
            <option value="c">Máximo local (f''(c) &lt; 0)</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">f'(c) = 0 y f''(c) &lt; 0:</span>
          <select data-concepto="f'(c) = 0 y f''(c) < 0" data-ans="c" aria-label="Relacionar criterio de máximo local" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">5 · e^(5x)</option>
            <option value="b">3 · cos(3x)</option>
            <option value="c">Máximo local (f''(c) &lt; 0)</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>Si <code>h(x) = (3x + 1)²</code>, ¿cuál es el coeficiente numérico que acompaña a <code>(3x + 1)</code> en su derivada <code>h'(x)</code>?</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="6" placeholder="Escribe el número..." aria-label="Coeficiente de h'(x)" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! h'(x) = 2 · (3x + 1) · 3 = 6(3x + 1)." data-err="Inténtalo de nuevo (multiplica 2 por 3)." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "Si en un punto crítico x = c se cumple que f'(c) = 0 y f''(c) > 0, ¿qué presenta la función en x = c?",
  opciones: [
    "Un máximo local",
    "Un mínimo local",
    "Una asíntota vertical",
    "Una discontinuidad evitable"
  ],
  respuestaCorrecta: 1,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] ¿Cuál es la derivada de la función compuesta h(x) = (3x + 1)² aplicando la regla de la cadena?",
      "opciones": [
        "6(3x + 1)",
        "2(3x + 1)",
        "3(3x + 1)²",
        "6x + 1"
      ],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para optimizar una función compuesta f(g(x))",
      "instrucciones": "Ordena la secuencia para derivar, hallar puntos críticos y clasificar extremos.",
      "items": [
        { "id": "p3", "texto": "Evaluar cada punto crítico en f''(c) para clasificar máximo o mínimo." },
        { "id": "p1", "texto": "Derivar f(g(x)) usando la regla de la cadena: f'(g(x)) · g'(x)." },
        { "id": "p2", "texto": "Igualar la primera derivada a cero (f'(x) = 0) para hallar puntos críticos." }
      ],
      "respuestaCorrecta": ["p1", "p2", "p3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] Si en un punto crítico x = c se cumple que f'(c) = 0 y f''(c) > 0, la función presenta un mínimo local.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada función o criterio con su resultado:",
      "pares": [
        { "concepto": "y = e^(5x)", "definicion": "5 · e^(5x)" },
        { "concepto": "y = sen(3x)", "definicion": "3 · cos(3x)" },
        { "concepto": "f'(c) = 0 y f''(c) < 0", "definicion": "Máximo local (f''(c) < 0)" }
      ],
      "respuestaCorrecta": {
        "y = e^(5x)": "5 · e^(5x)",
        "y = sen(3x)": "3 · cos(3x)",
        "f'(c) = 0 y f''(c) < 0": "Máximo local (f''(c) < 0)"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] En h(x) = (3x + 1)², ¿qué número multiplica a (3x + 1) en h'(x)?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "6"
    }
  ],
  quiz: [
    {
      "pregunta": "¿Cuál es la derivada de la función compuesta h(x) = (3x + 1)² aplicando la regla de la cadena?",
      "opciones": [
        "6(3x + 1)",
        "2(3x + 1)",
        "3(3x + 1)²",
        "6x + 1"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si en un punto crítico x = c se cumple que f'(c) = 0 y f''(c) > 0, ¿qué presenta la función en x = c?",
      "opciones": [
        "Un máximo local",
        "Un mínimo local",
        "Una asíntota vertical",
        "Una discontinuidad evitable"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "Si en un punto crítico x = c se cumple que f'(c) = 0 y f''(c) < 0, ¿qué presenta la función en x = c?",
      "opciones": [
        "Un mínimo local",
        "Un máximo local",
        "Un punto de inflexión horizontal",
        "Una raíz múltiple"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Cuál es la derivada de la función exponencial compuesta y = e^(5x)?",
      "opciones": [
        "e^(5x)",
        "5 · e^(5x)",
        "5x · e^(5x-1)",
        "e^5"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Cuál es la derivada de la función trigonométrica compuesta y = sen(3x)?",
      "opciones": [
        "cos(3x)",
        "-3 · cos(3x)",
        "3 · cos(3x)",
        "3 · sen(3x)"
      ],
      "respuestaCorrecta": 2
    }
  ]
};

