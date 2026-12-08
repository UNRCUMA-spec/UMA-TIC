export default {
  id: 42,
  idOriginalReferencia: 18,
  vista: "redisenada",
  titulo: "Gradiente, Derivada Direccional y Descenso del Gradiente",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Vectorial",
  duracion: "12 min",
  nivel: "Avanzado",
  formato: "Video",
  tags: [
    "Cálculo Vectorial",
    "Gradiente",
    "Machine Learning",
    "Campos Escalares"
  ],
  competenciaTemaCentral: "Cálculo Vectorial / Operador nabla, vector gradiente ∇f y optimización multivariable",
  objetivoAprendizaje: "Calcular el vector gradiente mediante derivadas parciales e interpretar su dirección de máximo ascenso y descenso en algoritmos de aprendizaje automático en un lapso de 12 minutos.",
  explicacion: "Para funciones de varias variables f(x, y, z), el vector gradiente ∇f agrupa todas sus derivadas parciales de primer orden: ∇f = (∂f/∂x, ∂f/∂y, ∂f/∂z). Posee dos propiedades críticas: 1. Dirección de Máximo Crecimiento: ∇f apunta hacia donde la función crece más rápido, con magnitud igual a la tasa máxima de cambio. 2. Descenso del Gradiente: Moverse en dirección opuesta (-∇f) minimiza funciones de costo, constituyendo el núcleo del entrenamiento de redes neuronales.",
  tipoRecursoVisual: "Video Breve YouTube",
  urlVideo: "https://youtu.be/ddtNJCTpNAk?si=jvpANUUhk6PIOzVf",
  recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 text-center space-y-3">
  <i class="fas fa-compass text-5xl text-vino-800 mb-2"></i>
  <h4 class="font-bold text-slate-800 text-base">Operador Nabla y Vector Gradiente</h4>
  <p class="font-serif text-lg font-bold text-vino-900">∇f(x, y, z) = ( ∂f/∂x , ∂f/∂y , ∂f/∂z )</p>
  <p class="text-xs text-slate-700 max-w-xl mx-auto">
    En Inteligencia Artificial, el algoritmo de <strong>Descenso del Gradiente</strong> actualiza parámetros moviéndose en dirección <strong>-∇L</strong> para minimizar la función de pérdida L.
  </p>
</div>`,
  ejercicioPregunta: "¿Hacia dónde apunta el vector gradiente ∇f(x, y) evaluado en un punto del dominio de una función diferenciable?",
  opciones: [
    "Hacia la dirección donde la función permanece constante",
    "Hacia la dirección de máxima tasa de incremento de la función",
    "Siempre hacia el origen de coordenadas",
    "En dirección tangente a la curva de nivel"
  ],
  respuestaCorrecta: 1,
  quiz: [
    {
      pregunta: "¿Hacia dónde apunta el vector gradiente ∇f(x, y) evaluado en un punto del dominio de una función diferenciable?",
      opciones: [
        "Hacia la dirección donde la función permanece constante",
        "Hacia la dirección de máxima tasa de incremento de la función",
        "Siempre hacia el origen de coordenadas",
        "En dirección tangente a la curva de nivel"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuál es la relación geométrica entre el vector gradiente ∇f(x, y) y las curvas de nivel de la función f?",
      opciones: [
        "Son paralelos entre sí",
        "El gradiente es ortogonal (perpendicular) a las curvas de nivel",
        "Forman siempre un ángulo de 45°",
        "No guardan relación geométrica"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿En qué dirección avanza el algoritmo de Descenso del Gradiente para minimizar una función de error L?",
      opciones: [
        "En dirección +∇L",
        "En dirección -∇L",
        "En dirección perpendicular a ∇L",
        "En dirección paralela al eje X"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué representa la magnitud ||∇f(x, y)|| del vector gradiente en un punto dado?",
      opciones: [
        "El valor mínimo de la función",
        "La tasa máxima de cambio de la función en ese punto",
        "El área bajo la superficie",
        "La distancia al origen de coordenadas"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cómo se calcula la derivada direccional Dᵤf(x, y) en la dirección de un vector unitario u?",
      opciones: [
        "Sumando las componentes de ∇f y u",
        "Mediante el producto punto ∇f(x, y) · u",
        "Calculando el producto cruz ∇f × u",
        "Dividiendo ∇f entre la norma de u al cuadrado"
      ],
      respuestaCorrecta: 1
    }
  ]
};

