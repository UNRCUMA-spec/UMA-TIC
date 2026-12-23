export default {
  vista: "redisenada",
  titulo: "Determinantes, Regla de Sarrus y Propiedades Matriciales",
  area: "Matemáticas y ciencias básicas",
  subarea: "Álgebra",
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
    "Álgebra",
    "Determinantes",
    "Regla de Sarrus",
    "Matrices Cuadradas",
    "Sistemas Lineales"
  ],
  competenciaTemaCentral: "Álgebra / Cálculo e interpretación del determinante en matrices cuadradas",
  objetivoAprendizaje: "Calcular determinantes de matrices cuadradas mediante cofactores y la regla de Sarrus e interpretar cuándo una matriz es invertible en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-4 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2 shadow-sm">
    <p>
      El <strong class="text-fuchsia-800">determinante</strong> asocia un valor escalar a cada <strong class="text-violet-800">matriz cuadrada</strong>, indicando si el sistema lineal o transformación asociada conserva volumen o colapsa dimensiones.
    </p>
    <p>
      Cuando <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">det(A) ≠ 0</span>, la matriz es invertible y posee solución única; si es cero, es singular. Revisa los acordeones:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "8OnOZvc5rFQ",
  videoTitulo: "Determinante de una matriz de 3x3 Regla de Sarrus",
  urlVideo: "https://www.youtube.com/embed/8OnOZvc5rFQ",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-4 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · det(A) · Sarrus 3×3 · Invertibilidad</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Determinantes, Regla de Sarrus y Propiedades Matriciales
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Aprende a calcular determinantes de 2×2 y 3×3 sin errores de signo y a usar sus propiedades clave en álgebra lineal.
    </p>
  </div>

  <div class="mt-2 max-w-2xl mx-auto">
    <div class="relative w-full overflow-hidden rounded-xl border-2 border-violet-300 shadow-sm" style="padding-top: 56.25%;">
      <iframe
        src="https://www.youtube.com/embed/8OnOZvc5rFQ"
        title="Determinante de una matriz de 3x3 Regla de Sarrus"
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
          Determinante 2×2 y Regla de Sarrus en 3×3
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          det([[a, b], [c, d]]) = a·d - b·c
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Diagonal principal menos secundaria:</strong> En 2×2 restas el producto de la diagonal descendente menos la ascendente.</li>
          <li><strong class="text-violet-800">Regla de Sarrus (3×3):</strong> Repites las dos primeras filas abajo (o columnas a la derecha), sumas los productos de las 3 diagonales descendentes y restas los de las 3 ascendentes.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Propiedades Clave de los Determinantes
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Intercambio de filas:</strong> Al intercambiar dos filas o columnas, el determinante cambia de signo.</li>
          <li><strong class="text-violet-800">Fila o columna nula:</strong> Si una fila o columna es toda de ceros, el determinante vale 0.</li>
          <li><strong class="text-cyan-800">Producto y transpuesta:</strong> <code>det(Aᵀ) = det(A)</code> y <code>det(A·B) = det(A)·det(B)</code>.</li>
        </ul>
      </div>
    </details>
  </div>
</div>`,
  ejercicioPregunta: "¿Cuál es el determinante de la matriz [[4, 2], [1, 3]]?",
  opciones: [
    "10",
    "14",
    "2",
    "6"
  ],
  respuestaCorrecta: 0,
  ejercicios: [
    {
      "pregunta": "¿Cuál es el determinante de la matriz [[4, 2], [1, 3]]?",
      "opciones": [
        "10",
        "14",
        "2",
        "6"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué ocurre con el determinante de una matriz cuadrada si se intercambian dos de sus filas?",
      "opciones": [
        "Cambia de signo",
        "Se duplica",
        "Se vuelve cero",
        "No cambia"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué indica que det(A) = 0 para una matriz cuadrada A?",
      "opciones": [
        "La matriz es singular (no invertible)",
        "La matriz es ortogonal",
        "La matriz es identidad",
        "Tiene inversa única"
      ],
      "respuestaCorrecta": 0
    }
  ],
  quiz: [
    {
      "pregunta": "¿Cuál es el determinante de la matriz [[4, 2], [1, 3]]?",
      "opciones": [
        "10",
        "14",
        "2",
        "6"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué ocurre con el determinante de una matriz cuadrada si se intercambian dos de sus filas?",
      "opciones": [
        "Cambia de signo",
        "Se duplica",
        "Se vuelve cero",
        "No cambia"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué indica que det(A) = 0 para una matriz cuadrada A?",
      "opciones": [
        "La matriz es singular (no invertible)",
        "La matriz es ortogonal",
        "La matriz es identidad",
        "Tiene inversa única"
      ],
      "respuestaCorrecta": 0
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "Si det(A) = 5, ¿cuánto vale det(Aᵀ)?",
      "opciones": [
        "A) 5",
        "B) -5",
        "C) 1/5"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si una matriz tiene una columna completa de ceros, su determinante es:",
      "opciones": [
        "A) 0",
        "B) 1",
        "C) Igual a la traza"
      ],
      "respuestaCorrecta": 0
    }
  ],
  retoPractico: {
    "tipo": "ordenar",
    "titulo": "Ordena los pasos para aplicar la Regla de Sarrus en una matriz 3×3",
    "instrucciones": "Coloca en orden la secuencia para calcular el determinante de una matriz de 3×3.",
    "items": [
      {
        "id": "s4",
        "texto": "Restar la suma de las diagonales secundarias a la suma de las principales."
      },
      {
        "id": "s1",
        "texto": "Verificar que la matriz sea cuadrada de orden 3×3."
      },
      {
        "id": "s2",
        "texto": "Repetir las dos primeras filas debajo de la tercera fila."
      },
      {
        "id": "s3",
        "texto": "Multiplicar los elementos de cada diagonal principal y secundaria."
      }
    ],
    "respuestaCorrecta": [
      "s1",
      "s2",
      "s3",
      "s4"
    ]
  }
};
