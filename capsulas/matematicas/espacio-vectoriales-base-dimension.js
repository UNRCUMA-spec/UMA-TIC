export default {
  vista: "redisenada",
  titulo: "Espacios Vectoriales, Independencia Lineal, Base y Dimensión",
  area: "Matemáticas y ciencias básicas",
  subarea: "Álgebra",
  duracion: "12 min",
  nivel: "Intermedio",
  formato: "Video",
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
    "Espacios Vectoriales",
    "Base y Dimensión",
    "Independencia Lineal",
    "Subespacios"
  ],
  competenciaTemaCentral: "Álgebra / Estructura de espacio vectorial, combinación lineal, base y dimensión",
  objetivoAprendizaje: "Identificar cuándo un conjunto de vectores forma una base de un espacio vectorial y determinar su dimensión en un lapso de 12 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-4 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2 shadow-sm">
    <p>
      Un <strong class="text-fuchsia-800">espacio vectorial</strong> es un conjunto cerrado bajo suma de vectores y multiplicación por escalares que cumple axiomas de estructura algebraica.
    </p>
    <p>
      Una <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">base</span> combina independencia lineal con generación del espacio, y el número de vectores de esa base define la <strong class="text-cyan-800">dimensión</strong>.
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "8W5k6auEQAA",
  videoTitulo: "BASE DE UN ESPACIO VECTORIAL - MÉTODO PARA OBTENER BASES - ÁLGEBRA LINEAL",
  urlVideo: "https://www.youtube.com/embed/8W5k6auEQAA",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-4 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · V · Combinación Lineal · Base y Dimensión</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Espacios Vectoriales, Independencia Lineal, Base y Dimensión
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Comprende cómo se construye una base a partir de vectores generadores o independientes y cómo hallar la dimensión.
    </p>
  </div>

  <div class="mt-2 max-w-2xl mx-auto">
    <div class="relative w-full overflow-hidden rounded-xl border-2 border-violet-300 shadow-sm" style="padding-top: 56.25%;">
      <iframe
        src="https://www.youtube.com/embed/8W5k6auEQAA"
        title="BASE DE UN ESPACIO VECTORIAL - MÉTODO PARA OBTENER BASES - ÁLGEBRA LINEAL"
        class="absolute top-0 left-0 w-full h-full border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
      ></iframe>
    </div>
  </div>

  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Independencia Lineal y Generación
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Linealmente independientes (L.I.):</strong> Ningún vector del conjunto puede escribirse como combinación lineal de los demás; la única solución trivial de <code>c₁v₁ + ... + cₖvₖ = 0</code> es <code>c₁ = ... = cₖ = 0</code>.</li>
          <li><strong class="text-violet-800">Conjunto generador:</strong> Todo vector del espacio puede expresarse como combinación lineal de los vectores del conjunto.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Base Canónica y Dimensión
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Dimensión de un espacio:</strong> Es la cantidad de vectores que tiene cualquier base de ese espacio; por ejemplo, <code>ℝ³</code> tiene dimensión 3 y su base canónica tiene 3 vectores.</li>
          <li><strong class="text-violet-800">Polinomios de grado ≤ 2 (P₂):</strong> Su base canónica es <code>{1, x, x²}</code>, por lo que <code>dim(P₂) = 3</code>.</li>
        </ul>
      </div>
    </details>
  </div>
</div>`,
  ejercicioPregunta: "¿Qué dos condiciones debe cumplir un conjunto de vectores para ser una base de un espacio vectorial?",
  opciones: [
    "Ser linealmente independientes y generar el espacio",
    "Ser ortogonales y tener norma 1",
    "Contener al vector cero y ser infinitos",
    "Tener la misma cantidad de ceros"
  ],
  respuestaCorrecta: 0,
  ejercicios: [
    {
      "pregunta": "¿Qué dos condiciones debe cumplir un conjunto de vectores para ser una base de un espacio vectorial?",
      "opciones": [
        "Ser linealmente independientes y generar el espacio",
        "Ser ortogonales y tener norma 1",
        "Contener al vector cero y ser infinitos",
        "Tener la misma cantidad de ceros"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Cuál es la dimensión del espacio vectorial ℝ³?",
      "opciones": [
        "3",
        "2",
        "1",
        "6"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué sucede si un conjunto de vectores incluye el vector cero?",
      "opciones": [
        "Es linealmente dependiente",
        "Forma una base canónica",
        "Aumenta la dimensión en 1",
        "Genera solo el origen"
      ],
      "respuestaCorrecta": 0
    }
  ],
  quiz: [
    {
      "pregunta": "¿Qué dos condiciones debe cumplir un conjunto de vectores para ser una base de un espacio vectorial?",
      "opciones": [
        "Ser linealmente independientes y generar el espacio",
        "Ser ortogonales y tener norma 1",
        "Contener al vector cero y ser infinitos",
        "Tener la misma cantidad de ceros"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Cuál es la dimensión del espacio vectorial ℝ³?",
      "opciones": [
        "3",
        "2",
        "1",
        "6"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué sucede si un conjunto de vectores incluye el vector cero?",
      "opciones": [
        "Es linealmente dependiente",
        "Forma una base canónica",
        "Aumenta la dimensión en 1",
        "Genera solo el origen"
      ],
      "respuestaCorrecta": 0
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "¿Cuál es la dimensión del espacio de polinomios de grado menor o igual a 2?",
      "opciones": [
        "A) 3",
        "B) 2",
        "C) 4"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si una base de un subespacio tiene 2 vectores, su dimensión es:",
      "opciones": [
        "A) 2",
        "B) 0",
        "C) Indefinida"
      ],
      "respuestaCorrecta": 0
    }
  ],
  retoPractico: {
    "tipo": "ordenar",
    "titulo": "Ordena los pasos para verificar si un conjunto forma una base",
    "instrucciones": "Ordena el procedimiento lógico para comprobar si un conjunto de vectores es base.",
    "items": [
      {
        "id": "b3",
        "texto": "Contar el número de vectores independientes para obtener la dimensión."
      },
      {
        "id": "b1",
        "texto": "Plantear la combinación lineal igualada al vector cero para probar independencia lineal."
      },
      {
        "id": "b2",
        "texto": "Comprobar que cualquier vector del espacio pueda expresarse como combinación lineal del conjunto."
      }
    ],
    "respuestaCorrecta": [
      "b1",
      "b2",
      "b3"
    ]
  }
};
