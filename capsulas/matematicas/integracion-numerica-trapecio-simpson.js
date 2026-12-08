export default {
  id: 46,
  idOriginalReferencia: 22,
  vista: "redisenada",
  titulo: "Integración Numérica: Regla del Trapecio y Simpson 1/3",
  area: "Matemáticas y ciencias básicas",
  subarea: "Métodos Numéricos",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  tags: [
    "Métodos Numéricos",
    "Regla de Simpson",
    "Trapecio",
    "Aproximación"
  ],
  competenciaTemaCentral: "Métodos Numéricos / Cuadratura numérica mediante fórmulas de Newton-Cotes",
  objetivoAprendizaje: "Aproximar integrales definidas de funciones complejas o datos discretos aplicando las reglas compuestas del Trapecio y Simpson 1/3 en un lapso de 10 minutos.",
  explicacion: "Cuando una integral definida carece de antiderivada elemental o proviene de mediciones discretas de sensores, la cuadratura numérica divide [a, b] en n subintervalos de ancho h = (b - a)/n: 1. Regla del Trapecio: Interpola segmentos lineales entre puntos consecutivos. 2. Regla de Simpson 1/3: Ajusta arcos parabólicos de segundo grado cada dos subintervalos, exigiendo que n sea un número par y reduciendo notablemente el error.",
  tipoRecursoVisual: "Video Breve YouTube",
  urlVideo: "https://youtu.be/hITvDl921Q4?si=F8Kd9yLFG4c73Syl",
  recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 text-center space-y-3">
  <i class="fas fa-wave-square text-5xl text-vino-800 mb-2"></i>
  <h4 class="font-bold text-slate-800 text-base">Regla del Trapecio Compuesta</h4>
  <p class="font-serif text-base font-bold text-vino-900">∫<sub>a</sub><sup>b</sup> f(x)dx ≈ (h / 2) · [ f(x<sub>0</sub>) + 2·Σf(x<sub>i</sub>) + f(x<sub>n</sub>) ]</p>
  <p class="text-xs text-slate-700 max-w-xl mx-auto">
    Mientras la regla del trapecio usa segmentos rectos, <strong>Simpson 1/3</strong> ajusta parábolas en subintervalos pares (n par), reduciendo drásticamente el error de truncamiento.
  </p>
</div>`,
  ejercicioPregunta: "¿Qué requisito debe cumplir el número de subintervalos (n) para poder aplicar la regla compuesta de Simpson 1/3?",
  opciones: [
    "n debe ser un número primo",
    "n debe ser un número par",
    "n debe ser múltiplo de 3",
    "n puede ser cualquier entero impar"
  ],
  respuestaCorrecta: 1,
  quiz: [
    {
      pregunta: "¿Qué requisito debe cumplir el número de subintervalos (n) para poder aplicar la regla compuesta de Simpson 1/3?",
      opciones: [
        "n debe ser un número primo",
        "n debe ser un número par",
        "n debe ser múltiplo de 3",
        "n puede ser cualquier entero impar"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué tipo de polinomio interpolador utiliza la regla de Simpson 1/3 para aproximar la curva en cada par de subintervalos?",
      opciones: [
        "Polinomio lineal (grado 1)",
        "Polinomio cuadrático o parábola (grado 2)",
        "Polinomio cúbico (grado 3)",
        "Polinomio constante (grado 0)"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cómo se calcula el tamaño de paso h al dividir el intervalo [a, b] en n subintervalos iguales?",
      opciones: [
        "h = (b - a) / n",
        "h = (a + b) / n",
        "h = n / (b - a)",
        "h = (b - a) · n"
      ],
      respuestaCorrecta: 0
    },
    {
      pregunta: "¿Qué figura geométrica utiliza la Regla del Trapecio para aproximar el área en cada subintervalo?",
      opciones: [
        "Rectángulos de altura fija",
        "Trapecios unidos por segmentos rectos entre puntos consecutivos",
        "Arcos circulares",
        "Polinomios cúbicos"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Por qué la regla de Simpson 1/3 suele ser más precisa que la regla del Trapecio para funciones suaves?",
      opciones: [
        "Porque ignora los extremos del intervalo",
        "Porque ajusta parábolas (polinomios de grado 2) que siguen mejor la curvatura",
        "Porque usa menos evaluaciones de la función",
        "Porque solo funciona con funciones lineales"
      ],
      respuestaCorrecta: 1
    }
  ]
};
