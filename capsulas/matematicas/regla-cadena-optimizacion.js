export default {
  id: 38,
  idOriginalReferencia: 14,
  vista: "redisenada",
  titulo: "Regla de la Cadena y Optimización de Funciones",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Diferencial",
  duracion: "9 min",
  nivel: "Intermedio",
  formato: "Video",
  tags: [
    "Cálculo Diferencial",
    "Regla de la Cadena",
    "Máximos y Mínimos",
    "Derivadas"
  ],
  competenciaTemaCentral: "Cálculo Diferencial / Derivación de funciones compuestas y criterios de extremos locales",
  objetivoAprendizaje: "Aplicar la regla de la cadena para derivar funciones compuestas y utilizar los criterios de la primera y segunda derivada para hallar máximos y mínimos locales en un lapso de 9 minutos.",
  explicacion: "Cuando una variable depende de una función intermedia, la Regla de la Cadena permite calcular su tasa de cambio total multiplicando las derivadas sucesivas: d/dx[f(g(x))] = f'(g(x))·g'(x). Para optimizar procesos en ingeniería: 1. Puntos Críticos: Se obtienen igualando la primera derivada a cero (f'(c) = 0). 2. Criterio de la Segunda Derivada: Si f''(c) > 0 existe un mínimo local (concavidad hacia arriba); si f''(c) < 0 existe un máximo local (concavidad hacia abajo).",
  tipoRecursoVisual: "Video Breve YouTube",
  urlVideo: "https://youtu.be/R5ajzeW0rj0?si=vRQpxGS_7sFUYPXw",
  recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 space-y-3 text-center">
  <i class="fas fa-chart-line text-4xl text-amber-700 mb-2"></i>
  <h4 class="font-bold text-slate-800 text-base">Regla de la Cadena y Puntos Críticos</h4>
  <p class="font-serif text-lg font-bold text-vino-900">d/dx [ f(g(x)) ] = f'(g(x)) · g'(x)</p>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700 text-left">
    <div class="bg-white p-3 rounded-lg border border-amber-200">
      <strong class="text-vino-800 block mb-1">Mínimo Local</strong>
      Si f'(c) = 0 y f''(c) &gt; 0, la curva es cóncava hacia arriba.
    </div>
    <div class="bg-white p-3 rounded-lg border border-amber-200">
      <strong class="text-vino-800 block mb-1">Máximo Local</strong>
      Si f'(c) = 0 y f''(c) &lt; 0, la curva es cóncava hacia abajo.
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
      pregunta: "Si en un punto crítico x = c se cumple que f'(c) = 0 y f''(c) > 0, ¿qué presenta la función en x = c?",
      opciones: [
        "Un máximo local",
        "Un mínimo local",
        "Una asíntota vertical",
        "Una discontinuidad evitable"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuál es la derivada de la función compuesta h(x) = (3x + 1)² aplicando la regla de la cadena?",
      opciones: [
        "2(3x + 1)",
        "6(3x + 1)",
        "3(3x + 1)²",
        "6x + 1"
      ],
      respuestaCorrecta: 1
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      pregunta: "Si f'(c) = 0 y f''(c) > 0, ¿qué presenta la función en x = c?",
      opciones: [
        "A) Un máximo local",
        "B) Un mínimo local",
        "C) Una asíntota vertical"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuál es la derivada de la función compuesta h(x) = (3x + 1)² aplicando la regla de la cadena?",
      opciones: [
        "A) 2(3x + 1)",
        "B) 6(3x + 1)",
        "C) 3(3x + 1)²"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cómo se encuentran los candidatos a extremos locales (puntos críticos) de una función derivable?",
      opciones: [
        "A) Resolviendo f'(x) = 0",
        "B) Evaluando f(0)",
        "C) Calculando f''(x) = 1"
      ],
      respuestaCorrecta: 0
    }
  ]
};
