export default {
  vista: "redisenada",
  titulo: "Valores y Vectores Propios (Eigenvalores y Eigenvectores)",
  area: "Matemáticas y ciencias básicas",
  subarea: "Álgebra",
  duracion: "12 min",
  nivel: "Avanzado",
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
    "Valores Propios",
    "Vectores Propios",
    "Polinomio Característico",
    "PCA"
  ],
  competenciaTemaCentral: "Álgebra / Cálculo de eigenvalores y eigenvectores mediante polinomio característico",
  objetivoAprendizaje: "Obtener valores y vectores propios de una matriz a partir de det(A - λI) = 0 y comprender su aplicación en reducción de dimensionalidad y análisis de sistemas en un lapso de 12 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-4 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2 shadow-sm">
    <p>
      Un <strong class="text-fuchsia-800">vector propio (eigenvector)</strong> no nulo <code>v</code> conserva su dirección al ser transformado por una matriz <code>A</code>, cambiando únicamente por un factor escalar llamado <strong class="text-violet-800">valor propio (eigenvalor) λ</strong>: <code>A·v = λ·v</code>.
    </p>
    <p>
      En ciencia de datos e ingeniería, los valores propios permiten identificar <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">direcciones principales de varianza</span> y estabilidad de sistemas.
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "VQx7QxsahvU",
  videoTitulo: "Calcula valores y vectores propios de una matriz de 2x2 | Eigenvalores y Eigenvectores",
  urlVideo: "https://www.youtube.com/embed/VQx7QxsahvU",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-4 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · A·v = λ·v · det(A - λI) = 0</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Valores y Vectores Propios (Eigenvalores y Eigenvectores)
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Domina la ecuación característica y el cálculo de vectores propios asociados a cada valor propio.
    </p>
  </div>

  <div class="mt-2 max-w-2xl mx-auto">
    <div class="relative w-full overflow-hidden rounded-xl border-2 border-violet-300 shadow-sm" style="padding-top: 56.25%;">
      <iframe
        src="https://www.youtube.com/embed/VQx7QxsahvU"
        title="Calcula valores y vectores propios de una matriz de 2x2 | Eigenvalores y Eigenvectores"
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
          Ecuación Característica y Valores Propios
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          det(A - λI) = 0
        </div>
        <p>Las raíces <code>λ</code> del polinomio característico son los valores propios de la matriz cuadrada <code>A</code>.</p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Cálculo de Vectores Propios
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <p>Para cada valor propio <code>λ</code>, se resuelve el sistema homogéneo <code>(A - λI)v = 0</code>; las soluciones no nulas <code>v</code> son los vectores propios correspondientes.</p>
      </div>
    </details>
  </div>
</div>`,
  ejercicioPregunta: "¿Qué ecuación característica se resuelve para hallar los valores propios λ de una matriz cuadrada A?",
  opciones: [
    "det(A - λI) = 0",
    "A + λI = 0",
    "det(A) + λ = 1",
    "A · v = 0"
  ],
  respuestaCorrecta: 0,
  ejercicios: [
    {
      "pregunta": "¿Qué ecuación característica se resuelve para hallar los valores propios λ de una matriz cuadrada A?",
      "opciones": [
        "det(A - λI) = 0",
        "A + λI = 0",
        "det(A) + λ = 1",
        "A · v = 0"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Cómo actúa una matriz A sobre un vector propio v asociado al valor propio λ?",
      "opciones": [
        "Lo escala por λ manteniendo su dirección o sentido opuesto",
        "Lo gira siempre 90 grados",
        "Lo convierte en vector cero",
        "Cambia su dimensión"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué sistema se resuelve una vez hallado un valor propio λ para encontrar sus vectores propios?",
      "opciones": [
        "(A - λI)v = 0",
        "A·v = I",
        "det(v) = λ",
        "v + λ = A"
      ],
      "respuestaCorrecta": 0
    }
  ],
  quiz: [
    {
      "pregunta": "¿Qué ecuación característica se resuelve para hallar los valores propios λ de una matriz cuadrada A?",
      "opciones": [
        "det(A - λI) = 0",
        "A + λI = 0",
        "det(A) + λ = 1",
        "A · v = 0"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Cómo actúa una matriz A sobre un vector propio v asociado al valor propio λ?",
      "opciones": [
        "Lo escala por λ manteniendo su dirección o sentido opuesto",
        "Lo gira siempre 90 grados",
        "Lo convierte en vector cero",
        "Cambia su dimensión"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué sistema se resuelve una vez hallado un valor propio λ para encontrar sus vectores propios?",
      "opciones": [
        "(A - λI)v = 0",
        "A·v = I",
        "det(v) = λ",
        "v + λ = A"
      ],
      "respuestaCorrecta": 0
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "Un vector propio (eigenvector) por definición:",
      "opciones": [
        "A) No es el vector cero",
        "B) Siempre tiene norma igual a 1",
        "C) Es perpendicular a A"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "En la relación A·v = λ·v, ¿qué representa λ?",
      "opciones": [
        "A) El valor propio",
        "B) La matriz inversa",
        "C) La traza"
      ],
      "respuestaCorrecta": 0
    }
  ],
  retoPractico: {
    "tipo": "ordenar",
    "titulo": "Ordena los pasos para calcular valores y vectores propios",
    "instrucciones": "Ordena la secuencia estándar para obtener eigenvalores y eigenvectores.",
    "items": [
      {
        "id": "e3",
        "texto": "Sustituir cada λ en (A - λI)v = 0 y resolver para obtener los vectores propios."
      },
      {
        "id": "e1",
        "texto": "Plantear la matriz (A - λI) restando λ en la diagonal principal."
      },
      {
        "id": "e2",
        "texto": "Calcular det(A - λI) = 0 y resolver el polinomio característico para hallar λ."
      }
    ],
    "respuestaCorrecta": [
      "e1",
      "e2",
      "e3"
    ]
  }
};
