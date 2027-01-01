export default {
  vista: "redisenada",
  titulo: "Relaciones Binarias, Equivalencia y Orden en Conjuntos",
  area: "Matemáticas y ciencias básicas",
  subarea: "Matemáticas Discretas",
  duracion: "10 min",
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
    "Matemáticas Discretas",
    "Relaciones",
    "Equivalencia",
    "Orden Parcial",
    "Particiones"
  ],
  competenciaTemaCentral: "Matemáticas Discretas / Propiedades de relaciones binarias, equivalencia y orden",
  objetivoAprendizaje: "Evaluar propiedades reflexiva, simétrica, antisimétrica y transitiva para distinguir relaciones de equivalencia y de orden en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-4 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2 shadow-sm">
    <p>
      Una <strong class="text-fuchsia-800">relación binaria</strong> sobre un conjunto vincula pares ordenados y permite clasificar o jerarquizar datos en estructuras discretas.
    </p>
    <p>
      Las <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">relaciones de equivalencia</span> particionan el conjunto en clases disjuntas, mientras que las de <strong class="text-cyan-800">orden</strong> organizan precedencias y dependencias.
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "0X0SThhVYRc",
  videoTitulo: "Relaciones de equivalencia",
  urlVideo: "https://www.youtube.com/embed/0X0SThhVYRc",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-4 shadow-sm">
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

  <div class="mt-2 max-w-2xl mx-auto">
    <div class="relative w-full overflow-hidden rounded-xl border-2 border-violet-300 shadow-sm" style="padding-top: 56.25%;">
      <iframe
        src="https://www.youtube.com/embed/0X0SThhVYRc"
        title="Relaciones de equivalencia"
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
          Relación de Equivalencia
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
          Relación de Orden
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <p>Un orden parcial es <strong>reflexivo</strong>, <strong>antisimétrico</strong> y <strong>transitivo</strong> (por ejemplo, "divide a" en enteros positivos o "es subconjunto de").</p>
      </div>
    </details>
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
  ],
  retoPractico: {
    "tipo": "ordenar",
    "titulo": "Ordena los pasos para validar una relación de equivalencia",
    "instrucciones": "Ordena las comprobaciones formales sobre una relación R en un conjunto A.",
    "items": [
      {
        "id": "r3",
        "texto": "Verificar transitividad: si (a,b) ∈ R y (b,c) ∈ R, entonces (a,c) ∈ R."
      },
      {
        "id": "r1",
        "texto": "Verificar reflexividad: comprobar que (a,a) ∈ R para todo a ∈ A."
      },
      {
        "id": "r2",
        "texto": "Verificar simetría: comprobar que si (a,b) ∈ R, entonces (b,a) ∈ R."
      }
    ],
    "respuestaCorrecta": [
      "r1",
      "r2",
      "r3"
    ]
  }
};
