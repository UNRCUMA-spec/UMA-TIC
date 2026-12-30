export default {
  vista: "redisenada",
  titulo: "Relaciones Binarias, Equivalencia y Orden en Conjuntos",
  area: "Matemáticas y ciencias básicas",
  subarea: "Matemáticas Discretas",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/relaciones-equvalencia.jpg",
  temaColor: {
    "primario": "fuchsia",
    "secundario": "violet",
    "acento": "cyan",
    "destacado": "amber",
    "gradienteFondo": "from-fuchsia-50 via-violet-50 to-cyan-50",
    "bordePrincipal": "border-fuchsia-400"
  },
  tags: [
    "Matemáticas Discretas",
    "Relaciones",
    "Equivalencia",
    "Orden Parcial",
    "Particiones",
    "TIC"
  ],
  competenciaTemaCentral: "Matemáticas Discretas / Propiedades de relaciones binarias, equivalencia y orden",
  objetivoAprendizaje: "Evaluar propiedades reflexiva, simétrica, antisimétrica y transitiva para distinguir relaciones de equivalencia y de orden en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/relaciones-equvalencia.jpg"
        alt="Diagrama de relación binaria entre dos conjuntos mediante flechas"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      Una <strong class="text-fuchsia-800">relación binaria</strong> sobre un conjunto vincula pares ordenados y permite clasificar o jerarquizar datos en estructuras discretas.
    </p>
    <p>
      Las <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">relaciones de equivalencia</span> particionan el conjunto en clases disjuntas, mientras que las de <strong class="text-cyan-800">orden</strong> organizan precedencias y dependencias. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "0X0SThhVYRc",
  videoTitulo: "Relaciones de equivalencia",
  urlVideo: "https://www.youtube.com/embed/0X0SThhVYRc",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · Reflexiva · Simétrica · Transitiva</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Relaciones Binarias, Equivalencia y Orden en Conjuntos
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Distingue entre relaciones de equivalencia y relaciones de orden según sus propiedades formales.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Relación de Equivalencia y Clases
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <p>Es <strong>reflexiva</strong>, <strong>simétrica</strong> y <strong>transitiva</strong>. Genera clases de equivalencia disjuntas que forman una partición del conjunto.</p>
        <p>Ejemplo clásico: la igualdad (<code>=</code>) o la congruencia módulo <code>m</code> en números enteros.</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Relación de Orden Parcial
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <p>Un orden parcial es <strong>reflexivo</strong>, <strong>antisimétrico</strong> y <strong>transitivo</strong> (por ejemplo, "divide a" en enteros positivos o "es subconjunto de").</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Propiedades Formales en un Conjunto A
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Reflexiva:</strong> Todo <code>a ∈ A</code> cumple <code>(a, a) ∈ R</code>.</li>
          <li><strong class="text-violet-800">Simétrica / Antisimétrica:</strong> En simetría, <code>(a, b) ∈ R ⇒ (b, a) ∈ R</code>; en antisimetría, <code>(a, b) ∈ R</code> y <code>(b, a) ∈ R ⇒ a = b</code>.</li>
          <li><strong class="text-cyan-800">Transitiva:</strong> Si <code>(a, b) ∈ R</code> y <code>(b, c) ∈ R</code>, entonces <code>(a, c) ∈ R</code>.</li>
        </ul>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="relaciones-equivalencia">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>¿Qué tres propiedades caracterizan a una relación de equivalencia?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! Una relación de equivalencia es reflexiva, simétrica y transitiva." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Reflexiva, simétrica y transitiva</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. La antisimetría corresponde a relaciones de orden, no de equivalencia." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Reflexiva, antisimétrica y conexa</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. También se requiere la propiedad reflexiva." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Solo simétrica y transitiva</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. Una relación de equivalencia exige reflexividad, simetría y transitividad." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Irreflexiva, simétrica y cíclica</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para validar una relación de equivalencia <code>R</code> sobre un conjunto <code>A</code>:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="r3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Verificar transitividad: si <code>(a,b) ∈ R</code> y <code>(b,c) ∈ R</code>, entonces <code>(a,c) ∈ R</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="r1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Verificar reflexividad: comprobar que <code>(a,a) ∈ R</code> para todo <code>a ∈ A</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="r2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Verificar simetría: comprobar que si <code>(a,b) ∈ R</code>, entonces <code>(b,a) ∈ R</code>.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>Dos clases de equivalencia distintas de un mismo conjunto son disjuntas entre sí (no comparten elementos).</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! Las clases de equivalencia particionan el conjunto en subconjuntos no vacíos y disjuntos dos a dos." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. Clases de equivalencia distintas no se intersecan." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la propiedad o definición formal correspondiente a cada concepto:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Reflexividad:</span>
          <select data-concepto="Reflexividad" data-ans="a" aria-label="Relacionar Reflexividad" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Todo a ∈ A cumple (a, a) ∈ R</option>
            <option value="b">Si (a, b) ∈ R y (b, a) ∈ R entonces a = b</option>
            <option value="c">Si (a, b) ∈ R y (b, c) ∈ R entonces (a, c) ∈ R</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Antisimetría:</span>
          <select data-concepto="Antisimetría" data-ans="b" aria-label="Relacionar Antisimetría" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Todo a ∈ A cumple (a, a) ∈ R</option>
            <option value="b">Si (a, b) ∈ R y (b, a) ∈ R entonces a = b</option>
            <option value="c">Si (a, b) ∈ R y (b, c) ∈ R entonces (a, c) ∈ R</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Transitividad:</span>
          <select data-concepto="Transitividad" data-ans="c" aria-label="Relacionar Transitividad" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Todo a ∈ A cumple (a, a) ∈ R</option>
            <option value="b">Si (a, b) ∈ R y (b, a) ∈ R entonces a = b</option>
            <option value="c">Si (a, b) ∈ R y (b, c) ∈ R entonces (a, c) ∈ R</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>¿Cuántas propiedades formales básicas (reflexiva, simétrica y transitiva) definen una relación de equivalencia?</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="3" placeholder="Escribe el número..." aria-label="Número de propiedades de equivalencia" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! Son 3 propiedades: reflexiva, simétrica y transitiva." data-err="Inténtalo de nuevo (reflexiva, simétrica y transitiva)." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "¿Qué tres propiedades caracterizan a una relación de equivalencia?",
  opciones: [
    "Reflexiva, simétrica y transitiva",
    "Reflexiva, antisimétrica y conexa",
    "Solo simétrica y transitiva",
    "Irreflexiva, simétrica y cíclica"
  ],
  respuestaCorrecta: 0,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] ¿Qué tres propiedades caracterizan a una relación de equivalencia?",
      "opciones": [
        "Reflexiva, simétrica y transitiva",
        "Reflexiva, antisimétrica y conexa",
        "Solo simétrica y transitiva",
        "Irreflexiva, simétrica y cíclica"
      ],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para validar una relación de equivalencia",
      "instrucciones": "Ordena las comprobaciones formales sobre una relación R en un conjunto A.",
      "items": [
        { "id": "r3", "texto": "Verificar transitividad: si (a,b) ∈ R y (b,c) ∈ R, entonces (a,c) ∈ R." },
        { "id": "r1", "texto": "Verificar reflexividad: comprobar que (a,a) ∈ R para todo a ∈ A." },
        { "id": "r2", "texto": "Verificar simetría: comprobar que si (a,b) ∈ R, entonces (b,a) ∈ R." }
      ],
      "respuestaCorrecta": ["r1", "r2", "r3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] Dos clases de equivalencia distintas de un mismo conjunto son disjuntas entre sí.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada propiedad con su definición formal:",
      "pares": [
        { "concepto": "Reflexividad", "definicion": "Todo a ∈ A cumple (a, a) ∈ R" },
        { "concepto": "Antisimetría", "definicion": "Si (a, b) ∈ R y (b, a) ∈ R entonces a = b" },
        { "concepto": "Transitividad", "definicion": "Si (a, b) ∈ R y (b, c) ∈ R entonces (a, c) ∈ R" }
      ],
      "respuestaCorrecta": {
        "Reflexividad": "Todo a ∈ A cumple (a, a) ∈ R",
        "Antisimetría": "Si (a, b) ∈ R y (b, a) ∈ R entonces a = b",
        "Transitividad": "Si (a, b) ∈ R y (b, c) ∈ R entonces (a, c) ∈ R"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] ¿Cuántas propiedades definen una relación de equivalencia?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "3"
    }
  ],
  quiz: [
    {
      "pregunta": "¿Qué tres propiedades caracterizan a una relación de equivalencia?",
      "opciones": [
        "Reflexiva, simétrica y transitiva",
        "Reflexiva, antisimétrica y conexa",
        "Solo simétrica y transitiva",
        "Irreflexiva, simétrica y cíclica"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué propiedad distingue a una relación de orden parcial frente a una de equivalencia?",
      "opciones": [
        "La antisimetría",
        "La reflexividad",
        "La transitividad",
        "La vaciedad"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Cómo son entre sí distintas clases de equivalencia de un conjunto?",
      "opciones": [
        "Disjuntas entre sí",
        "Idénticas siempre",
        "Vacías por definición",
        "Subconjuntos de un solo elemento"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "La propiedad reflexiva en A significa que:",
      "opciones": [
        "Todo a ∈ A está relacionado consigo mismo",
        "Si aRb entonces bRa",
        "Si aRb y bRc entonces aRc",
        "Ningún elemento se relaciona consigo mismo"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "La relación 'es igual a' (=) sobre un conjunto es una relación de:",
      "opciones": [
        "Equivalencia",
        "Orden estricto",
        "Incompatibilidad",
        "Ninguna de las anteriores"
      ],
      "respuestaCorrecta": 0
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "La propiedad reflexiva en A significa que:",
      "opciones": [
        "A) Todo a ∈ A está relacionado consigo mismo",
        "B) Si aRb entonces bRa",
        "C) Si aRb y bRc entonces aRc"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "La relación 'es igual a' (=) es una relación de:",
      "opciones": [
        "A) Equivalencia",
        "B) Orden estricto",
        "C) Ninguna de las anteriores"
      ],
      "respuestaCorrecta": 0
    }
  ]
};

