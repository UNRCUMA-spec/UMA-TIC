export default {
  id: 41,
  idOriginalReferencia: 17,
  vista: "redisenada",
  titulo: "Producto Punto, Producto Cruz y Geometría en ℝ³",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Vectorial",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  tags: [
    "Cálculo Vectorial",
    "Vectores",
    "Producto Cruz",
    "Gráficos 3D"
  ],
  competenciaTemaCentral: "Cálculo Vectorial / Producto escalar (u·v), producto vectorial (u×v) y ortogonalidad en ℝ³",
  objetivoAprendizaje: "Diferenciar el producto punto y el producto cruz en el espacio tridimensional para verificar ortogonalidad y calcular vectores normales a superficies en un lapso de 10 minutos.",
  explicacion: "El análisis vectorial en ℝ³ modela fuerzas, trayectorias y superficies en entornos tridimensionales. Sus dos operaciones fundamentales son: 1. Producto Punto (Escalar): u · v = |u||v|cos θ devuelve un número real; si u · v = 0, ambos vectores son perpendiculares (ortogonales). 2. Producto Cruz (Vectorial): u × v devuelve un nuevo vector perpendicular al plano generado por u y v, indispensable para calcular iluminación y normales en gráficos 3D.",
  tipoRecursoVisual: "Video Breve YouTube",
  urlVideo: "https://youtu.be/5zsfjUHsf7M?si=hLVHGgzHfxIXDwAI",
  recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 space-y-4">
  <div class="text-center">
    <i class="fas fa-cubes text-4xl text-amber-700 mb-2"></i>
    <h4 class="font-bold text-slate-800 text-base">Operaciones Vectoriales en ℝ³</h4>
  </div>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
    <div class="bg-white p-3 rounded-lg border border-amber-200">
      <strong class="text-vino-800 block mb-1">Producto Escalar (u · v)</strong>
      Devuelve un escalar: <strong>|u||v|cos θ</strong>. Si u · v = 0, los vectores son ortogonales.
    </div>
    <div class="bg-white p-3 rounded-lg border border-amber-200">
      <strong class="text-vino-800 block mb-1">Producto Vectorial (u × v)</strong>
      Devuelve un vector perpendicular al plano formado por u y v con magnitud <strong>|u||v|sen θ</strong>.
    </div>
  </div>
</div>`,
  ejercicioPregunta: "Si dos vectores no nulos u y v en ℝ³ son perpendiculares (ortogonales), ¿cuál es el resultado de su producto punto (u · v)?",
  opciones: [
    "1",
    "0",
    "El vector nulo (0,0,0)",
    "-1"
  ],
  respuestaCorrecta: 1,
  quiz: [
    {
      pregunta: "Si dos vectores no nulos u y v en ℝ³ son perpendiculares (ortogonales), ¿cuál es el resultado de su producto punto (u · v)?",
      opciones: [
        "1",
        "0",
        "El vector nulo (0,0,0)",
        "-1"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuál es el resultado de calcular el producto cruz de un vector consigo mismo (u × u) en ℝ³?",
      opciones: [
        "El vector nulo (0,0,0)",
        "El escalar |u|²",
        "El escalar 1",
        "Un vector unitario paralelo"
      ],
      respuestaCorrecta: 0
    },
    {
      pregunta: "¿Qué tipo de entidad matemática resulta al calcular el producto vectorial (u × v) en ℝ³?",
      opciones: [
        "Un número escalar",
        "Un vector perpendicular tanto a u como a v",
        "Una matriz de 3×3",
        "Un ángulo en radianes"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué propiedad cumple el producto cruz respecto al orden de los vectores (u × v frente a v × u)?",
      opciones: [
        "Es conmutativo: u × v = v × u",
        "Es anticonmutativo: u × v = -(v × u)",
        "Siempre da el mismo vector unitario",
        "No está definido si se invierte el orden"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "Geométricamente, ¿qué representa la magnitud |u × v| de dos vectores no paralelos en ℝ³?",
      opciones: [
        "La longitud de la suma u + v",
        "El área del paralelogramo formado por u y v",
        "El volumen de una esfera",
        "La proyección escalar de u sobre v"
      ],
      respuestaCorrecta: 1
    }
  ]
};

