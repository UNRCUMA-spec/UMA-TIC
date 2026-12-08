export default {
  id: 40,
  idOriginalReferencia: 16,
  vista: "redisenada",
  titulo: "Integración por Sustitución (Cambio de Variable)",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Integral",
  duracion: "11 min",
  nivel: "Intermedio",
  formato: "Video",
  tags: [
    "Cálculo Integral",
    "Cambio de Variable",
    "Antiderivadas",
    "Matemáticas"
  ],
  competenciaTemaCentral: "Cálculo Integral / Método de sustitución algebraica u = g(x)",
  objetivoAprendizaje: "Identificar funciones compuestas dentro de un integrando, ejecutar el cambio de variable u = g(x) con su diferencial du y restituir la variable original en un lapso de 11 minutos.",
  explicacion: "El método de integración por sustitución es la operación inversa a la regla de la cadena y permite transformar integrales complejas en integrales inmediatas. El procedimiento sigue cuatro pasos: 1. Elegir u = g(x) como la función interna cuya derivada esté presente en el integrando. 2. Calcular el diferencial du = g'(x)dx. 3. Reescribir toda la integral en términos de u e integrar. 4. Sustituir nuevamente u por g(x) para expresar la antiderivada en la variable original.",
  tipoRecursoVisual: "https://youtu.be/me4h_Ye3o3Y?si=vveoLWkYH0oVISHp",
  urlVideo: "https://youtube.com",
  recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 space-y-3 text-center">
  <i class="fas fa-arrows-rotate text-4xl text-vino-800 mb-2"></i>
  <h4 class="font-bold text-slate-800 text-base">Esquema de Cambio de Variable</h4>
  <p class="font-serif text-lg font-bold text-vino-900">∫ f(g(x)) · g'(x) dx = ∫ f(u) du</p>
  <div class="bg-white p-3 rounded-lg border border-amber-200 text-xs text-slate-700 max-w-md mx-auto text-left">
    <strong>Pasos clave:</strong><br>
    1. Identificar u = g(x).<br>
    2. Calcular du = g'(x) dx.<br>
    3. Reescribir e integrar respecto a u.<br>
    4. Regresar a la variable original x.
  </div>
</div>`,
  ejercicioPregunta: "Al resolver la integral ∫ 2x · cos(x²) dx mediante sustitución, ¿cuál es la elección más adecuada para u?",
  opciones: [
    "u = cos(x)",
    "u = 2x",
    "u = x²",
    "u = cos(x²)"
  ],
  respuestaCorrecta: 2,
  quiz: [
    {
      pregunta: "Al resolver la integral ∫ 2x · cos(x²) dx mediante sustitución, ¿cuál es la elección más adecuada para u?",
      opciones: [
        "u = cos(x)",
        "u = 2x",
        "u = x²",
        "u = cos(x²)"
      ],
      respuestaCorrecta: 2
    },
    {
      pregunta: "Si en una integral por sustitución elegimos u = x² + 5, ¿cuál es su diferencial du correspondiente?",
      opciones: [
        "du = 2x dx",
        "du = x² dx",
        "du = 5 dx",
        "du = (2x + 5) dx"
      ],
      respuestaCorrecta: 0
    },
    {
      pregunta: "¿Qué paso es indispensable al finalizar el cálculo de una integral indefinida por sustitución?",
      opciones: [
        "Regresar el resultado a la variable original x y sumar + C",
        "Derivar el resultado dos veces seguidas",
        "Eliminar la constante de integración C",
        "Evaluar siempre entre 0 y 1"
      ],
      respuestaCorrecta: 0
    },
    {
      pregunta: "¿Con qué regla de derivación se relaciona directamente el método de integración por sustitución?",
      opciones: [
        "Regla del producto",
        "Regla de la cadena",
        "Regla del cociente",
        "Derivación implícita"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "Al aplicar un cambio de variable u = g(x) en una integral definida ∫ₐᵇ f(g(x))g'(x)dx, ¿qué sucede con los límites a y b?",
      opciones: [
        "Permanecen siempre iguales sin importar u",
        "Se transforman evaluando g(a) y g(b), o bien se restituye x antes de evaluar",
        "Se multiplican por la derivada g'(x)",
        "Se convierten automáticamente en 0 e infinito"
      ],
      respuestaCorrecta: 1
    }
  ]
};
