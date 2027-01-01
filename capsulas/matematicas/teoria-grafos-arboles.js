export default {
  vista: "redisenada",
  titulo: "Teoría de Grafos: Representación, Caminos y Árboles",
  area: "Matemáticas y ciencias básicas",
  subarea: "Matemáticas Discretas",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/teoria-grafos-arboles.jpg",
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
    "Grafos",
    "Estructuras de Datos",
    "Redes",
    "Árboles",
    "TIC"
  ],
  competenciaTemaCentral: "Matemáticas Discretas / Grafos G=(V,E), grados de vértices y árboles conexos",
  objetivoAprendizaje: "Identificar los elementos formales de un grafo, aplicar el Teorema del Apretón de Manos y determinar las propiedades estructurales de los árboles en redes de datos en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/teoria-grafos-arboles.jpg"
        alt="Ilustración de diseño y construcción de un grafo con vértices y aristas"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      Un <strong class="text-fuchsia-800">grafo G = (V, E)</strong> es una estructura matemática formada por un conjunto de <strong class="text-violet-800">vértices (V)</strong> y un conjunto de <strong class="text-cyan-800">aristas (E)</strong> que modelan redes de comunicación, rutas GPS, sistemas de archivos y dependencias de software.
    </p>
    <p>
      Su análisis se apoya en el <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">Teorema del Apretón de Manos</span> y en las propiedades de los árboles conexos acíclicos. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "uzCpIrKfvNY",
  videoTitulo: "Ejercicio con grafos (árbol) — Relación entre vértices y aristas",
  urlVideo: "https://www.youtube.com/embed/uzCpIrKfvNY",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · G = (V, E) · Σ deg(v) = 2|E| · |E| = |V| - 1</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Teoría de Grafos: Representación, Caminos y Árboles
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Calcula grados de nodos, representa redes en código y resuelve problemas de árboles conexos acíclicos.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Elementos del Grafo y Teorema del Apretón de Manos
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>En todo grafo no dirigido <strong>G = (V, E)</strong>, la suma de los grados de los vértices equivale al doble de aristas:</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          Σ deg(v) = 2 · |E|
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-cyan-800">Grado deg(v):</strong> Número de aristas incidentes en el vértice (un lazo suma <code>2</code>).</li>
          <li><strong class="text-fuchsia-800">Suma par:</strong> La suma total de grados en cualquier grafo no dirigido siempre es par.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Árboles Conexos: Relación Vértices vs. Aristas
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>Un <strong class="text-fuchsia-800">árbol</strong> es un grafo no dirigido <strong class="text-violet-800">conexo</strong> y <strong class="text-cyan-800">acíclico</strong>:</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-amber-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          |E| = |V| - 1 &nbsp;&nbsp;⟺&nbsp;&nbsp; |V| = |E| + 1
        </div>
        <p>Entre cualquier par de nodos de un árbol existe un único camino simple.</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Representación en Estructuras de Datos
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-violet-800">Lista de adyacencia O(|V| + |E|):</strong> Eficiente en memoria para grafos dispersos.</li>
          <li><strong class="text-cyan-800">Matriz de adyacencia O(|V|²):</strong> Consulta directa <code>O(1)</code> de existencia de arista.</li>
        </ul>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="teoria-grafos">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>¿Cuántas aristas posee un árbol conexo no dirigido que tiene exactamente <code>8</code> vértices?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="false" data-feedback="Incorrecto. Un árbol de |V| vértices tiene |E| = |V| - 1 aristas." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">8 aristas</button>
        <button type="button" data-opcion="1" data-correcta="true" data-feedback="¡Correcto! En un árbol con |V| = 8 vértices, |E| = 8 - 1 = 7 aristas." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">7 aristas</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. 16 es 2 · |V|, no el número de aristas de un árbol." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">16 aristas</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. Calcula 8 - 1." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">6 aristas</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para calcular <code>|V₁|</code>, <code>|V₂|</code> y <code>|E₂|</code> a partir de un árbol con <code>|E₁| = 17</code> aristas y un segundo árbol con el doble de vértices:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="t3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Calcular las aristas del segundo árbol: <code>|E₂| = |V₂| - 1 = 36 - 1 = 35</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="t1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Hallar los vértices del primer árbol: <code>|V₁| = |E₁| + 1 = 17 + 1 = 18</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="t2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Duplicar los vértices para el segundo árbol: <code>|V₂| = 2 · 18 = 36</code>.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>Un árbol es un grafo no dirigido conexo y acíclico (sin ciclos).</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! Por definición, un árbol es conexo y acíclico." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. Un árbol no contiene ciclos." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la fórmula o propiedad correspondiente a cada concepto:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Apretón de manos:</span>
          <select data-concepto="Apretón de manos" data-ans="a" aria-label="Relacionar Teorema del Apretón de Manos" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Σ deg(v) = 2 · |E|</option>
            <option value="b">|E| = |V| - 1</option>
            <option value="c">O(|V| + |E|) para grafos dispersos</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Árbol conexo:</span>
          <select data-concepto="Árbol conexo" data-ans="b" aria-label="Relacionar aristas de un árbol" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Σ deg(v) = 2 · |E|</option>
            <option value="b">|E| = |V| - 1</option>
            <option value="c">O(|V| + |E|) para grafos dispersos</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Lista de adyacencia:</span>
          <select data-concepto="Lista de adyacencia" data-ans="c" aria-label="Relacionar lista de adyacencia" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Σ deg(v) = 2 · |E|</option>
            <option value="b">|E| = |V| - 1</option>
            <option value="c">O(|V| + |E|) para grafos dispersos</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>Si un grafo no dirigido tiene <code>5</code> aristas, ¿cuál es la suma de los grados de todos sus vértices (<code>2 · |E|</code>)?</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="10" placeholder="Escribe el número..." aria-label="Suma de grados para 5 aristas" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! Σ deg(v) = 2 × 5 = 10." data-err="Inténtalo de nuevo (multiplica 2 por 5)." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "¿Cuántas aristas posee un árbol conexo no dirigido que tiene exactamente 8 vértices?",
  opciones: [
    "8 aristas",
    "7 aristas",
    "16 aristas",
    "6 aristas"
  ],
  respuestaCorrecta: 1,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] ¿Cuántas aristas posee un árbol conexo no dirigido que tiene exactamente 8 vértices?",
      "opciones": [
        "8 aristas",
        "7 aristas",
        "16 aristas",
        "6 aristas"
      ],
      "respuestaCorrecta": 1
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos del problema de árboles del video",
      "instrucciones": "Ordena la secuencia lógica para determinar |V₁|, |V₂| y |E₂| a partir de |E₁| = 17.",
      "items": [
        { "id": "t3", "texto": "Calcular las aristas del segundo árbol: |E₂| = |V₂| - 1 = 36 - 1 = 35." },
        { "id": "t1", "texto": "Hallar los vértices del primer árbol: |V₁| = |E₁| + 1 = 17 + 1 = 18." },
        { "id": "t2", "texto": "Duplicar los vértices para el segundo árbol: |V₂| = 2 · 18 = 36." }
      ],
      "respuestaCorrecta": ["t1", "t2", "t3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] Un árbol es un grafo no dirigido conexo y acíclico.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada concepto con su fórmula o característica:",
      "pares": [
        { "concepto": "Apretón de manos", "definicion": "Σ deg(v) = 2 · |E|" },
        { "concepto": "Árbol conexo", "definicion": "|E| = |V| - 1" },
        { "concepto": "Lista de adyacencia", "definicion": "O(|V| + |E|) para grafos dispersos" }
      ],
      "respuestaCorrecta": {
        "Apretón de manos": "Σ deg(v) = 2 · |E|",
        "Árbol conexo": "|E| = |V| - 1",
        "Lista de adyacencia": "O(|V| + |E|) para grafos dispersos"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] Si un grafo no dirigido tiene 5 aristas, ¿cuál es la suma de los grados de sus vértices?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "10"
    }
  ],
  quiz: [
    {
      "pregunta": "¿Cuántas aristas posee un árbol conexo no dirigido que tiene exactamente 8 vértices?",
      "opciones": [
        "8 aristas",
        "7 aristas",
        "16 aristas",
        "6 aristas"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "Si un grafo no dirigido tiene 5 aristas, ¿cuál es la suma de los grados de todos sus vértices según el Teorema del Apretón de Manos?",
      "opciones": [
        "5",
        "10",
        "25",
        "4"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "Siguiendo el procedimiento del video, si un árbol T₁ tiene 17 aristas, ¿cuántos vértices posee?",
      "opciones": [
        "16 vértices",
        "18 vértices",
        "17 vértices",
        "34 vértices"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Qué dos condiciones estructurales definen formalmente a un árbol en teoría de grafos?",
      "opciones": [
        "Ser un grafo conexo y no contener ciclos (acíclico)",
        "Tener todos sus vértices con grado par",
        "Ser un grafo dirigido y completo",
        "Tener el mismo número de vértices que de aristas"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "En programación y estructuras de datos, ¿cuál es la ventaja principal de representar un grafo disperso mediante una Lista de Adyacencia frente a una Matriz de Adyacencia?",
      "opciones": [
        "Consume mucha menos memoria O(|V| + |E|) al almacenar únicamente las conexiones existentes",
        "Garantiza que el grafo nunca tenga ciclos",
        "Permite que los vértices tengan grados negativos",
        "Elimina la necesidad de recorrer los vecinos"
      ],
      "respuestaCorrecta": 0
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "¿Cuántas aristas posee un árbol conexo no dirigido con 8 vértices?",
      "opciones": [
        "A) 8 aristas",
        "B) 7 aristas (n - 1)",
        "C) 16 aristas"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿A qué es igual la suma de los grados de todos los vértices según el Teorema del Apretón de Manos?",
      "opciones": [
        "A) Al número de vértices |V|",
        "B) Al doble del número de aristas 2|E|",
        "C) A |V| - 1"
      ],
      "respuestaCorrecta": 1
    }
  ]
};
