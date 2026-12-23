export default {
  vista: "redisenada",
  titulo: "Teoría de Conjuntos, Operaciones y Leyes de De Morgan",
  area: "Matemáticas y ciencias básicas",
  subarea: "Matemáticas Discretas",
  duracion: "9 min",
  nivel: "Básico",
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
    "Matemáticas Discretas",
    "Conjuntos",
    "Unión e Intersección",
    "De Morgan",
    "Diagramas de Venn"
  ],
  competenciaTemaCentral: "Matemáticas Discretas / Álgebra de conjuntos, operaciones fundamentales y leyes de De Morgan",
  objetivoAprendizaje: "Aplicar unión, intersección, diferencia, complemento y leyes de De Morgan sobre conjuntos finitos y diagramas de Venn en un lapso de 9 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-4 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2 shadow-sm">
    <p>
      La <strong class="text-fuchsia-800">teoría de conjuntos</strong> formaliza agrupaciones de elementos discretos y sustenta bases de datos relacionales, consultas lógicas y estructuras de control en programación.
    </p>
    <p>
      Dominar <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">unión, intersección, diferencia y complemento</span> facilita simplificar expresiones mediante las <strong class="text-cyan-800">Leyes de De Morgan</strong>.
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "0a0HFmATqAs",
  videoTitulo: "OPERACIONES CON CONJUNTOS - REUNIÓN, INTERSECCIÓN, DIFERENCIA Y COMPLEMENTO - APRENDO EN CASA",
  urlVideo: "https://www.youtube.com/embed/0a0HFmATqAs",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-4 shadow-sm">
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

  <div class="mt-2 max-w-2xl mx-auto">
    <div class="relative w-full overflow-hidden rounded-xl border-2 border-violet-300 shadow-sm" style="padding-top: 56.25%;">
      <iframe
        src="https://www.youtube.com/embed/0a0HFmATqAs"
        title="OPERACIONES CON CONJUNTOS - REUNIÓN, INTERSECCIÓN, DIFERENCIA Y COMPLEMENTO - APRENDO EN CASA"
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
          Operaciones Básicas entre Conjuntos
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Unión (A ∪ B):</strong> Elementos que están en A, en B o en ambos.</li>
          <li><strong class="text-violet-800">Intersección (A ∩ B):</strong> Elementos comunes que pertenecen simultáneamente a A y a B.</li>
          <li><strong class="text-cyan-800">Diferencia (A - B):</strong> Elementos que pertenecen a A pero NO están en B.</li>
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
        <p><code>(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ</code> y <code>(A ∩ B)ᶜ = Aᶜ ∪ Bᶜ</code> respecto al conjunto universo U.</p>
      </div>
    </details>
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
  ],
  retoPractico: {
    "tipo": "ordenar",
    "titulo": "Ordena los pasos para evaluar (A - B) ∪ C",
    "instrucciones": "Ordena la secuencia correcta de operaciones entre conjuntos.",
    "items": [
      {
        "id": "c3",
        "texto": "Unir el resultado anterior con los elementos del conjunto C."
      },
      {
        "id": "c1",
        "texto": "Identificar los elementos que pertenecen a A y no pertenecen a B."
      },
      {
        "id": "c2",
        "texto": "Formar el conjunto diferencia A - B."
      }
    ],
    "respuestaCorrecta": [
      "c1",
      "c2",
      "c3"
    ]
  }
};
