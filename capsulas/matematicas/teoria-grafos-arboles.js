export default {
  id: 37,
  idOriginalReferencia: 13,
  vista: "redisenada",
  titulo: "Teoría de Grafos: Representación, Caminos y Árboles",
  area: "Matemáticas y ciencias básicas",
  subarea: "Matemáticas Discretas",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  tags: [
    "Matemáticas Discretas",
    "Grafos",
    "Estructuras de Datos",
    "Redes"
  ],
  competenciaTemaCentral: "Matemáticas Discretas / Grafos G=(V,E), grados de vértices y árboles conexos",
  objetivoAprendizaje: "Identificar los elementos formales de un grafo, aplicar el Teorema del Apretón de Manos y determinar las propiedades estructurales de los árboles en redes de datos en un lapso de 10 minutos.",
  explicacion: "Un grafo G = (V, E) es una estructura matemática compuesta por un conjunto de vértices (nodos) y un conjunto de aristas (enlaces) que modelan redes de comunicación, rutas y dependencias. Dos propiedades clave rigen su análisis: 1. Teorema del Apretón de Manos: La suma de los grados de todos los vértices equivale al doble del número de aristas (Σ deg(v) = 2|E|). 2. Árboles Conexos Acíclicos: Todo árbol con n vértices posee exactamente n - 1 aristas y un único camino simple entre cualquier par de nodos.",
  tipoRecursoVisual: "Video Breve YouTube",
  urlVideo: "https://youtu.be/uzCpIrKfvNY?si=aGpUPxXPqLSlS2R3",
  recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 text-center space-y-3">
  <i class="fas fa-diagram-project text-5xl text-vino-800 mb-2"></i>
  <h4 class="font-bold text-slate-800 text-base">Definición Formal: G = (V, E)</h4>
  <p class="text-xs text-slate-700 max-w-xl mx-auto">
    Un grafo consta de un conjunto no vacío de <strong>vértices (V)</strong> y un conjunto de <strong>aristas (E)</strong> que los conectan. Por el <em>Teorema del Apretón de Manos</em>, la suma de los grados de todos los vértices es igual al doble del número de aristas: <strong>Σ deg(v) = 2|E|</strong>.
  </p>
</div>`,
  ejercicioPregunta: "¿Cuántas aristas posee un árbol conexo no dirigido que tiene exactamente 8 vértices?",
  opciones: [
    "8 aristas",
    "7 aristas",
    "16 aristas",
    "6 aristas"
  ],
  respuestaCorrecta: 1,
  ejercicios: [
    {
      pregunta: "¿Cuántas aristas posee un árbol conexo no dirigido que tiene exactamente 8 vértices?",
      opciones: [
        "8 aristas",
        "7 aristas",
        "16 aristas",
        "6 aristas"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "Si un grafo no dirigido tiene 5 aristas, ¿cuál es la suma de los grados de todos sus vértices según el Teorema del Apretón de Manos?",
      opciones: [
        "5",
        "10",
        "25",
        "4"
      ],
      respuestaCorrecta: 1
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      pregunta: "¿Cuántas aristas posee un árbol conexo no dirigido con 8 vértices?",
      opciones: [
        "A) 8 aristas",
        "B) 7 aristas (n - 1)",
        "C) 16 aristas"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "Según el Teorema del Apretón de Manos, ¿a qué es igual la suma de los grados de todos los vértices?",
      opciones: [
        "A) Al número de vértices |V|",
        "B) Al doble del número de aristas 2|E|",
        "C) A |V| - 1"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué característica distingue a un árbol respecto a un grafo general?",
      opciones: [
        "A) Es conexo y no contiene ciclos",
        "B) Todos sus vértices tienen grado 4",
        "C) Siempre es dirigido"
      ],
      respuestaCorrecta: 0
    }
  ]
};
