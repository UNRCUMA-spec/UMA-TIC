export default {
  id: 49,
  idOriginalReferencia: 25,
  vista: "redisenada",
  titulo: "Programación Lineal: Función Objetivo, Restricciones y Región Factible",
  area: "Matemáticas y ciencias básicas",
  subarea: "Teoría y Práctica de la Optimización",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  tags: [
    "Teoría y Práctica de la Optimización",
    "Programación Lineal",
    "Investigación de Operaciones",
    "Región Factible"
  ],
  competenciaTemaCentral: "Teoría y Práctica de la Optimización / Modelado lineal, región factible convexa y teorema de vértices",
  objetivoAprendizaje: "Formular modelos de programación lineal identificando variables de decisión, función objetivo y restricciones para localizar soluciones óptimas en los vértices de la región factible en un lapso de 10 minutos.",
  explicacion: "La Programación Lineal optimiza la asignación de recursos limitados (tiempo de CPU, ancho de banda, presupuesto) mediante ecuaciones y desigualdades lineales: 1. Componentes del Modelo: Variables de decisión (xᵢ ≥ 0), función objetivo lineal a maximizar o minimizar (Z = Σ cᵢxᵢ) y restricciones técnicas. 2. Teorema Fundamental: Si existe una solución óptima finita sobre una región factible convexa, esta se localiza en al menos uno de sus vértices (puntos extremos).",
  tipoRecursoVisual: "Video Breve YouTube",
  urlVideo: "https://youtu.be/ztD1c81GdJ4?si=PgJ5DtjBGK9uyXCH",
  recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 space-y-4">
  <div class="text-center">
    <i class="fas fa-sliders text-4xl text-amber-700 mb-2"></i>
    <h4 class="font-bold text-slate-800 text-base">Estructura Canónica de Programación Lineal</h4>
    <p class="font-mono text-sm font-bold text-vino-900 my-2">Max / Min &nbsp; Z = c₁x₁ + c₂x₂ + ... + cₙxₙ</p>
  </div>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
    <div class="bg-white p-3 rounded-lg border border-amber-200">
      <strong class="text-vino-800 block mb-1">Teorema Fundamental</strong>
      Si existe una solución óptima finita, esta siempre se encuentra en al menos un <strong>vértice (punto extremo)</strong> de la región factible convexa.
    </div>
    <div class="bg-white p-3 rounded-lg border border-amber-200">
      <strong class="text-vino-800 block mb-1">Condición de No Negatividad</strong>
      Las variables de decisión cumplen x<sub>i</sub> ≥ 0.
    </div>
  </div>
</div>`,
  ejercicioPregunta: "En un problema de Programación Lineal con región factible acotada y no vacía, ¿dónde se localiza siempre la solución óptima?",
  opciones: [
    "En el centroide exacto del polígono",
    "En al menos uno de los vértices de la región factible",
    "Fuera de las restricciones de no negatividad",
    "Únicamente sobre el eje vertical"
  ],
  respuestaCorrecta: 1,
  quiz: [
    {
      pregunta: "En un problema de Programación Lineal con región factible acotada y no vacía, ¿dónde se localiza siempre la solución óptima?",
      opciones: [
        "En el centroide exacto del polígono",
        "En al menos uno de los vértices de la región factible",
        "Fuera de las restricciones de no negatividad",
        "Únicamente sobre el eje vertical"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué establecen las restricciones de no negatividad en un modelo estándar de Programación Lineal?",
      opciones: [
        "Que todas las variables de decisión cumplen xᵢ ≥ 0",
        "Que los coeficientes de costos son negativos",
        "Que la función objetivo Z debe ser igual a cero",
        "Que no existen restricciones de desigualdad"
      ],
      respuestaCorrecta: 0
    },
    {
      pregunta: "¿Cómo se denomina el conjunto de todos los puntos que satisfacen simultáneamente todas las restricciones del modelo?",
      opciones: [
        "Región factible",
        "Vector gradiente",
        "Matriz identidad",
        "Espacio nulo"
      ],
      respuestaCorrecta: 0
    },
    {
      pregunta: "¿Qué característica matemática deben cumplir tanto la función objetivo como las restricciones en Programación Lineal?",
      opciones: [
        "Ser polinomios cuadráticos",
        "Ser expresiones lineales de primer grado",
        "Contener funciones trigonométricas",
        "Tener exponentes variables"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué ocurre cuando en un problema de Programación Lineal no existe ningún punto que cumpla todas las restricciones a la vez?",
      opciones: [
        "El problema tiene infinitas soluciones",
        "El problema es infactible (región factible vacía)",
        "La solución óptima es el origen (0,0)",
        "Se convierte en un problema no lineal"
      ],
      respuestaCorrecta: 1
    }
  ]
};
