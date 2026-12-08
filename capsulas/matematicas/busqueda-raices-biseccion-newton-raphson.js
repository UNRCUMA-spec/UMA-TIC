export default {
  id: 45,
  idOriginalReferencia: 21,
  vista: "redisenada",
  titulo: "Búsqueda de Raíces: Método de Bisección vs Newton-Raphson",
  area: "Matemáticas y ciencias básicas",
  subarea: "Métodos Numéricos",
  duracion: "11 min",
  nivel: "Intermedio",
  formato: "Video",
  tags: [
    "Métodos Numéricos",
    "Newton-Raphson",
    "Bisección",
    "Algoritmos" 
  ],
  competenciaTemaCentral: "Métodos Numéricos / Aproximación iterativa de raíces de ecuaciones no lineales f(x) = 0",
  objetivoAprendizaje: "Comparar la convergencia y requisitos de los métodos de Bisección y Newton-Raphson para aproximar soluciones de ecuaciones no lineales con tolerancia controlada en un lapso de 11 minutos.",
  explicacion: "Cuando una ecuación no lineal f(x) = 0 carece de despeje algebraico exacto, los algoritmos numéricos aproximan su raíz mediante iteraciones sucesivas: 1. Método de Bisección (Cerrado): Parte de un intervalo [a, b] donde f(a)·f(b) < 0 y lo divide a la mitad en cada paso; garantiza convergencia aunque es lineal. 2. Método de Newton-Raphson (Abierto): Utiliza rectas tangentes mediante xₙ₊₁ = xₙ - f(xₙ)/f'(xₙ), logrando convergencia cuadrática muy veloz si f'(xₙ) ≠ 0.",
  tipoRecursoVisual: "Video Breve YouTube",
  urlVideo: "https://youtube.com",
  recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 space-y-4">
  <div class="text-center">
    <i class="fas fa-bullseye text-4xl text-amber-700 mb-2"></i>
    <h4 class="font-bold text-slate-800 text-base">Fórmula Iterativa de Newton-Raphson</h4>
    <p class="font-serif text-lg font-bold text-vino-900 my-2">x<sub>n+1</sub> = x<sub>n</sub> - [ f(x<sub>n</sub>) / f'(x<sub>n</sub>) ]</p>
  </div>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
    <div class="bg-white p-3 rounded-lg border border-amber-200">
      <strong class="text-vino-800 block mb-1">Método de Bisección</strong>
      Requiere intervalo [a, b] con f(a)·f(b) &lt; 0. Convergencia lineal pero garantizada.
    </div>
    <div class="bg-white p-3 rounded-lg border border-amber-200">
      <strong class="text-vino-800 block mb-1">Newton-Raphson</strong>
      Convergencia cuadrática muy rápida, pero requiere calcular f'(x) y evitar f'(x<sub>n</sub>) ≈ 0.
    </div>
  </div>
</div>`,
  ejercicioPregunta: "¿Qué condición inicial debe cumplirse en el intervalo [a, b] para garantizar que existe al menos una raíz real antes de aplicar el método de Bisección?",
  opciones: [
    "f(a) + f(b) = 0",
    "f(a) · f(b) < 0 (cambio de signo en los extremos)",
    "f'(a) = f'(b)",
    "f(a) > 0 y f(b) > 0"
  ],
  respuestaCorrecta: 1,
  quiz: [
    {
      pregunta: "¿Qué condición inicial debe cumplirse en el intervalo [a, b] para garantizar que existe al menos una raíz real antes de aplicar el método de Bisección?",
      opciones: [
        "f(a) + f(b) = 0",
        "f(a) · f(b) < 0 (cambio de signo en los extremos)",
        "f'(a) = f'(b)",
        "f(a) > 0 y f(b) > 0"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué inconveniente numérico ocurre en el método de Newton-Raphson si en una iteración la derivada f'(xₙ) = 0?",
      opciones: [
        "Se alcanza automáticamente la raíz exacta",
        "Se produce una división entre cero por tangente horizontal",
        "El método se transforma en bisección",
        "La convergencia se vuelve cúbica"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué orden de convergencia presenta el método de Newton-Raphson cuando se aproxima a raíces simples?",
      opciones: [
        "Lineal",
        "Cuadrática",
        "Constante",
        "Logarítmica"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cómo se calcula el punto medio (c) que divide el intervalo [a, b] en cada iteración del método de Bisección?",
      opciones: [
        "c = (b - a) / 2",
        "c = (a + b) / 2",
        "c = a · b",
        "c = f(a) / f(b)"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué desventaja analítica tiene el método de Newton-Raphson frente al método de Bisección?",
      opciones: [
        "Requiere conocer y evaluar la derivada f'(x) en cada paso",
        "Siempre diverge si la función es un polinomio",
        "Solo funciona para ecuaciones lineales",
        "Necesita tres valores iniciales en lugar de uno"
      ],
      respuestaCorrecta: 0
    }
  ]
};

