export default {
  id: 50,
  idOriginalReferencia: 26,
  vista: "redisenada",
  titulo: "Método Simplex y Análisis de Sensibilidad",
  area: "Matemáticas y ciencias básicas",
  subarea: "Teoría y Práctica de la Optimización",
  duracion: "12 min",
  nivel: "Avanzado",
  formato: "Video",
  tags: [
    "Teoría y Práctica de la Optimización",
    "Método Simplex",
    "Variables de Holgura",
    "Precio Sombra"
  ],
  competenciaTemaCentral: "Teoría y Práctica de la Optimización / Forma estándar Simplex, variables de holgura y precios sombra",
  objetivoAprendizaje: "Estandarizar restricciones mediante variables de holgura para plantear el algoritmo Simplex e interpretar el precio sombra en el análisis de sensibilidad en un lapso de 12 minutos.",
  explicacion: "El Método Simplex resuelve modelos de programación lineal con múltiples variables desplazándose algebraicamente entre vértices adyacentes hasta alcanzar el óptimo: 1. Forma Estándar y Variables de Holgura: Cada restricción de tipo ≤ se convierte en igualdad sumando una variable de holgura (sᵢ ≥ 0) que mide el recurso no utilizado. 2. Precio Sombra: En el análisis de sensibilidad, indica cuánto mejora la función objetivo Z por cada unidad adicional disponible de un recurso escaso.",
  tipoRecursoVisual: "Video Breve YouTube",
  urlVideo: "https://youtu.be/SD7XL226MNI?si=Ci6YZNIXtUYGZwhw",
  recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 text-center space-y-3">
  <i class="fas fa-diagram-next text-5xl text-vino-800 mb-2"></i>
  <h4 class="font-bold text-slate-800 text-base">Estandarización en el Método Simplex</h4>
  <p class="font-serif text-sm font-bold text-vino-900">a₁x₁ + a₂x₂ ≤ b &nbsp;⟶&nbsp; a₁x₁ + a₂x₂ + s₁ = b</p>
  <p class="text-xs text-slate-700 max-w-xl mx-auto">
    Las <strong>variables de holgura (s<sub>i</sub>)</strong> transforman desigualdades (≤) en igualdades. El <strong>precio sombra</strong> indica cuánto mejora Z por cada unidad adicional disponible de un recurso limitado.
  </p>
</div>`,
  ejercicioPregunta: "¿Para qué se introducen las variables de holgura (sᵢ) al plantear la tabla inicial del Método Simplex?",
  opciones: [
    "Para eliminar la función objetivo",
    "Para convertir las restricciones de desigualdad (≤) en ecuaciones de igualdad (=)",
    "Para volver no lineal el modelo matemático",
    "Para garantizar que todas las variables sean negativas"
  ],
  respuestaCorrecta: 1,
  quiz: [
    {
      pregunta: "¿Para qué se introducen las variables de holgura (sᵢ) al plantear la tabla inicial del Método Simplex?",
      opciones: [
        "Para eliminar la función objetivo",
        "Para convertir las restricciones de desigualdad (≤) en ecuaciones de igualdad (=)",
        "Para volver no lineal el modelo matemático",
        "Para garantizar que todas las variables sean negativas"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "En el análisis de sensibilidad del Método Simplex, ¿qué representa el 'precio sombra' asociado a una restricción?",
      opciones: [
        "El cambio en el valor óptimo de Z por cada unidad adicional disponible del recurso",
        "El costo de oportunidad de una variable artificial",
        "El número total de iteraciones del algoritmo",
        "La holgura máxima permitida en el modelo"
      ],
      respuestaCorrecta: 0
    },
    {
      pregunta: "Si en la solución óptima una variable de holgura s₁ vale 0, ¿qué significa respecto a ese recurso?",
      opciones: [
        "El recurso se consumió al 100% (restricción activa o saturada)",
        "Sobró todo el recurso sin utilizar",
        "El problema no tiene solución factible",
        "El precio sombra es obligatoriamente negativo"
      ],
      respuestaCorrecta: 0
    },
    {
      pregunta: "¿Cómo recorre el algoritmo Simplex la región factible hasta encontrar el óptimo?",
      opciones: [
        "Evaluando puntos aleatorios en el interior del polígono",
        "Desplazándose algebraicamente entre vértices adyacentes mejorando Z en cada paso",
        "Dividiendo el espacio en cuadrículas infinitesimales",
        "Calculando derivadas parciales de segundo orden"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "Si en la solución óptima sobra parte de un recurso (es decir, su variable de holgura sᵢ > 0), ¿cuál es su precio sombra?",
      opciones: [
        "Infinito",
        "Cero (0), porque aumentar un recurso que ya sobra no mejora Z",
        "Igual al coeficiente de la función objetivo",
        "Siempre igual a 1"
      ],
      respuestaCorrecta: 1
    }
  ]
};
