export default {
  vista: "redisenada",
  titulo: "Teoría de Conjuntos, Operaciones y Leyes de De Morgan",
  area: "Matemáticas y ciencias básicas",
  subarea: "Matemáticas Discretas",
  duracion: "9 min",
  nivel: "Básico",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/conjuntos-leyes-morgan.jpg",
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
    "Conjuntos",
    "Unión e Intersección",
    "De Morgan",
    "Diagramas de Venn",
    "TIC"
  ],
  competenciaTemaCentral: "Matemáticas Discretas / Álgebra de conjuntos, operaciones fundamentales y leyes de De Morgan",
  objetivoAprendizaje: "Aplicar unión, intersección, diferencia, complemento y leyes de De Morgan sobre conjuntos finitos y diagramas de Venn en un lapso de 9 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/conjuntos-leyes-morgan.jpg"
        alt="Diagramas de Venn de operaciones con conjuntos, complementos y Leyes de De Morgan"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      La <strong class="text-fuchsia-800">teoría de conjuntos</strong> formaliza agrupaciones de elementos discretos y sustenta bases de datos relacionales, consultas lógicas y estructuras de control en programación.
    </p>
    <p>
      Dominar <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">unión, intersección, diferencia y complemento</span> facilita simplificar expresiones mediante las <strong class="text-cyan-800">Leyes de De Morgan</strong>. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "0a0HFmATqAs",
  videoTitulo: "OPERACIONES CON CONJUNTOS - REUNIÓN, INTERSECCIÓN, DIFERENCIA Y COMPLEMENTO - APRENDO EN CASA",
  urlVideo: "https://www.youtube.com/embed/0a0HFmATqAs",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · A ∪ B · A ∩ B · A - B · Aᶜ</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Teoría de Conjuntos, Operaciones y Leyes de De Morgan
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Identifica los elementos pertenecientes a cada operación entre conjuntos y su equivalencia lógica.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Operaciones Básicas entre Conjuntos
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Unión (A ∪ B):</strong> Elementos que están en <code>A</code>, en <code>B</code> o en ambos.</li>
          <li><strong class="text-violet-800">Intersección (A ∩ B):</strong> Elementos comunes que pertenecen simultáneamente a <code>A</code> y a <code>B</code>.</li>
          <li><strong class="text-cyan-800">Diferencia (A - B):</strong> Elementos que pertenecen a <code>A</code> pero NO están en <code>B</code>.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Complemento y Leyes de De Morgan
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <p>Respecto al conjunto universo <code>U</code>, el complemento de <code>A</code> (<code>Aᶜ</code>) contiene los elementos de <code>U</code> que no están en <code>A</code>.</p>
        <p>Por las Leyes de De Morgan: <code>(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ</code> y <code>(A ∩ B)ᶜ = Aᶜ ∪ Bᶜ</code>.</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Subconjuntos y Conjunto Vacío
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Cardinalidad del vacío:</strong> El conjunto vacío <code>∅</code> no contiene elementos, por lo que su cardinalidad es <code>0</code>.</li>
          <li><strong class="text-violet-800">Inclusión:</strong> Si <code>A ⊆ B</code>, entonces los elementos comunes a ambos son exactamente los de <code>A</code> (<code>A ∩ B = A</code>).</li>
        </ul>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="teoria-conjuntos">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>Si <code>A = {1, 2, 3, 4}</code> y <code>B = {3, 4, 5, 6}</code>, ¿cuál es la intersección <code>A ∩ B</code>?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! Los elementos comunes a A y B son {3, 4}." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">{3, 4}</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. {1, 2, 5, 6} corresponde a la diferencia simétrica, no a la intersección." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">{1, 2, 5, 6}</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. {1, 2} es la diferencia A - B." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">{1, 2}</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. {1, 2, 3, 4, 5, 6} es la unión A ∪ B." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">{1, 2, 3, 4, 5, 6}</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para evaluar la expresión de conjuntos <code>(A - B) ∪ C</code>:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="c3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Unir el resultado anterior con los elementos del conjunto <code>C</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="c1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Identificar los elementos que pertenecen a <code>A</code> y no pertenecen a <code>B</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="c2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Formar el conjunto diferencia <code>A - B</code>.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>Según las Leyes de De Morgan, el complemento de la unión <code>(A ∪ B)ᶜ</code> equivale a <code>Aᶜ ∩ Bᶜ</code>.</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! Al negar una unión (∪), se obtiene la intersección (∩) de los complementos: (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. (A ∪ B)ᶜ es igual a Aᶜ ∩ Bᶜ." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la descripción o equivalencia correspondiente a cada operación:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">A - B:</span>
          <select data-concepto="A - B" data-ans="a" aria-label="Relacionar diferencia A - B" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Elementos de A que no están en B</option>
            <option value="b">Aᶜ ∪ Bᶜ</option>
            <option value="c">A si A ⊆ B</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">(A ∩ B)ᶜ:</span>
          <select data-concepto="(A ∩ B)ᶜ" data-ans="b" aria-label="Relacionar complemento de intersección" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Elementos de A que no están en B</option>
            <option value="b">Aᶜ ∪ Bᶜ</option>
            <option value="c">A si A ⊆ B</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">A ∩ B cuando A ⊆ B:</span>
          <select data-concepto="A ∩ B cuando A ⊆ B" data-ans="c" aria-label="Relacionar intersección de subconjunto" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Elementos de A que no están en B</option>
            <option value="b">Aᶜ ∪ Bᶜ</option>
            <option value="c">A si A ⊆ B</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>¿Cuál es la cardinalidad (número de elementos) del conjunto vacío <code>∅</code>?</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="0" placeholder="Escribe el número..." aria-label="Cardinalidad del conjunto vacío" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! El conjunto vacío ∅ tiene cardinalidad 0." data-err="Inténtalo de nuevo (el conjunto vacío no contiene elementos)." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "Si A = {1, 2, 3, 4} y B = {3, 4, 5, 6}, ¿cuál es la intersección A ∩ B?",
  opciones: [
    "{3, 4}",
    "{1, 2, 5, 6}",
    "{1, 2}",
    "{1, 2, 3, 4, 5, 6}"
  ],
  respuestaCorrecta: 0,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] Si A = {1, 2, 3, 4} y B = {3, 4, 5, 6}, ¿cuál es la intersección A ∩ B?",
      "opciones": [
        "{3, 4}",
        "{1, 2, 5, 6}",
        "{1, 2}",
        "{1, 2, 3, 4, 5, 6}"
      ],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para evaluar (A - B) ∪ C",
      "instrucciones": "Ordena la secuencia correcta de operaciones entre conjuntos.",
      "items": [
        { "id": "c3", "texto": "Unir el resultado anterior con los elementos del conjunto C." },
        { "id": "c1", "texto": "Identificar los elementos que pertenecen a A y no pertenecen a B." },
        { "id": "c2", "texto": "Formar el conjunto diferencia A - B." }
      ],
      "respuestaCorrecta": ["c1", "c2", "c3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] Según las Leyes de De Morgan, (A ∪ B)ᶜ equivale a Aᶜ ∩ Bᶜ.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada operación con su resultado o definición:",
      "pares": [
        { "concepto": "A - B", "definicion": "Elementos de A que no están en B" },
        { "concepto": "(A ∩ B)ᶜ", "definicion": "Aᶜ ∪ Bᶜ" },
        { "concepto": "A ∩ B cuando A ⊆ B", "definicion": "A si A ⊆ B" }
      ],
      "respuestaCorrecta": {
        "A - B": "Elementos de A que no están en B",
        "(A ∩ B)ᶜ": "Aᶜ ∪ Bᶜ",
        "A ∩ B cuando A ⊆ B": "A si A ⊆ B"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] ¿Cuál es la cardinalidad del conjunto vacío ∅?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "0"
    }
  ],
  quiz: [
    {
      "pregunta": "Si A = {1, 2, 3, 4} y B = {3, 4, 5, 6}, ¿cuál es la intersección A ∩ B?",
      "opciones": [
        "{3, 4}",
        "{1, 2, 5, 6}",
        "{1, 2}",
        "{1, 2, 3, 4, 5, 6}"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Según las Leyes de De Morgan, ¿a qué equivale (A ∪ B)ᶜ?",
      "opciones": [
        "Aᶜ ∩ Bᶜ",
        "Aᶜ ∪ Bᶜ",
        "A - B",
        "U"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué representa A - B?",
      "opciones": [
        "Elementos de A que no están en B",
        "Elementos comunes de A y B",
        "Todos los elementos de A y B",
        "El complemento de B"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Cuál es la cardinalidad del conjunto vacío ∅?",
      "opciones": [
        "0",
        "1",
        "Infinita",
        "2"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si A ⊆ B, entonces A ∩ B es igual a:",
      "opciones": [
        "A",
        "∅",
        "Bᶜ",
        "U"
      ],
      "respuestaCorrecta": 0
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "¿Cuál es la cardinalidad del conjunto vacío ∅?",
      "opciones": [
        "A) 0",
        "B) 1",
        "C) Infinita"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si A ⊆ B, entonces A ∩ B es igual a:",
      "opciones": [
        "A) A",
        "B) ∅",
        "C) Bᶜ"
      ],
      "respuestaCorrecta": 0
    }
  ]
};
