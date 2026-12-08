export default {
  id: 34,
  idOriginalReferencia: 10,
  vista: "redisenada",
  titulo: "Micro-Álgebra: Resolución de Ecuaciones Lineales y Gauss-Jordan",
  area: "Matemáticas y ciencias básicas",
  subarea: "Álgebra",
  duracion: "10 min",
  nivel: "Básico",
  formato: "Video",
  tags: [
    "Álgebra",
    "Ecuaciones Lineales",
    "Matrices",
    "Gauss-Jordan"
  ],
  competenciaTemaCentral: "Álgebra / Ecuaciones lineales (ax + b = c) y sistemas matriciales Ax = b",
  objetivoAprendizaje: "Identificar la estructura de ecuaciones y sistemas lineales, aplicar el principio de la balanza y operaciones elementales por renglón para despejar incógnitas y verificar resultados en un lapso de 10 minutos.",
  explicacion: "Una ecuación o sistema lineal modela relaciones proporcionales de primer grado. Su resolución se sustenta en tres pilares: 1. El Principio de la Balanza: Toda operación ejecutada en un miembro de la igualdad debe realizarse de forma idéntica en el otro lado. 2. Regla Práctica de Transposición y Operaciones Elementales: Se aplican operaciones inversas (suma/resta, multiplicación/división) o reducciones por renglón [A | b] → [I | x] para aislar cada incógnita. 3. Verificación Autónoma: Sustituir los valores hallados en las ecuaciones originales confirma que la igualdad se cumple.",
  tipoRecursoVisual: "Video Breve YouTube",
  urlVideo: "https://www.youtube.com/watch?v=LDh6d8v6m8c",
  recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 space-y-4">
  <div class="text-center">
    <i class="fas fa-table-cells text-4xl text-amber-700 mb-2"></i>
    <h4 class="font-bold text-slate-800 text-base">Operaciones Elementales por Renglón</h4>
    <p class="font-mono text-sm font-bold text-vino-900 my-2">[ A | b ] &nbsp;⟶&nbsp; [ I | x ]</p>
  </div>
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-700">
    <div class="bg-white p-3 rounded-lg border border-amber-200">
      <strong class="text-vino-800 block mb-1">1. Intercambio</strong>
      Permutar dos renglones cualesquiera (R<sub>i</sub> ↔ R<sub>j</sub>).
    </div>
    <div class="bg-white p-3 rounded-lg border border-amber-200">
      <strong class="text-vino-800 block mb-1">2. Escalamiento</strong>
      Multiplicar un renglón por un escalar no nulo (k·R<sub>i</sub> → R<sub>i</sub>, k ≠ 0).
    </div>
    <div class="bg-white p-3 rounded-lg border border-amber-200">
      <strong class="text-vino-800 block mb-1">3. Reemplazo</strong>
      Sumar a un renglón un múltiplo de otro (R<sub>i</sub> + k·R<sub>j</sub> → R<sub>i</sub>).
    </div>
  </div>
</div>`,
  ejercicioPregunta: "¿Cuál es el valor de x en la ecuación lineal 3x - 5 = 10?",
  opciones: [
    "x = 3",
    "x = 5",
    "x = 15",
    "x = -5"
  ],
  respuestaCorrecta: 1,
  ejercicios: [
    {
      pregunta: "¿Cuál es el valor de x en la ecuación lineal 3x - 5 = 10?",
      opciones: [
        "x = 3",
        "x = 5",
        "x = 15",
        "x = -5"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "En el método de Gauss-Jordan, ¿qué forma adopta la matriz de coeficientes al finalizar cuando el sistema tiene solución única?",
      opciones: [
        "Matriz nula",
        "Matriz identidad (I)",
        "Matriz triangular superior",
        "Matriz fila"
      ],
      respuestaCorrecta: 1
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      pregunta: "¿Cuál es el valor de x en la ecuación 3x - 5 = 10?",
      opciones: [
        "A) x = 3",
        "B) x = 5",
        "C) x = 15"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "Al resolver 4x + 8 = 20, ¿cuál es el primer paso lógico para aislar el término con x?",
      opciones: [
        "A) Dividir todo entre 4",
        "B) Restar 8 en ambos lados",
        "C) Multiplicar por 20"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "En Gauss-Jordan, ¿qué forma toma la matriz de coeficientes al finalizar cuando existe solución única?",
      opciones: [
        "A) Matriz nula",
        "B) Matriz identidad (I)",
        "C) Matriz diagonal cero"
      ],
      respuestaCorrecta: 1
    }
  ]
};
