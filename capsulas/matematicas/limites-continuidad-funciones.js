export default {
  vista: "redisenada",
  titulo: "Límites, Límites Laterales y Continuidad de Funciones",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Diferencial",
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
    "Cálculo Diferencial",
    "Límites",
    "Continuidad",
    "Límites Laterales",
    "Funciones"
  ],
  competenciaTemaCentral: "Cálculo Diferencial / Existencia de límites y condiciones de continuidad en un punto",
  objetivoAprendizaje: "Evaluar límites laterales y verificar las tres condiciones de continuidad de una función en un punto en un lapso de 9 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-4 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2 shadow-sm">
    <p>
      El <strong class="text-fuchsia-800">límite</strong> describe el comportamiento de una función cerca de un punto sin requerir que esté definida exactamente ahí, mientras que la <strong class="text-violet-800">continuidad</strong> exige coincidencia entre el valor de la función y el límite.
    </p>
    <p>
      Verificar <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">límites laterales iguales</span> es el primer paso para detectar discontinuidades evitables o de salto.
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "o2UTk8bsLS0",
  videoTitulo: "Limites | Introducción y conceptos básicos",
  urlVideo: "https://www.youtube.com/embed/o2UTk8bsLS0",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-4 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · lim x→a · Límites Laterales · Continuidad</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Límites, Límites Laterales y Continuidad de Funciones
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Interpreta el límite desde la izquierda y la derecha y comprueba cuándo una función es continua en x = a.
    </p>
  </div>

  <div class="mt-2 max-w-2xl mx-auto">
    <div class="relative w-full overflow-hidden rounded-xl border-2 border-violet-300 shadow-sm" style="padding-top: 56.25%;">
      <iframe
        src="https://www.youtube.com/embed/o2UTk8bsLS0"
        title="Limites | Introducción y conceptos básicos"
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
          Existencia del Límite por Límites Laterales
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <p>El límite <code>lim(x→a) f(x) = L</code> existe si y solo si el límite por la izquierda y el límite por la derecha existen y son iguales a <code>L</code>.</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Tres Condiciones de Continuidad en x = a
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <p><code>f(a)</code> está definida, <code>lim(x→a) f(x)</code> existe y ambos valores coinciden: <code>lim(x→a) f(x) = f(a)</code>.</p>
      </div>
    </details>
  </div>
</div>`,
  ejercicioPregunta: "¿Qué condición es necesaria para que exista el límite bilateral lim(x→a) f(x)?",
  opciones: [
    "Que los límites laterales existan y sean iguales",
    "Que f(a) valga cero",
    "Que la función sea lineal",
    "Que no existan asíntotas en todo ℝ"
  ],
  respuestaCorrecta: 0,
  ejercicios: [
    {
      "pregunta": "¿Qué condición es necesaria para que exista el límite bilateral lim(x→a) f(x)?",
      "opciones": [
        "Que los límites laterales existan y sean iguales",
        "Que f(a) valga cero",
        "Que la función sea lineal",
        "Que no existan asíntotas en todo ℝ"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Cuál de las siguientes igualdades resume la continuidad de f en x = a?",
      "opciones": [
        "lim(x→a) f(x) = f(a)",
        "f'(a) = 0",
        "f(a + h) = f(a)",
        "lim(x→∞) f(x) = a"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si el límite por la izquierda es 3 y el límite por la derecha es 7 en x = 2, ¿existe el límite en x = 2?",
      "opciones": [
        "No, porque los límites laterales difieren",
        "Sí, y vale 5",
        "Sí, y vale 10",
        "Depende de f(2)"
      ],
      "respuestaCorrecta": 0
    }
  ],
  quiz: [
    {
      "pregunta": "¿Qué condición es necesaria para que exista el límite bilateral lim(x→a) f(x)?",
      "opciones": [
        "Que los límites laterales existan y sean iguales",
        "Que f(a) valga cero",
        "Que la función sea lineal",
        "Que no existan asíntotas en todo ℝ"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Cuál de las siguientes igualdades resume la continuidad de f en x = a?",
      "opciones": [
        "lim(x→a) f(x) = f(a)",
        "f'(a) = 0",
        "f(a + h) = f(a)",
        "lim(x→∞) f(x) = a"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si el límite por la izquierda es 3 y el límite por la derecha es 7 en x = 2, ¿existe el límite en x = 2?",
      "opciones": [
        "No, porque los límites laterales difieren",
        "Sí, y vale 5",
        "Sí, y vale 10",
        "Depende de f(2)"
      ],
      "respuestaCorrecta": 0
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "Una función polinomial es continua:",
      "opciones": [
        "A) En todos los números reales",
        "B) Solo en x > 0",
        "C) Únicamente en enteros"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si existe el límite en x = a pero f(a) no está definida, la discontinuidad es:",
      "opciones": [
        "A) Evitable (removible)",
        "B) Infinita",
        "C) Periódica"
      ],
      "respuestaCorrecta": 0
    }
  ],
  retoPractico: {
    "tipo": "ordenar",
    "titulo": "Ordena los pasos para evaluar continuidad en x = a",
    "instrucciones": "Ordena el análisis de continuidad de una función en un punto dado.",
    "items": [
      {
        "id": "l3",
        "texto": "Comparar si el límite en x = a es igual a f(a)."
      },
      {
        "id": "l1",
        "texto": "Verificar si f(a) está definida."
      },
      {
        "id": "l2",
        "texto": "Calcular los límites laterales por izquierda y derecha cuando x tiende a a."
      }
    ],
    "respuestaCorrecta": [
      "l1",
      "l2",
      "l3"
    ]
  }
};
