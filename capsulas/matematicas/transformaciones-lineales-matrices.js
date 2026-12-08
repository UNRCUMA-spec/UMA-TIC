export default {
  id: 35,
  idOriginalReferencia: 11,
  vista: "redisenada",
  titulo: "Transformaciones Lineales y Multiplicación de Matrices en Gráficos",
  area: "Matemáticas y ciencias básicas",
  subarea: "Álgebra",
  duracion: "9 min",
  nivel: "Intermedio",
  formato: "Video",
  tags: [
    "Álgebra",
    "Matrices",
    "Transformaciones Lineales",
    "Gráficos 2D/3D"
  ],
  competenciaTemaCentral: "Álgebra / Operaciones matriciales y transformaciones lineales en ℝ²",
  objetivoAprendizaje: "Comprender la condición de conformabilidad del producto matricial y aplicar matrices de rotación y escalamiento sobre vectores bidimensionales en un lapso de 9 minutos.",
  explicacion: "Las transformaciones lineales permiten manipular coordenadas espaciales mediante álgebra matricial, siendo la base de motores gráficos y procesamiento de imágenes. Se fundamentan en dos reglas: 1. Compatibilidad Dimensional: Para multiplicar A(m×n) por B(p×q), el número de columnas de A debe coincidir con el número de filas de B (n = p). 2. Transformación Geométrica: Al multiplicar una matriz de transformación T por un vector columna v, se obtienen rotaciones, reflexiones o escalamientos conservando el origen.",
  tipoRecursoVisual: "Video Breve YouTube",
  urlVideo: "https://youtu.be/9MYqGVA52VU?si=S_jdixk0-prTms_w",
  recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 text-center space-y-3">
  <i class="fas fa-vector-square text-5xl text-amber-700 mb-2"></i>
  <h4 class="font-bold text-slate-800 text-base">Matriz de Rotación en ℝ²</h4>
  <p class="font-mono text-sm font-bold text-vino-900 bg-white inline-block px-4 py-2 rounded-lg border border-amber-200">
    R(θ) = [ [cos θ, -sen θ], [sen θ, cos θ] ]
  </p>
  <p class="text-xs text-slate-700 max-w-xl mx-auto">
    Al multiplicar <strong>R(θ) · v</strong>, cada vértice de un objeto digital gira un ángulo θ alrededor del origen sin deformar sus dimensiones.
  </p>
</div>`,
  ejercicioPregunta: "¿Cuál es una condición indispensable para poder multiplicar una matriz A de dimensión (m × n) por una matriz B (A · B)?",
  opciones: [
    "Que ambas matrices sean cuadradas",
    "Que el número de columnas de A sea igual al número de filas de B",
    "Que ambas matrices tengan el mismo determinante",
    "Que el número de filas de A sea igual al número de columnas de B"
  ],
  respuestaCorrecta: 1,
  ejercicios: [
    {
      pregunta: "¿Cuál es una condición indispensable para poder multiplicar una matriz A de dimensión (m × n) por una matriz B (A · B)?",
      opciones: [
        "Que ambas matrices sean cuadradas",
        "Que el número de columnas de A sea igual al número de filas de B",
        "Que ambas matrices tengan el mismo determinante",
        "Que el número de filas de A sea igual al número de columnas de B"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "Si una matriz A tiene dimensión (2 × 3) y se multiplica por una matriz B de dimensión (3 × 4), ¿qué dimensión tendrá la matriz resultante C = A · B?",
      opciones: [
        "3 × 3",
        "2 × 4",
        "4 × 2",
        "2 × 3"
      ],
      respuestaCorrecta: 1
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      pregunta: "¿Cuál es la condición indispensable para efectuar el producto matricial A(m×n) · B?",
      opciones: [
        "A) Que ambas sean cuadradas",
        "B) Que columnas de A = filas de B",
        "C) Que tengan igual determinante"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué dimensión tendrá la matriz resultante C = A · B si A es de (2×3) y B es de (3×4)?",
      opciones: [
        "A) 3 × 3",
        "B) 2 × 4",
        "C) 4 × 2"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿El producto de matrices cumple en general con la propiedad conmutativa (A·B = B·A)?",
      opciones: [
        "A) Sí, siempre",
        "B) No, el orden altera el resultado",
        "C) Solo si son rectangulares"
      ],
      respuestaCorrecta: 1
    }
  ]
};
