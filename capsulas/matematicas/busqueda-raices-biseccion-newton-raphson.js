export default {
  id:45,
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
  urlVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  recursoHtml: `<div class="bg-teal-50 p-6 rounded-xl border border-teal-200 space-y-4">
  <div class="text-center">
    <i class="fas fa-bullseye text-4xl text-teal-700 mb-2"></i>
    <h4 class="font-bold text-vino-900 text-base">Fórmula Iterativa de Newton-Raphson</h4>
    <p class="font-serif text-lg font-bold text-teal-900 my-2">x<sub>n+1</sub> = x<sub>n</sub> - [ f(x<sub>n</sub>) / f'(x<sub>n</sub>) ]</p>
  </div>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
    <div class="bg-white p-3 rounded-lg border border-teal-200">
      <strong class="text-teal-800 block mb-1">Método de Bisección</strong>
      Requiere intervalo [a, b] con f(a)·f(b) &lt; 0. Convergencia lineal pero garantizada.
    </div>
    <div class="bg-white p-3 rounded-lg border border-teal-200">
      <strong class="text-teal-800 block mb-1">Newton-Raphson</strong>
      Convergencia cuadrática muy rápida, pero requiere calcular f'(x) y evitar f'(x<sub>n</sub>) ≈ 0.
    </div>
  </div>
  <div class="pt-2 flex justify-center">
    <button
      type="button"
      data-actividad-capsula
      class="inline-flex flex-col items-center gap-2 bg-white hover:bg-teal-100/70 text-vino-900 font-semibold text-sm px-4 py-3 rounded-xl border-2 border-teal-600 shadow-sm transition cursor-pointer max-w-xs"
    >
      <img
        src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 90'%3E%3Crect width='160' height='90' rx='8' fill='%23ffffff'/%3E%3Cline x1='24' y1='12' x2='24' y2='68' stroke='%23334155' stroke-width='1.5'/%3E%3Cline x1='14' y1='46' x2='148' y2='46' stroke='%23334155' stroke-width='1.5'/%3E%3Cpath d='M38 66 C65 64, 78 48, 92 46 C108 44, 122 24, 136 16' fill='none' stroke='%230f766e' stroke-width='2.4'/%3E%3Cline x1='38' y1='76' x2='136' y2='76' stroke='%23630037' stroke-width='1.4'/%3E%3Cline x1='38' y1='73' x2='38' y2='79' stroke='%23630037' stroke-width='1.4'/%3E%3Cline x1='92' y1='73' x2='92' y2='79' stroke='%23630037' stroke-width='1.4'/%3E%3Cline x1='136' y1='73' x2='136' y2='79' stroke='%23630037' stroke-width='1.4'/%3E%3Ccircle cx='92' cy='46' r='3.5' fill='%23630037'/%3E%3Ctext x='34' y='86' font-size='8' fill='%230f766e'%3Ea%3C/text%3E%3Ctext x='89' y='86' font-size='8' fill='%23630037'%3Em%3C/text%3E%3Ctext x='133' y='86' font-size='8' fill='%230f766e'%3Eb%3C/text%3E%3C/svg%3E"
        alt="Diagrama de bisección con extremos a, punto medio m y extremo b"
        class="w-44 h-24 object-contain bg-white rounded-lg border border-teal-200 p-1"
      />
      <span class="inline-flex items-center gap-2">
        <span>Iniciar actividad de la cápsula</span>
        <i class="fas fa-arrow-right text-teal-700 text-xs"></i>
      </span>
    </button>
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